<script>
	import { enemies, returnEnemy } from '$lib/enemies.svelte.js';
	import EnemyCard from './EnemyCard.svelte';
</script>

{#each enemies.revealed as enemy, i (i)}
	<EnemyCard {enemy} onreturn={() => returnEnemy(i)} />
{/each}
