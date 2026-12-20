<script>
	let { card } = $props();

	// 4.29 pixels per mm
	let night = $derived(card.side === 'night');
</script>

<div
	class="relative flex card-horizontal flex-col items-center gap-3 border p-6 pt-4 text-center text-sm {night
		? 'border-slate-700 bg-slate-800 text-slate-100'
		: 'bg-white'}"
>
	<p
		class="text-xs font-semibold tracking-wider uppercase {night
			? 'text-amber-300'
			: 'text-emerald-600'}"
	>
		{card.name}
	</p>
	<div
		class="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 [&>svg]:h-8 [&>svg]:w-8"
	>
		{@html card.icon ?? '?'}
	</div>
	<p class="flex flex-1 items-center">{card.text}</p>
	<p
		class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-bold {night
			? 'border-slate-400'
			: 'border-slate-500'}"
		title="Progress: skip {card.progress} cards"
	>
		{card.progress}
	</p>
</div>
