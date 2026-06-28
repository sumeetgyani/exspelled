<script>
	let { card } = $props();

	// 4.29 pixels per mm
</script>

<div class="relative grid card-horizontal grid-cols-2 border bg-white text-sm">
	<div class="border-r border-slate-300 p-4">
		<p class="mb-2 text-xs font-semibold tracking-wider text-emerald-600 uppercase">
			{card.name}
		</p>
		<p class="pr-6">{card.side1}</p>
	</div>
	<div class="mt-6 p-4 pl-10">
		{#if card.side2}
			{card.side2}
		{:else}
			<span class="text-slate-500 italic">This card cannot be delayed, you must do side 1</span>
		{/if}
	</div>
	<div
		class="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white [&>svg]:h-8 [&>svg]:w-8"
	>
		{@html card.icon ?? '?'}
	</div>
</div>
