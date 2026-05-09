<script>
	import { enemies, returnEnemy } from '$lib/enemies.svelte.js';

	/** @param {number} n */
	const clamp = (n) => Math.max(0, Math.min(6, n || 0));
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
		<label class="flex items-center gap-2">
			<span class="font-bold">❤️:</span>
			<input
				type="number"
				min="0"
				max="6"
				bind:value={enemy.currentHealth}
				oninput={() => (enemy.currentHealth = clamp(enemy.currentHealth))}
				class="w-14 border px-1"
			/>
		</label>
		<p><span class="font-bold">Ability:</span> {enemy.ability}</p>
		<p><span class="font-bold">Attack:</span> {enemy.attack}</p>
		<p><span class="font-bold">Reward:</span> {enemy.reward}</p>
	</div>
{/each}
