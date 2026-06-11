<script>
	import Card from './Card.svelte';
	import Character from './Character.svelte';
	import JumboCard from './JumboCard.svelte';
	import Wand from './Wand.svelte';
	import Skill from './Skill.svelte';
	import OwnedItems from './OwnedItems.svelte';
	import ItemDeck from './ItemDeck.svelte';
	import Enemies from './Enemies.svelte';
	import EnemiesDeck from './EnemiesDeck.svelte';
	import CompassCard from './CompassCard.svelte';
	import { shuffle } from '$lib/shuffle.js';
	import { resetItems } from '$lib/items.svelte.js';
	import { resetEnemies, revealAllEnemies } from '$lib/enemies.svelte.js';
	import { dice, rerollDie } from '$lib/dice.svelte.js';
	import chapter1Locations from '../data/chapter1Locations.js';
	import chapter2Locations from '../data/chapter2Locations.js';
	import chapter3Locations from '../data/chapter3Locations.js';

	const locationsByChapter = [chapter1Locations, chapter2Locations, chapter3Locations];

	let chapterIndex = $state(1);
	let deck = $state(shuffle(locationsByChapter[chapterIndex]));
	/** @type {(typeof locationsByChapter)[number]} */
	let revealed = $state([]);

	// default to chapter 2 for testing
	resetEnemies(chapterIndex);
	if (chapterIndex === 1) revealAllEnemies();

	function drawCard() {
		if (deck.length === 0) return;
		revealed = [deck[0], ...revealed];
		deck = deck.slice(1);
	}

	function returnRevealedToBottom() {
		if (revealed.length === 0) return;
		const card = revealed[0];
		revealed = revealed.slice(1);
		deck = [...deck, { ...card, faceUp: true }];
	}

	function resetGame() {
		deck = shuffle(locationsByChapter[chapterIndex]);
		revealed = [];
		resetItems();
		resetEnemies(chapterIndex);
		if (chapterIndex === 1) revealAllEnemies();
	}

	/** @param {number} newChapter */
	function changeChapter(newChapter) {
		chapterIndex = newChapter;
		deck = shuffle(locationsByChapter[newChapter]);
		revealed = [];
		resetEnemies(newChapter);
		if (newChapter === 1) revealAllEnemies();
	}
</script>

<div class="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-stone-100 py-8">
	<div class="flex w-[1478px] flex-col items-start gap-8">
	<div class="flex items-start gap-12" style="perspective: 1500px;">
		<JumboCard />
		<div class="flex flex-col items-center gap-2">
			<div class="card-horizontal relative">
				{#if deck.length > 0}
					{#each Array(Math.min(deck.length - 1, 3)) as _, i (i)}
						<div
							class="absolute inset-0 rounded-md border-2 border-slate-800 bg-purple-800"
							style="transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i - 1};"
						></div>
					{/each}
					<button
						onclick={drawCard}
						class="relative h-full w-full cursor-pointer"
						aria-label="Draw top card"
					>
						{#if deck[0].faceUp}
							<Card card={deck[0]} />
						{:else}
							<div
								class="flex h-full w-full items-center justify-center rounded-md border-2 border-slate-800 bg-gradient-to-br from-purple-600 to-purple-900"
							>
								<div class="text-3xl text-white">Chapter {chapterIndex + 1}</div>
							</div>
						{/if}
					</button>
				{:else}
					<button
						onclick={resetGame}
						class="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-slate-400 text-slate-500"
					>
						<span>Empty</span>
						<span class="text-sm">Click to reset game</span>
					</button>
				{/if}
			</div>
			<p class="mt-1 text-sm text-slate-700">Deck: {deck.length}</p>

			<div class="card-horizontal relative mt-3">
				{#if revealed.length > 0}
					{#each Array(Math.min(revealed.length - 1, 3)) as _, i (i)}
						<div
							class="absolute inset-0 rounded-md border bg-white"
							style="transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i - 1};"
						></div>
					{/each}
					{#key revealed.length}
						<div class="deal-flip relative h-full w-full">
							<div
								class="face flex h-full w-full items-center justify-center rounded-md border-2 border-slate-800 bg-gradient-to-br from-purple-600 to-purple-900"
							>
								<div class="text-6xl text-yellow-300">★</div>
							</div>
							<div
								class="face face-front"
								oncontextmenu={(e) => {
									e.preventDefault();
									returnRevealedToBottom();
								}}
							>
								<Card card={revealed[0]} />
							</div>
						</div>
					{/key}
				{:else}
					<div
						class="flex h-full w-full items-center justify-center rounded-md border-2 border-dashed border-slate-400 text-slate-500"
					>
						Empty
					</div>
				{/if}
			</div>
			<p class="text-sm text-slate-700">Revealed: {revealed.length}</p>
		</div>
		<div class="flex flex-col items-center gap-2">
			<select
				value={chapterIndex}
				onchange={(e) => changeChapter(Number(e.currentTarget.value))}
				class="w-full border bg-white px-2 py-1 text-sm"
			>
				<option value={0}>Chapter 1</option>
				<option value={1}>Chapter 2</option>
				<option value={2}>Chapter 3</option>
			</select>
			<ItemDeck />
		</div>
		{#if chapterIndex === 1}
			<CompassCard />
		{:else}
			<EnemiesDeck />
		{/if}
	</div>

	<div class="w-full overflow-x-auto">
		<div class="flex items-start gap-4">
			{#if dice.results.length > 0}
				<div class="flex flex-col gap-2">
					{#each dice.results as result, i (i)}
						<button
							onclick={() => rerollDie(i)}
							class="flex h-12 w-12 cursor-pointer items-center justify-center rounded-md border-2 border-slate-800 bg-white text-2xl font-bold shadow hover:bg-slate-100"
							aria-label="Reroll die {i + 1}"
						>
							{result}
						</button>
					{/each}
				</div>
			{/if}
			<Character />
			<Skill />
			<Wand />
			<OwnedItems />
			{#if chapterIndex !== 1}
				<Enemies />
			{/if}
		</div>
	</div>
	{#if chapterIndex === 1}
		<div class="w-full overflow-x-auto">
			<div class="flex items-start gap-4">
				<Enemies />
			</div>
		</div>
	{/if}
	</div>
</div>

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
