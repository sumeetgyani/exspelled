<script>
	import Card from './Card.svelte';
	import Character from './Character.svelte';
	import Wand from './Wand.svelte';
	import OwnedItems from './OwnedItems.svelte';
	import ItemDeck from './ItemDeck.svelte';
	import Enemies from './Enemies.svelte';
	import { shuffle } from '$lib/shuffle.js';
	import { resetItems } from '$lib/items.svelte.js';
	import { resetEnemies } from '$lib/enemies.svelte.js';

	/**
	 * @typedef {{side1: string, side2: string, type: string, faceUp?: boolean}} GameCard
	 */

	/** @type {GameCard[]} */
	const initialCards = [
		{
			side1:
				'if no corruption, choose 1: gain 2 health or gain 2 energy. otherwise delay this card',
			side2: 'if no corruption, gain 3 health or gain 3 energy. otherwise lose 2 health',
			type: 'altar',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 5c-1.5 0-2.92.91-3.5 2.2v10.54c4.25-3.87 7-6.54 7-9.24c0-2-1.5-3.5-3.5-3.5m0-2C19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.53L12 21.35l-1.45-1.32C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3"/></svg>`
		},
		{
			side1: 'flip top 3 cards of item deck and buy',
			side2: 'same as side1 but everything cost 1 more',
			type: 'merchant',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M7 15h2c0 1.08 1.37 2 3 2s3-.92 3-2c0-1.1-1.04-1.5-3.24-2.03C9.64 12.44 7 11.78 7 9c0-1.79 1.47-3.31 3.5-3.82V3h3v2.18C15.53 5.69 17 7.21 17 9h-2c0-1.08-1.37-2-3-2s-3 .92-3 2c0 1.1 1.04 1.5 3.24 2.03C14.36 11.56 17 12.22 17 15c0 1.79-1.47 3.31-3.5 3.82V21h-3v-2.18C8.47 18.31 7 16.79 7 15"/></svg>`
		},
		{
			side1: 'fight random enemy',
			side2: 'fight random enemy, they attack first and start with +1 health',
			type: 'enemy',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m6.2 2.44l11.9 11.9l2.12-2.12l1.41 1.41l-2.47 2.47l3.18 3.18c.39.39.39 1.02 0 1.41l-.71.71a.996.996 0 0 1-1.41 0L17 18.23l-2.44 2.47l-1.41-1.41l2.12-2.12l-11.9-11.9V2.44zM15.89 10l4.74-4.74V2.44H17.8l-4.74 4.74zm-4.95 5l-2.83-2.87l-2.21 2.21l-2.12-2.12l-1.41 1.41l2.47 2.47l-3.18 3.19a.996.996 0 0 0 0 1.41l.71.71c.39.39 1.02.39 1.41 0L7 18.23l2.44 2.47l1.41-1.41l-2.12-2.12z"/></svg>`
		},
		{
			side1: 'fight random enemy',
			side2: 'fight random enemy, they attack first and start with +1 health',
			type: 'enemy',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m6.2 2.44l11.9 11.9l2.12-2.12l1.41 1.41l-2.47 2.47l3.18 3.18c.39.39.39 1.02 0 1.41l-.71.71a.996.996 0 0 1-1.41 0L17 18.23l-2.44 2.47l-1.41-1.41l2.12-2.12l-11.9-11.9V2.44zM15.89 10l4.74-4.74V2.44H17.8l-4.74 4.74zm-4.95 5l-2.83-2.87l-2.21 2.21l-2.12-2.12l-1.41 1.41l2.47 2.47l-3.18 3.19a.996.996 0 0 0 0 1.41l.71.71c.39.39 1.02.39 1.41 0L7 18.23l2.44 2.47l1.41-1.41l-2.12-2.12z"/></svg>`
		},
		{
			side1: 'roll d6. 1-2: gain an item. 3-6: fight a random enemy, they attack first',
			side2: 'roll d6. 1-5: fight a random enemy, they attack first. 6: gain an item',
			type: 'forest',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12L12 2L5 12h1.86L3 18h7v4h4v-4h7l-3.86-6z"/></svg>`
		},
		{
			side1: 'roll d6. 1-2: gain an item. 3-6: fight a random enemy, they attack first',
			side2: 'roll d6. 1-5: fight a random enemy, they attack first. 6: gain an item',
			type: 'forest',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12L12 2L5 12h1.86L3 18h7v4h4v-4h7l-3.86-6z"/></svg>`
		},
		{
			side1: 'Choose 1: lose 1 health and gain 2 energy or delay this card',
			side2: 'Lose 2 health and gain 1 energy',
			type: 'enchanted forest',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12L12 2L5 12h1.86L3 18h7v4h4v-4h7l-3.86-6z"/></svg>`
		},
		{
			side1: 'Choose 1: lose 1 health and gain 2 energy or delay this card',
			side2: 'Lose 2 health and gain 1 energy',
			type: 'enchanted forest',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12L12 2L5 12h1.86L3 18h7v4h4v-4h7l-3.86-6z"/></svg>`
		},
		{
			side1: 'Choose 1: gain 1 corruption and 1 energy or delay this card',
			side2: 'Remove 1 corruption and lose 1 energy',
			type: 'the calling',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m15.8 18.5l6 1.6l-.4 1.9l-9.4-2.5L2.6 22l-.5-1.9l6-1.6L2 16.9l.5-1.9l9.4 2.5l9.4-2.5l.5 1.9zM18 8c0 1.8-.8 3.3-2 4.4V15h-2v-2h-1v2h-2v-2h-1v2H8v-2.6C6.8 11.3 6 9.8 6 8a6 6 0 0 1 6-6a6 6 0 0 1 6 6m-7-.5c0-.8-.7-1.5-1.5-1.5S8 6.7 8 7.5S8.7 9 9.5 9S11 8.3 11 7.5m2 3.5l-1-2l-1 2zm3-3.5c0-.8-.7-1.5-1.5-1.5S13 6.7 13 7.5S13.7 9 14.5 9S16 8.3 16 7.5"/></svg>`
		},
		{
			side1: 'Choose 1: gain 1 corruption and 1 energy or delay this card',
			side2: 'Remove 1 corruption and lose 1 energy',
			type: 'the calling',
			icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m15.8 18.5l6 1.6l-.4 1.9l-9.4-2.5L2.6 22l-.5-1.9l6-1.6L2 16.9l.5-1.9l9.4 2.5l9.4-2.5l.5 1.9zM18 8c0 1.8-.8 3.3-2 4.4V15h-2v-2h-1v2h-2v-2h-1v2H8v-2.6C6.8 11.3 6 9.8 6 8a6 6 0 0 1 6-6a6 6 0 0 1 6 6m-7-.5c0-.8-.7-1.5-1.5-1.5S8 6.7 8 7.5S8.7 9 9.5 9S11 8.3 11 7.5m2 3.5l-1-2l-1 2zm3-3.5c0-.8-.7-1.5-1.5-1.5S13 6.7 13 7.5S13.7 9 14.5 9S16 8.3 16 7.5"/></svg>`
		}
	];

	let deck = $state(shuffle(initialCards));
	/** @type {typeof initialCards} */
	let revealed = $state([]);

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
		deck = shuffle(initialCards);
		revealed = [];
		resetItems();
		resetEnemies();
	}
</script>

<div class="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-blue-100">
	<div class="flex items-start justify-center gap-12" style="perspective: 1500px;">
		<ItemDeck />
		<div class="flex flex-col items-center gap-2">
			<div class="relative aspect-[7/5] h-[300px]">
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
								<div class="text-6xl text-yellow-300">★</div>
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
			<p class="text-sm text-slate-700">Deck: {deck.length}</p>
		</div>

		<div class="flex flex-col items-center gap-2">
			<div class="relative aspect-[7/5] h-[300px]">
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
	</div>

	<div class="mt-8 flex gap-4">
		<Character />
		<Wand />
		<OwnedItems />
		<Enemies />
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
