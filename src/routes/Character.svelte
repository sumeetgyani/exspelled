<script>
	import characters from '../data/characters.js';
	import CharacterCard from './CharacterCard.svelte';

	import { player, selectCharacter } from '$lib/player.svelte.js';

	let character = $derived(characters[player.characterIndex]);
</script>

<div class="flex flex-col items-center gap-2">
	<CharacterCard {character} />
	<select
		value={player.characterIndex}
		onchange={(e) => selectCharacter(Number(e.currentTarget.value))}
		class="select-silver"
	>
		{#each characters as c, i}
			<option value={i}>{c.name}</option>
		{/each}
	</select>
</div>
