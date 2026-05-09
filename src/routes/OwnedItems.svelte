<script>
	import { items, returnItem } from '$lib/items.svelte.js';
</script>

{#each items.owned as item, i}
	<div
		class="card-item border bg-white p-4"
		oncontextmenu={(e) => {
			e.preventDefault();
			returnItem(i);
		}}
	>
		<p class="mb-2 font-bold">Cost: {item.cost}</p>
		<p class="font-bold">{item.name}</p>
		<p>{item.description}</p>
	</div>
{/each}
