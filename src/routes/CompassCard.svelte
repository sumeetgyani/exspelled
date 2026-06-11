<script>
	const directions = [
		{ key: 'N', pos: 'top-1 left-1/2 -translate-x-1/2' },
		{ key: 'E', pos: 'right-1 top-1/2 -translate-y-1/2' },
		{ key: 'S', pos: 'bottom-1 left-1/2 -translate-x-1/2' },
		{ key: 'W', pos: 'left-1 top-1/2 -translate-y-1/2' }
	];

	let selected = $state('N');
</script>

<div
	class="card-vertical relative border border-slate-800 bg-cover bg-center"
	style="background-image: url('https://render.fineartamerica.com/images/rendered/default/print/6.5/8/break/images/artworkimages/medium/1/compass-rose-judy-merrell.jpg');"
>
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
