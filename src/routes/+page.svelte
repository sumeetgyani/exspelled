<script>
	import Card from './Card.svelte';
	import StoryCard from './StoryCard.svelte';
	import StoryCardBack from './StoryCardBack.svelte';
	import ChapterCard from './ChapterCard.svelte';
	import { storyThemes } from '$lib/storyThemes.js';
	import Character from './Character.svelte';
	import JumboCard from './JumboCard.svelte';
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
	 * @typedef {(typeof chapter1Locations)[number] & { kind?: undefined }} StoryDeckCard
	 * @typedef {import('$lib/enemies.svelte.js').Enemy & { kind: 'enemy' }} EnemyDeckCard
	 * @typedef {{ kind: 'intro', progress: number }} IntroCard
	 * @typedef {{ kind: 'conclusion', progress?: undefined }} ConclusionCard
	 * @typedef {StoryDeckCard | EnemyDeckCard | IntroCard | ConclusionCard} DeckCard
	 * @typedef {DeckCard & { skipped?: boolean }} RevealedCard
	 */

	// every card goes into its chapter deck this many times
	const COPIES_PER_CARD = 3;
	/** @param {DeckCard[]} cards */
	const copies = (cards) => cards.flatMap((card) => Array(COPIES_PER_CARD).fill(card));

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
	/**
	 * Setup: shuffle the chapter's cards and put the conclusion on the bottom,
	 * so reaching it means you've got through the deck. The introduction starts
	 * face up on the revealed pile (see `startRevealed`).
	 * @param {number} chapter
	 * @returns {DeckCard[]}
	 */
	const newDeck = (chapter) => [...shuffle(deckByChapter[chapter]), { kind: 'conclusion' }];

	/** @returns {RevealedCard[]} */
	const startRevealed = () => [{ kind: 'intro', progress: 0 }];

	let deck = $state(newDeck(chapterIndex));
	let revealed = $state(startRevealed());
	// the card you drew and are dealing with; once done, Advance flips its
	// progress number of cards off the deck unplayed
	let current = $state(/** @type {DeckCard | null} */ (null));
	// advancing never flips the conclusion: it stops on the card above it
	let advanceBy = $derived(
		current
			? Math.min(current.progress ?? 0, deck.filter((card) => card.kind !== 'conclusion').length)
			: 0
	);

	resetEnemies(chapterIndex);
	if (chapterIndex === 1) revealAllEnemies();

	function drawCard() {
		if (deck.length === 0) return;
		current = deck[0];
		revealed = [deck[0], ...revealed];
		deck = deck.slice(1);
	}

	function advance() {
		if (advanceBy === 0) return;
		const skipped = deck.slice(0, advanceBy).map((card) => ({ ...card, skipped: true }));
		revealed = [...skipped.reverse(), ...revealed];
		deck = deck.slice(advanceBy);
		current = null;
	}

	function resetGame() {
		deck = newDeck(chapterIndex);
		revealed = startRevealed();
		current = null;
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
				<JumboCard {chapterCardView} {chapterCards} />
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
										class="relative h-full w-full cursor-pointer"
										aria-label="Draw top card"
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
												<!-- cards skipped by Advance lie face down -->
												{#if revealed[0].skipped}
													{@render back()}
												{:else}
													{@render face(revealed[0])}
												{/if}
											</div>
										</div>
									{/key}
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
							<button
								onclick={advance}
								disabled={advanceBy === 0}
								class="table-button table-button-on disabled:cursor-default disabled:opacity-40"
								title="Flip cards off the deck unplayed, as many as the card you drew says"
							>
								{advanceBy > 0 ? `Advance ${advanceBy}` : 'Advance'}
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
