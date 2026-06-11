<script>
	const directions = [
		{ key: 'N', deg: 0, pos: 'top-1 left-1/2 -translate-x-1/2' },
		{ key: 'E', deg: 90, pos: 'right-1 top-1/2 -translate-y-1/2' },
		{ key: 'S', deg: 180, pos: 'bottom-1 left-1/2 -translate-x-1/2' },
		{ key: 'W', deg: 270, pos: 'left-1 top-1/2 -translate-y-1/2' }
	];

	let selected = $state('N');
	let heading = $derived(directions.find((d) => d.key === selected)?.deg ?? 0);
</script>

<div class="card-vertical flex flex-col items-center gap-3 border bg-white p-4">
	<p class="text-base font-bold">Location</p>
	<div class="relative my-auto h-48 w-48 rounded-full border-2 border-slate-800 bg-stone-50">
		<!-- needle pointing to the selected direction -->
		<div
			class="absolute inset-0 flex items-start justify-center transition-transform duration-300"
			style="transform: rotate({heading}deg);"
		>
			<div
				class="mt-3 h-0 w-0 border-x-8 border-b-[60px] border-x-transparent border-b-red-600"
			></div>
		</div>
		{#each directions as d (d.key)}
			<button
				onclick={() => (selected = d.key)}
				class="absolute {d.pos} flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 text-sm font-bold {selected ===
				d.key
					? 'bg-slate-800 text-white'
					: 'bg-white text-slate-800'}"
			>
				{d.key}
			</button>
		{/each}
	</div>
</div>
