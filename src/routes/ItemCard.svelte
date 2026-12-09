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

		<img class="min-h-0 w-full flex-1 object-contain" src={item.image} alt="" />

		<!-- type line (potion, pet, gear), between the art and the rules -->
		<div class="mb-[5px] flex w-full shrink-0 items-center gap-[6px]">
			<span class="h-px flex-1 bg-ink/50"></span>
			<span class="font-display text-[12.5px] leading-none tracking-[0.04em] capitalize">
				{item.type}
			</span>
			<span class="h-px flex-1 bg-ink/50"></span>
		</div>

		<p
			class="flex min-h-[45px] items-center text-center font-body text-[12.5px] leading-[1.2] font-medium text-pretty"
		>
			<span>
				<RulesText text={item.description} />
			</span>
		</p>
	</div>
</div>
