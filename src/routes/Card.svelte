<script>
	let { card } = $props();
</script>

<div class="relative grid aspect-[7/5] h-[300px] grid-cols-2 border bg-white">
	<div class="border-r border-slate-300 p-4">
		<p class="mb-2 text-xs font-semibold tracking-wider text-emerald-600 uppercase">
			{card.type}
		</p>
		<p>{card.side1}</p>
	</div>
	<div class="mt-6 p-4">{card.side2}</div>
	<div
		class="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white [&>svg]:h-8 [&>svg]:w-8"
	>
		{@html card.icon ?? '?'}
	</div>
</div>
