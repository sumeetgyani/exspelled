<script>
	import { enemies, drawEnemy } from '$lib/enemies.svelte.js';
	import EnemyCardBack from './EnemyCardBack.svelte';
</script>

<div class="flex flex-col items-center gap-2">
	<div class="relative card-vertical">
		{#if enemies.deck.length > 0}
			{#each Array(Math.min(enemies.deck.length - 1, 2)) as _, i (i)}
				<div
					class="absolute inset-0 card-vertical border border-black bg-[#1a1518]"
					style="transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i - 1};"
				></div>
			{/each}
			<button
				onclick={drawEnemy}
				class="relative block card-vertical h-full w-full cursor-pointer transition-transform hover:-translate-y-0.5"
				aria-label="Draw enemy"
			>
				<EnemyCardBack />
			</button>
		{:else}
			<div class="flex card-vertical h-full w-full items-center justify-center table-slot">
				Empty
			</div>
		{/if}
	</div>
	<p class="table-label">Enemies: {enemies.deck.length}</p>
</div>
