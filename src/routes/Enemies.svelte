<script>
	import { enemies, returnEnemy } from '$lib/enemies.svelte.js';
</script>

{#each enemies.revealed as enemy, i}
	<div
		class="card-vertical border bg-white p-4 text-sm"
		oncontextmenu={(e) => {
			e.preventDefault();
			returnEnemy(i);
		}}
	>
		<p class="text-base font-bold">{enemy.name}</p>
		<img class="my-2 aspect-video w-64 object-cover" src={enemy.image} alt="" />
		<p><span class="font-bold">Health:</span> {enemy.health}</p>
		<p><span class="font-bold">Attack:</span> {enemy.attack}</p>
		<p><span class="font-bold">Ability:</span> {enemy.ability}</p>
		<p><span class="font-bold">Reward:</span> {enemy.reward}</p>
	</div>
{/each}
