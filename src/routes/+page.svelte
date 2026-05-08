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
			side1: 'choose 1: gain 2 health or gain 2 energy',
			side2: 'choose 1: gain 3 health or gain 3 energy or gain an item',
			type: 'altar'
		},
		{
			side1: 'flip top 3 cards of item deck and buy',
			side2: 'same as side1 but everything cost 1 more',
			type: 'merchant'
		},
		{
			side1: 'fight random enemy',
			side2: 'fight random enemy, they attack first and start with +1 health',
			type: 'enemy'
		},
		{
			side1: 'fight random enemy',
			side2: 'fight random enemy, they attack first and start with +1 health',
			type: 'enemy'
		},
		{
			side1: 'roll d6. 1-2: gain an item. 3-6: fight a random enemy, they attack first',
			side2: 'roll d6. 1-5: fight a random enemy, they attack first. 6: gain an item',
			type: 'forest'
		},
		{
			side1: 'roll d6. 1-2: gain an item. 3-6: fight a random enemy, they attack first',
			side2: 'roll d6. 1-5: fight a random enemy, they attack first. 6: gain an item',
			type: 'forest'
		},
		{
			side1: 'Choose 1: lose 1 health and gain 2 energy or delay this card',
			side2: 'Lose 2 health and gain 1 energy',
			type: 'enchanted forest'
		},
		{
			side1: 'Choose 1: lose 1 health and gain 2 energy or delay this card',
			side2: 'Lose 2 health and gain 1 energy',
			type: 'enchanted forest'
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
