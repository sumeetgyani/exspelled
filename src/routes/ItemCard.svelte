<script>
	import RulesText from './RulesText.svelte';

	/** @type {{ item: { name: string, image: string, description: string, type: string, cost: number } }} */
	let { item } = $props();

	// Shift the paper stains per card so each one looks individually aged.
	const offset = $derived.by(() => {
		let h = 0;
		for (const ch of item.name) h = (h * 31 + ch.charCodeAt(0)) % 9973;
		return { x: h % 300, y: (h * 7) % 300 };
	});
</script>

<div
	class="relative card-item overflow-hidden parchment"
	style="--tx: {offset.x}px; --ty: {offset.y}px;"
>
	<!-- hand-ruled double frame -->
	<div class="pointer-events-none absolute inset-[5px] rounded-[9px] border border-ink/70"></div>
	<div class="pointer-events-none absolute inset-[8px] rounded-[6px] border border-ink/30"></div>

	<!-- type sigil -->
	<div
		class="absolute top-[11px] left-[11px] flex h-[25px] w-[25px] items-center justify-center rounded-full border border-ink/80 text-ink"
		title={item.type}
	>
		<svg viewBox="0 0 24 24" class="h-[16px] w-[16px]" fill="currentColor" aria-hidden="true">
			{#if item.type === 'potion'}
				<path
					d="M9 2h6v2h-1v4.2l4.6 8.6A3.5 3.5 0 0 1 15.5 22h-7a3.5 3.5 0 0 1-3.1-5.2L10 8.200V4H9V2Zm-1.3 13-.5 1a1.5 1.5 0 0 0 1.3 2.200h7a1.5 1.5 0 0 0 1.3-2.200l-.5-1h-8.600Z"
				/>
			{:else if item.type === 'pet'}
				<ellipse cx="6" cy="10.5" rx="2" ry="2.7" />
				<ellipse cx="10" cy="6" rx="2" ry="2.8" />
				<ellipse cx="14.5" cy="6" rx="2" ry="2.8" />
				<ellipse cx="18.3" cy="10.5" rx="2" ry="2.7" />
				<path
					d="M12.2 11c2.6 0 5.3 3.8 5.3 6.2 0 1.7-1.3 2.6-2.8 2.6-1 0-1.7-.5-2.5-.5s-1.5.5-2.5.5c-1.5 0-2.8-.9-2.8-2.6 0-2.4 2.7-6.2 5.3-6.200Z"
				/>
			{:else}
				<path
					d="M12 2c2.5 1.6 5 2 7.5 1.8.3 7.7-2 13.7-7.5 18.200C6.5 17.5 4.2 11.5 4.5 3.8 7 4 9.5 3.6 12 2Zm0 2.400c-1.8 1-3.6 1.4-5.5 1.5 0 5.5 1.7 10 5.5 13.400V4.400Z"
				/>
			{/if}
		</svg>
	</div>

	<!-- cost coin -->
	<div
		class="absolute top-[10px] right-[10px] flex h-[27px] w-[27px] items-center justify-center rounded-full border border-ink font-body text-[16px] leading-none font-bold text-ink"
		style="background: radial-gradient(circle at 35% 30%, #fbe9a8, #e0aa3a 55%, #a86f17); box-shadow: inset 0 0 0 2px rgb(42 26 14 / 0.22), inset 0 0 0 3px rgb(255 240 190 / 0.5), 0 1px 1.5px rgb(42 26 14 / 0.6);"
		title="Cost"
	>
		<span class="-mt-px">{item.cost}</span>
	</div>

	<div class="relative flex h-full flex-col items-center px-[15px] pt-[13px] pb-[15px]">
		<h3
			class="flex min-h-[36px] items-center px-[26px] text-center font-display text-[18px] leading-[0.98] text-balance"
		>
			{item.name}
		</h3>
		<p class="mt-[3px] font-flavor text-[11px] leading-none text-ink-soft italic">
			<span aria-hidden="true">~</span>
			{item.type}
			<span aria-hidden="true">~</span>
		</p>

		<img class="min-h-0 w-full flex-1 object-contain" src={item.image} alt="" />

		<svg
			viewBox="0 0 150 6"
			class="mb-[5px] h-[6px] w-[150px] shrink-0 text-ink/70"
			aria-hidden="true"
		>
			<path
				d="M2 3H62M88 3H148M69 3l6-2.500L81 3l-6 2.500Z"
				fill="none"
				stroke="currentColor"
				stroke-width="0.9"
				stroke-linecap="round"
			/>
		</svg>

		<p
			class="flex min-h-[45px] items-center text-center font-body text-[12.5px] leading-[1.2] font-medium text-pretty"
		>
			<span>
				<RulesText text={item.description} />
			</span>
		</p>
	</div>
</div>
