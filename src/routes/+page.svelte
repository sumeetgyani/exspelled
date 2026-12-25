<script>
	import Card from './Card.svelte';
	import StoryCard from './StoryCard.svelte';
	import StoryCardBack from './StoryCardBack.svelte';
	import ChapterCard from './ChapterCard.svelte';
	import { storyThemes } from '$lib/storyThemes.js';
	import { secondaryPress } from '$lib/secondaryPress.js';
	import Character from './Character.svelte';
	import TrackerCards from './TrackerCards.svelte';
	import Wand from './Wand.svelte';
	import HandRankings from './HandRankings.svelte';
	import OwnedItems from './OwnedItems.svelte';
	import ItemDeck from './ItemDeck.svelte';
	import Enemies from './Enemies.svelte';
	import EnemiesDeck from './EnemiesDeck.svelte';
	import EnemyCard from './EnemyCard.svelte';
	import CompassCard from './CompassCard.svelte';
	import Rules from '../Rules.svelte';
	import { shuffle } from '$lib/shuffle.js';
	import { items, resetItems } from '$lib/items.svelte.js';
	import { enemies, resetEnemies, revealAllEnemies } from '$lib/enemies.svelte.js';
	import { dice, rerollDie, rollDice } from '$lib/dice.svelte.js';
	import chapter1Locations from '../data/chapter1Locations.js';
	import chapter2Locations from '../data/chapter2Locations.js';
	import chapter3Locations from '../data/chapter3Locations.js';
	import chapter1Cards from '../data/chapter1Cards.js';
	import chapter2Cards from '../data/chapter2Cards.js';
	import chapter3Cards from '../data/chapter3Cards.js';
	import enemiesByChapter from '../data/enemies.js';

	/**
	 * @typedef {import('../data/chapter1Locations.js').StoryCardData & { kind?: undefined }} StoryDeckCard
	 * @typedef {import('$lib/enemies.svelte.js').Enemy & { kind: 'enemy' }} EnemyDeckCard
	 * @typedef {{ kind: 'intro', progress: number }} IntroCard
	 * @typedef {{ kind: 'conclusion', progress?: undefined }} ConclusionCard
	 * @typedef {StoryDeckCard | EnemyDeckCard | IntroCard | ConclusionCard} DeckCard
	 */

	// every card goes into its chapter deck this many times, unless it sets its own `copies`
	const COPIES_PER_CARD = 2;
	/** @param {DeckCard[]} cards */
	const copies = (cards) =>
		cards.flatMap((card) => Array(('copies' in card && card.copies) || COPIES_PER_CARD).fill(card));

	// Chapter 1 has no enemy deck: its enemies are shuffled into the chapter deck.
	/** @type {(StoryDeckCard | EnemyDeckCard)[][]} */
	const deckByChapter = [
		copies([
			...chapter1Locations,
			...enemiesByChapter[0].map((enemy) => ({ ...enemy, kind: /** @type {const} */ ('enemy') }))
		]),
		copies(chapter2Locations),
		copies(chapter3Locations)
	];
	const hasEnemyDeck = (/** @type {number} */ chapter) => chapter !== 0;
	/** @type {{ intro: string, conclusion: string, conclusionImage?: string }[]} */
	const cardsByChapter = [chapter1Cards, chapter2Cards, chapter3Cards];

	let chapterIndex = $state(0);
	// the conclusion is the bottom card of the deck; in real life you can peek
	// at it to remember your goal, here this toggles it in place of the tracker
	/** @type {'conclusion' | null} */
	let chapterCardView = $state(null);
	let chapterCards = $derived(cardsByChapter[chapterIndex]);
	// chapters with a finished card design; the rest still use the prototype card
	let theme = $derived(storyThemes[chapterIndex]);
	let cardShape = $derived(theme?.vertical ? 'card-vertical' : 'card-horizontal');

	/** @type {HTMLDialogElement} */
	let rulesDialog;
	/** @type {HTMLDialogElement} */
	let deckDialog;
	let deckDialogOpen = $state(false);

	// For designing and debugging: every different card the current chapter's
	// deck can deal, with how many copies of it are in the deck.
	let uniqueCards = $derived.by(() => {
		/** @type {Map<DeckCard, number>} */
		const counts = new Map([[/** @type {DeckCard} */ ({ kind: 'intro', progress: 0 }), 1]]);
		// copies of a card are the same object, so they group by identity
		for (const card of deckByChapter[chapterIndex]) counts.set(card, (counts.get(card) ?? 0) + 1);
		counts.set({ kind: 'conclusion' }, 1);
		return [...counts].map(([card, count]) => ({ card, count }));
	});
	/**
	 * Setup: shuffle the chapter's cards and put the conclusion on the bottom,
	 * so reaching it means you've got through the deck. The introduction starts
	 * face up on the revealed pile (see `startRevealed`).
	 * @param {number} chapter
	 * @returns {DeckCard[]}
	 */
	const newDeck = (chapter) => [...shuffle(deckByChapter[chapter]), { kind: 'conclusion' }];

	/** @returns {DeckCard[]} */
	const startRevealed = () => [{ kind: 'intro', progress: 0 }];

	let deck = $state(newDeck(chapterIndex));
	let revealed = $state(startRevealed());
	// the card you have committed to and are dealing with; once done, Advance
	// flips its progress number of cards off the deck unplayed
	let current = $state(/** @type {DeckCard | null} */ (null));
	// true while the top revealed card is only an offer: you can play it, or
	// push your luck and draw again, in which case you must play the new card
	let choosing = $state(false);
	// whether the card you are playing was flipped by pushing your luck; some
	// cards have a Night section that replaces their main text when it was
	let pushed = $state(false);
	// advancing never flips the conclusion: it stops on the card above it
	const capAdvance = (/** @type {number} */ count) =>
		Math.min(count, deck.filter((card) => card.kind !== 'conclusion').length);
	let advanceBy = $derived(current ? capAdvance(current.progress ?? 0) : 0);
	// story cards you have taken into your item area (e.g. the Broom)
	let kept = $state(/** @type {StoryDeckCard[]} */ ([]));
	// set while the card you are playing can be kept: how far keeping it advances you
	let keepAdvance = $derived(
		current && 'keepAdvance' in current && current.keepAdvance ? current.keepAdvance : 0
	);

	resetEnemies(chapterIndex);
	if (chapterIndex === 1) revealAllEnemies();

	// once you've committed to a card you can't draw again until you advance
	let deckLocked = $derived(current !== null && advanceBy > 0);

	function drawCard() {
		if (deck.length === 0 || deckLocked) return;
		const card = deck[0];
		revealed = [card, ...revealed];
		deck = deck.slice(1);
		// a card drawn to push your luck must be played, and so must the
		// conclusion, since there is nothing left to draw after it
		if (choosing || card.kind === 'conclusion') {
			pushed = choosing;
			current = card;
			choosing = false;
		} else {
			current = null;
			choosing = true;
		}
	}

	/** Commit to the revealed card instead of pushing your luck. */
	function playRevealed() {
		if (!choosing) return;
		current = revealed[0];
		choosing = false;
		pushed = false;
	}

	// a card with a progress of 0 can still be advanced from: nothing is
	// skipped, the next card is just turned up
	let canAdvance = $derived(current !== null && current.kind !== 'conclusion' && deck.length > 0);

	/** @param {number} [count] how many to skip, when it isn't the card's own progress number */
	function advance(count) {
		if (!canAdvance) return;
		const by = count === undefined ? advanceBy : capAdvance(count);
		// skipped cards go onto the revealed pile face up, like any other card
		revealed = [...deck.slice(0, by).reverse(), ...revealed];
		deck = deck.slice(by);
		current = null;
		choosing = false;
		// then turn up the next card as the new offer
		drawCard();
	}

	// Set while the card you are playing lets you retreat: how many cards go
	// back. Not offered when you are playing the card's Night section instead,
	// and the introduction always stays at the bottom of the revealed pile.
	let retreatBy = $derived(
		current &&
			!current.kind &&
			'retreat' in current &&
			current.retreat &&
			!(pushed && current.pushed)
			? Math.min(current.retreat, revealed.length - 1)
			: 0
	);

	/**
	 * The opposite of advancing: the top cards of the revealed pile go back on
	 * the deck one at a time (so the earliest of them ends up on top), then the
	 * next card is turned up. This is done instead of advancing.
	 */
	function retreat() {
		if (retreatBy === 0) return;
		const by = retreatBy;
		deck = [...revealed.slice(0, by).reverse(), ...deck];
		revealed = revealed.slice(by);
		current = null;
		choosing = false;
		pushed = false;
		drawCard();
	}

	/** Take the card you are playing into your item area, then advance as it says. */
	function keepAndAdvance() {
		if (!current || current.kind || keepAdvance === 0) return;
		const by = keepAdvance;
		// the card you are playing is always the top of the revealed pile
		kept = [...kept, current];
		revealed = revealed.slice(1);
		advance(by);
	}

	/** Discard a kept card: it goes to the bottom of the revealed pile. @param {number} index */
	function discardKept(index) {
		revealed = [...revealed, kept[index]];
		kept = kept.filter((_, i) => i !== index);
	}

	function resetGame() {
		deck = newDeck(chapterIndex);
		revealed = startRevealed();
		current = null;
		choosing = false;
		kept = [];
		resetItems();
		resetEnemies(chapterIndex);
		if (chapterIndex === 1) revealAllEnemies();
	}

	// On phones the table doesn't fit, so it's split into tabs and only one
	// group of components shows at a time. All of the `max-md:` classes below
	// belong to that layout; from `md` up everything is on the table at once.
	const tabs = /** @type {const} */ ([
		{ id: 'story', label: 'Story' },
		{ id: 'tracker', label: 'Tracker' },
		{ id: 'fight', label: 'Fight' },
		{ id: 'hero', label: 'Hero' }
	]);
	/** @type {(typeof tabs)[number]['id']} */
	let tab = $state('story');

	/** @param {(typeof tabs)[number]['id']} next */
	function showTab(next) {
		tab = next;
		window.scrollTo(0, 0);
	}

	/**
	 * Classes for an element that already has a box: hidden on phones unless its tab is open.
	 * @param {(typeof tabs)[number]['id']} t
	 */
	const only = (t) => (tab === t ? '' : 'max-md:hidden');

	/**
	 * Classes for a `contents` wrapper: on phones it becomes a centred box when
	 * its tab is open (so it can be ordered) and is hidden otherwise.
	 * @param {(typeof tabs)[number]['id']} t
	 */
	const pane = (t) =>
		tab === t ? 'max-md:flex max-md:flex-col max-md:items-center' : 'max-md:hidden';

	/** @param {number} newChapter */
	function changeChapter(newChapter) {
		chapterIndex = newChapter;
		deck = newDeck(newChapter);
		revealed = startRevealed();
		current = null;
		choosing = false;
		kept = [];
		resetEnemies(newChapter);
		if (newChapter === 1) revealAllEnemies();
	}
</script>

{#snippet face(/** @type {DeckCard} */ card)}
	{#if card.kind === 'intro'}
		<ChapterCard
			title="Introduction"
			text={chapterCards.intro}
			vertical={!!theme?.vertical}
			progress={card.progress}
		/>
	{:else if card.kind === 'conclusion'}
		<ChapterCard
			title="Conclusion"
			text={chapterCards.conclusion}
			image={chapterCards.conclusionImage}
			vertical={!!theme?.vertical}
		/>
	{:else if card.kind === 'enemy'}
		<EnemyCard enemy={card} />
	{:else if theme}
		<StoryCard {card} {theme} />
	{:else}
		<Card {card} />
	{/if}
{/snippet}

{#snippet back()}
	{#if theme}
		<StoryCardBack {theme} />
	{:else}
		<div
			class="flex h-full w-full items-center justify-center rounded-md border-2 border-slate-800 bg-gradient-to-br from-purple-600 to-purple-900"
		>
			<div class="text-3xl text-white">Chapter {chapterIndex + 1}</div>
		</div>
	{/if}
{/snippet}

<div
	class="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-stone-100 py-6 max-md:justify-start max-md:pt-[10px] max-md:pb-[140px]"
>
	<div
		class="flex w-full max-w-[1800px] min-w-[1478px] flex-col items-start gap-6 px-6 max-md:min-w-0 max-md:items-center max-md:gap-5 max-md:px-0"
	>
		<!-- desktop: tracker on the left; story row and hero row stacked on the right -->
		<div class="flex items-start gap-8 max-md:contents">
			<!-- the conclusion replaces the tracker, so on phones it also shows under the story controls -->
			<div
				class="contents {tab === 'tracker' || (tab === 'story' && chapterCardView)
					? 'max-md:order-3 max-md:block'
					: 'max-md:hidden'}"
			>
				<div class="flex w-[381px] shrink-0 flex-col items-center gap-4">
					<!-- hidden rather than removed while peeking, so the tracks keep their values -->
					<div class="flex flex-col gap-4 {chapterCardView ? 'hidden' : ''}">
						<TrackerCards />
					</div>
					{#if chapterCardView}
						<div class={cardShape}>
							<ChapterCard
								title="Conclusion"
								text={chapterCards.conclusion}
								image={chapterCards.conclusionImage}
								vertical={!!theme?.vertical}
							/>
						</div>
					{/if}
				</div>
			</div>
			<div class="flex min-w-0 flex-1 flex-col gap-6 max-md:contents">
				<div class="flex items-start gap-8 max-md:contents" style="perspective: 1500px;">
					<!-- portrait piles sit side by side; landscape ones stack -->
					<div
						class="flex flex-col items-center gap-2 max-md:order-1 {theme?.vertical
							? 'md:flex-row md:items-start md:gap-6'
							: ''} {only('story')}"
					>
						<div class="flex flex-col items-center gap-2">
							<div class="relative {cardShape}">
								{#if deck.length > 0}
									{#each Array(Math.min(deck.length - 1, 3)) as _, i (i)}
										<div
											class="absolute inset-0 {theme
												? 'rounded-xl border'
												: 'rounded-md border-2 border-slate-800 bg-purple-800'}"
											style="{theme
												? `background: ${theme.stackBack}; border-color: ${theme.edge};`
												: ''} transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i -
												1};"
										></div>
									{/each}
									<button
										onclick={drawCard}
										disabled={deckLocked}
										class="relative h-full w-full cursor-pointer disabled:cursor-not-allowed"
										aria-label={choosing ? 'Push your luck: draw the next card' : 'Draw top card'}
									>
										{@render back()}
									</button>
								{:else}
									<button
										onclick={resetGame}
										class="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl table-slot"
									>
										<span>Empty</span>
										<span class="text-sm">Click to reset game</span>
									</button>
								{/if}
							</div>
							<p class="mt-1 table-label">Deck: {deck.length}</p>
						</div>

						<div class="flex flex-col items-center gap-2">
							<div class="relative {theme?.vertical ? 'md:mt-0' : ''} mt-3 {cardShape}">
								{#if revealed.length > 0}
									{#each Array(Math.min(revealed.length - 1, 3)) as _, i (i)}
										<div
											class="absolute inset-0 {theme
												? 'rounded-xl border'
												: 'rounded-md border bg-white'}"
											style="{theme
												? `background: ${theme.stackFront}; border-color: ${theme.edge};`
												: ''} transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i -
												1};"
										></div>
									{/each}
									{#key revealed.length}
										<div class="deal-flip relative h-full w-full">
											<div
												class="face flex h-full w-full items-center justify-center rounded-md border-2 border-slate-800 bg-gradient-to-br from-purple-600 to-purple-900"
											>
												<div class="text-6xl text-yellow-300">★</div>
											</div>
											<div class="face face-front">
												{@render face(revealed[0])}
											</div>
										</div>
									{/key}
									{#if choosing}
										<!-- the revealed card is an offer: click it to commit to it -->
										<button
											onclick={playRevealed}
											class="absolute inset-0 z-10 cursor-pointer rounded-xl ring-4 ring-[#d9a441] ring-offset-2 ring-offset-stone-100"
											aria-label="Play this card"
										></button>
									{:else if current}
										<div
											class="pointer-events-none absolute inset-0 z-10 rounded-xl ring-4 ring-[#3f7a4a] ring-offset-2 ring-offset-stone-100"
										></div>
									{/if}
								{:else}
									<div class="flex h-full w-full items-center justify-center rounded-xl table-slot">
										Empty
									</div>
								{/if}
							</div>
							<p class="table-label">
								Revealed: {revealed.length}
							</p>
						</div>
					</div>
					<div class="flex w-[264px] shrink-0 flex-col items-center gap-2 max-md:contents">
						<div
							class="flex w-full flex-col items-center gap-2 max-md:order-2 max-md:w-[264px] {only(
								'story'
							)}"
						>
							<p class="min-h-[60px] text-center table-label">
								{#if choosing}
									Play this card, or push your luck and draw again. You must play the card you draw.
								{:else if current?.kind === 'conclusion'}
									You have reached the conclusion.
								{:else if current}
									{#if pushed}
										You pushed your luck, so you must play this card{'pushed' in current &&
										current.pushed
											? ': do its Night section instead of the top'
											: ''}. When you are done with it, advance.
									{:else}
										You are playing this card. When you are done with it, advance.
									{/if}
								{:else}
									Draw a card from the deck.
								{/if}
							</p>
							<button
								onclick={playRevealed}
								disabled={!choosing}
								class="table-button table-button-primary disabled:cursor-default disabled:opacity-40"
							>
								Play this card
							</button>
							{#if retreatBy > 0}
								<button onclick={retreat} class="table-button table-button-primary">
									Retreat {retreatBy}
								</button>
							{/if}
							{#if keepAdvance > 0}
								<button onclick={keepAndAdvance} class="table-button table-button-primary">
									Keep it and advance {capAdvance(keepAdvance)}
								</button>
							{/if}
							<button
								onclick={() => advance()}
								disabled={!canAdvance}
								class="table-button table-button-on disabled:cursor-default disabled:opacity-40"
								title="Flip cards off the deck unplayed, as many as the card you played says, then reveal the next card"
							>
								{canAdvance ? `Advance ${advanceBy}` : 'Advance'}
							</button>
							<select
								value={chapterIndex}
								onchange={(e) => changeChapter(Number(e.currentTarget.value))}
								class="w-full select-silver"
							>
								<option value={0}>Chapter 1</option>
								<option value={1}>Chapter 2</option>
								<option value={2}>Chapter 3</option>
							</select>
							<button
								onclick={() =>
									(chapterCardView = chapterCardView === 'conclusion' ? null : 'conclusion')}
								class="table-button {chapterCardView === 'conclusion' ? 'table-button-on' : ''}"
								>{chapterCardView === 'conclusion' ? 'Hide conclusion' : 'Show conclusion'}</button
							>

							<button onclick={() => rulesDialog.showModal()} class="table-button"
								>View Rules</button
							>
							<button
								onclick={() => {
									deckDialogOpen = true;
									deckDialog.showModal();
								}}
								class="table-button">View all cards</button
							>
						</div>

						<!-- on phones this is a bar pinned above the tabs while you fight -->
						<div
							class="flex w-full flex-col items-center gap-2 max-md:fixed max-md:inset-x-0 max-md:bottom-[52px] max-md:z-20 max-md:flex-row max-md:justify-center max-md:border-t max-md:border-ink/25 max-md:bg-stone-100 max-md:px-2 max-md:py-[8px] {only(
								'fight'
							)}"
						>
							<button
								onclick={rollDice}
								class="table-button table-button-primary max-md:h-12 max-md:w-auto max-md:shrink-0 max-md:px-3"
								>Roll dice</button
							>

							<!-- always reserves room for five dice so rolling doesn't shift the table -->
							<div class="flex h-12 w-[264px] justify-center gap-[6px]">
								{#each dice.results as result, i (i)}
									<button
										onclick={() => rerollDie(i)}
										class="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink bg-[#f4ead0] font-body text-2xl font-bold text-ink shadow-[inset_0_-3px_0_rgb(42_26_14/0.18),inset_0_2px_0_rgb(255_255_255/0.6),0_2px_4px_rgb(0_0_0/0.5)] hover:bg-[#fff6dc]"
										aria-label="Reroll die {i + 1}"
									>
										{result}
									</button>
								{/each}
							</div>
						</div>
					</div>
					<div class="contents max-md:order-1 {pane('fight')}">
						{#if chapterIndex === 1}
							<CompassCard />
						{:else if hasEnemyDeck(chapterIndex)}
							<EnemiesDeck />
						{/if}
					</div>
				</div>

				<!-- hero row; owned items wrap onto further lines as they pile up -->
				<div class="flex flex-wrap items-start gap-4 max-md:contents">
					<div class="contents max-md:order-3 {pane('fight')}">
						<HandRankings />
					</div>
					<div class="contents max-md:order-1 {pane('hero')}">
						<Character />
					</div>
					<div class="contents max-md:order-2 {pane('hero')}">
						<Wand />
					</div>
					<div class="contents max-md:order-3 {pane('hero')}">
						<ItemDeck />
					</div>
					<div
						class="contents {tab === 'hero' && items.owned.length > 0
							? 'max-md:order-4 max-md:flex max-md:flex-wrap max-md:justify-center max-md:gap-2'
							: 'max-md:hidden'}"
					>
						<OwnedItems />
					</div>
					<!-- story cards kept as items; right-click or long-press to discard -->
					<div
						class="contents {tab === 'hero' && kept.length > 0
							? 'max-md:order-5 max-md:flex max-md:flex-col max-md:items-center max-md:gap-2'
							: 'max-md:hidden'}"
					>
						{#each kept as card, i (i)}
							<div class="shrink-0 {cardShape}" use:secondaryPress={() => discardKept(i)}>
								{@render face(card)}
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>

		{#snippet revealedEnemies()}
			<!-- on phones: one row you swipe through sideways -->
			<div
				class="contents {tab === 'fight' && enemies.revealed.length > 0
					? 'max-md:order-2 max-md:flex max-md:w-full max-md:gap-3 max-md:overflow-x-auto max-md:px-[10px] max-md:pb-2 max-md:[&>*:first-child]:ml-auto max-md:[&>*:last-child]:mr-auto'
					: 'max-md:hidden'}"
			>
				<Enemies />
			</div>
		{/snippet}

		{#if enemies.revealed.length > 0}
			<div class="w-full overflow-x-auto max-md:contents">
				<div class="flex items-start gap-4 max-md:contents">
					{@render revealedEnemies()}
				</div>
			</div>
		{/if}
	</div>
</div>

<!-- phone-only tab bar -->
<nav
	class="fixed inset-x-0 bottom-0 z-30 hidden h-[52px] grid-cols-4 border-t border-[#d9a441]/60 bg-[#38241a] max-md:grid"
	aria-label="Sections"
>
	{#each tabs as t (t.id)}
		<button
			onclick={() => showTab(t.id)}
			aria-current={tab === t.id ? 'page' : undefined}
			class="cursor-pointer font-body text-[15px] font-medium {tab === t.id
				? 'bg-[#573a22] text-[#f7e3ae] shadow-[inset_0_3px_0_#d9a441]'
				: 'text-[#f0dfb4]/65'}"
		>
			{t.label}
		</button>
	{/each}
</nav>

<dialog
	bind:this={rulesDialog}
	onclick={(e) => {
		if (e.target === rulesDialog) rulesDialog.close();
	}}
	class="fixed inset-0 m-auto max-h-[90dvh] max-w-[calc(100vw-1rem)] overflow-y-auto rounded-lg p-6 backdrop:bg-black/50"
>
	<Rules />
	<button onclick={() => rulesDialog.close()} class="mt-4 border px-2 py-1 text-sm"
		>Close modal</button
	>
</dialog>

<dialog
	bind:this={deckDialog}
	onclose={() => (deckDialogOpen = false)}
	onclick={(e) => {
		if (e.target === deckDialog) deckDialog.close();
	}}
	class="fixed inset-0 m-auto max-h-[92dvh] w-[1500px] max-w-[calc(100vw-1rem)] overflow-y-auto rounded-lg bg-stone-100 p-6 backdrop:bg-black/60 max-md:p-2"
>
	<!-- only built while open, so the table isn't rendering a second copy of every card -->
	{#if deckDialogOpen}
		<div class="mb-4 flex items-center justify-between gap-4">
			<p class="font-display text-[20px] tracking-[0.06em] text-ink">
				Chapter {chapterIndex + 1} deck: {uniqueCards.length} different cards
			</p>
			<button onclick={() => deckDialog.close()} class="table-button w-auto!">Close</button>
		</div>
		<div class="flex flex-wrap justify-center gap-x-5 gap-y-4">
			{#each uniqueCards as { card, count }, i (i)}
				<div class="flex flex-col items-center gap-1">
					<div class={cardShape}>{@render face(card)}</div>
					<p class="table-label opacity-70">×{count}</p>
				</div>
			{/each}
		</div>
	{/if}
</dialog>

<style>
	.deal-flip {
		transform-style: preserve-3d;
		transform: rotateY(180deg);
	}
	.face {
		position: absolute;
		inset: 0;
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
	}
	.face-front {
		transform: rotateY(180deg);
	}
</style>
