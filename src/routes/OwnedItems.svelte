<script>
	import { items, returnItem } from '$lib/items.svelte.js';
</script>

{#each items.owned as item, i}
	<div
		class="card-item border bg-white p-4 text-sm"
		oncontextmenu={(e) => {
			e.preventDefault();
			returnItem(i);
		}}
	>
		<div class="mb-2 flex items-baseline justify-between font-bold">
			<div>
				<p class="text-base">{item.name}</p>
				<p class="text-[10px] tracking-wider text-slate-500 uppercase">{item.type}</p>
			</div>
			<p class="bg-black px-1.5 text-white">{item.cost}</p>
		</div>
		<img class="mb-2 w-32" src={item.image} alt="" />
		<p>{item.description}</p>
	</div>
{/each}
