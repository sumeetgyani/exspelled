<script>
	import { items, drawItem } from '$lib/items.svelte.js';
	import ItemCardBack from './ItemCardBack.svelte';
</script>

<div class="flex flex-col items-center gap-2">
	<div class="relative card-item">
		{#if items.deck.length > 0}
			{#each Array(Math.min(items.deck.length - 1, 2)) as _, i (i)}
				<div
					class="absolute inset-0 card-item border border-leather-dark bg-leather"
					style="transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i - 1};"
				></div>
			{/each}
			<button
				onclick={drawItem}
				class="relative block card-item h-full w-full cursor-pointer transition-transform hover:-translate-y-0.5"
				aria-label="Draw item"
			>
				<ItemCardBack />
			</button>
		{:else}
			<div
				class="flex card-item h-full w-full items-center justify-center border-2 border-dashed border-ink-soft/50 font-flavor text-ink-soft/70 italic"
			>
				Empty
			</div>
		{/if}
	</div>
	<p class="font-body text-sm text-ink-soft">Items: {items.deck.length}</p>
</div>
