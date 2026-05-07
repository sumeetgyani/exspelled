<script>
	import { items, drawItem } from '$lib/items.svelte.js';
</script>

<div class="flex flex-col items-center gap-2">
	<div class="relative aspect-[5/7] h-[250px]">
		{#if items.deck.length > 0}
			{#each Array(Math.min(items.deck.length - 1, 2)) as _, i (i)}
				<div
					class="absolute inset-0 rounded-md border-2 border-slate-800 bg-green-800"
					style="transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i - 1};"
				></div>
			{/each}
			<button
				onclick={drawItem}
				class="relative h-full w-full cursor-pointer rounded-md border-2 border-slate-800 bg-gradient-to-br from-green-600 to-green-900"
				aria-label="Draw item"
			>
				<div class="flex h-full w-full items-center justify-center">
					<div class="text-4xl text-yellow-300">?</div>
				</div>
			</button>
		{:else}
			<div
				class="flex h-full w-full items-center justify-center rounded-md border-2 border-dashed border-slate-400 text-slate-500"
			>
				Empty
			</div>
		{/if}
	</div>
	<p class="text-sm text-slate-700">Items: {items.deck.length}</p>
</div>
