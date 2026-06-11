<script>
	/**
	 * @type {{ enemy: import('$lib/enemies.svelte.js').RevealedEnemy & { location?: string }, onreturn?: () => void }}
	 */
	let { enemy, onreturn } = $props();
</script>

<div
	class="card-vertical relative border bg-white p-4 text-sm"
	oncontextmenu={(e) => {
		e.preventDefault();
		onreturn?.();
	}}
>
	{#if enemy.location}
		<div
			class="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black font-bold text-white uppercase"
		>
			{enemy.location[0]}
		</div>
	{/if}
	<p class="text-base font-bold">{enemy.name}</p>
	<img class="my-2 aspect-video w-64 object-cover" src={enemy.image} alt="" />
	<p><span class="font-bold">Health:</span> {enemy.health}</p>
	<p><span class="font-bold">Attack:</span> {enemy.attack}</p>
	<p><span class="font-bold">Ability:</span> {enemy.ability}</p>
	<p><span class="font-bold">Reward:</span> {enemy.reward}</p>
</div>
