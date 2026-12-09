<script>
	import wands from '../data/wands.js';
	import WandCard from './WandCard.svelte';

	let wandIndex = $state(0);
	let wand = $derived(wands[wandIndex]);
</script>

<div class="flex flex-col items-center gap-2">
	<WandCard {wand} />
	<select bind:value={wandIndex} class="select-silver">
		{#each wands as w, i}
			<option value={i}>{w.name}</option>
		{/each}
	</select>
</div>
