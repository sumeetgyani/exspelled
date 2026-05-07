<script>
	let { card } = $props();

	/** @type {Record<string, string>} */
	const typeIcons = {
		enemy: '⚔',
		altar: '✦'
	};
</script>

<div class="relative grid aspect-[7/5] h-[300px] grid-cols-2 border bg-white">
	<div class="border-r border-slate-300 p-4">{card.side1}</div>
	<div class="p-4">{card.side2}</div>
	<div
		class="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white text-2xl"
	>
		{typeIcons[card.type] ?? '?'}
	</div>
</div>
