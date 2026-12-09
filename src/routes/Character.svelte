<script>
	import characters from '../data/characters.js';
	import CharacterCard from './CharacterCard.svelte';

	let characterIndex = $state(0);
	let character = $derived(characters[characterIndex]);
</script>

<div class="flex flex-col items-center gap-2">
	<CharacterCard {character} />
	<select
		bind:value={characterIndex}
		class="rounded-md border border-ink/60 bg-parchment-light px-2 py-1 font-body text-sm font-medium text-ink"
	>
		{#each characters as c, i}
			<option value={i}>{c.name}</option>
		{/each}
	</select>
</div>
