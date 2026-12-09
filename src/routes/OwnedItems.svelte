<script>
	import { items, returnItem } from '$lib/items.svelte.js';
	import ItemCard from './ItemCard.svelte';
</script>

{#each items.owned as item, i}
	<div
		class="contents"
		oncontextmenu={(e) => {
			e.preventDefault();
			returnItem(i);
		}}
	>
		<ItemCard {item} />
	</div>
{/each}
