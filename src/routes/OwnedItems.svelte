<script>
	import { items, returnItem } from '$lib/items.svelte.js';
	import ItemCard from './ItemCard.svelte';
	import { secondaryPress } from '$lib/secondaryPress.js';
</script>

{#each items.owned as item, i}
	<div class="contents" use:secondaryPress={() => returnItem(i)}>
		<ItemCard {item} />
	</div>
{/each}
