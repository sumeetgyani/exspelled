<script>
	import { enemies, drawEnemy, returnEnemy } from '$lib/enemies.svelte.js';
</script>

{#each enemies.revealed as enemy, i}
	<div
		class="aspect-[5/7] w-[300px] border bg-white p-4"
		oncontextmenu={(e) => {
			e.preventDefault();
			returnEnemy(i);
		}}
	>
		<p class="font-bold">{enemy.name}</p>
		<img class="aspect-video w-64 object-cover" src={enemy.image} alt="" />
		<p><span class="font-bold">Health:</span> {enemy.health}</p>
		<p><span class="font-bold">Ability:</span> {enemy.ability}</p>
		<p><span class="font-bold">Attack:</span> {enemy.attack}</p>
		<p><span class="font-bold">Reward:</span> {enemy.reward}</p>
	</div>
{/each}

<div class="flex flex-col items-center gap-2">
	<div class="relative aspect-[5/7] w-[300px]">
		{#if enemies.deck.length > 0}
			{#each Array(Math.min(enemies.deck.length - 1, 2)) as _, i (i)}
				<div
					class="absolute inset-0 rounded-md border-2 border-slate-800 bg-red-800"
					style="transform: translate({(i + 1) * 3}px, {(i + 1) * 3}px); z-index: {-i - 1};"
				></div>
			{/each}
			<button
				onclick={drawEnemy}
				class="relative h-full w-full cursor-pointer rounded-md border-2 border-slate-800 bg-gradient-to-br from-red-600 to-red-900"
				aria-label="Draw enemy"
			>
				<div class="flex h-full w-full items-center justify-center">
					<div class="text-4xl text-yellow-300">!</div>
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
	<p class="text-sm text-slate-700">Enemies: {enemies.deck.length}</p>
</div>
