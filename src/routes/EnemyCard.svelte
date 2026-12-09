<script>
	import RulesText from './RulesText.svelte';

	/**
	 * @type {{ enemy: import('$lib/enemies.svelte.js').Enemy & { location?: string }, onreturn?: () => void }}
	 */
	let { enemy, onreturn } = $props();

	// Shift the paper grain per card so each one looks individually aged.
	const offset = $derived.by(() => {
		let h = 0;
		for (const ch of enemy.name) h = (h * 31 + ch.charCodeAt(0)) % 9973;
		return { x: h % 300, y: (h * 7) % 300 };
	});
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="relative card-vertical overflow-hidden parchment"
	style="--color-parchment: #cfa468; --color-parchment-light: #e8cf9c; --tx: {offset.x}px; --ty: {offset.y}px;"
	oncontextmenu={(e) => {
		e.preventDefault();
		onreturn?.();
	}}
>
	<!-- hand-ruled double frame, in blood -->
	<div class="pointer-events-none absolute inset-[6px] rounded-[9px] border border-blood/80"></div>
	<div class="pointer-events-none absolute inset-[9px] rounded-[6px] border border-blood/35"></div>

	<!-- enemy sigil -->
	<div
		class="absolute top-[13px] left-[13px] flex h-[29px] w-[29px] items-center justify-center rounded-full border border-ink/80 text-ink"
		title="Enemy"
	>
		<svg viewBox="0 0 24 24" class="h-[19px] w-[19px]" fill="currentColor" aria-hidden="true">
			<path
				d="M4 3c1 3.5 2.5 5.5 5 6.5-1.3 1-2 2.5-2 4.3 0 1.600.7 2.8 1.8 3.600V20c0 .6.4 1 1 1h4.400c.6 0 1-.4 1-1v-2.600c1.1-.8 1.8-2 1.8-3.6 0-1.8-.7-3.3-2-4.3 2.5-1 4-3 5-6.5-2.5 1.5-4.5 2.5-6.3 2.800C13.2 5.5 12.6 5.4 12 5.400s-1.200.1-1.700.4C8.5 5.5 6.5 4.5 4 3Zm5.8 9.200a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"
			/>
		</svg>
	</div>

	<!-- compass bearing, for enemies tied to a location -->
	{#if enemy.location}
		<div
			class="absolute top-[11px] right-[11px] flex h-[33px] w-[33px] items-center justify-center text-ink"
			title={enemy.location}
		>
			<svg viewBox="0 0 34 34" class="absolute inset-0 h-full w-full" aria-hidden="true">
				<path
					d="M17 0 20.5 13.5 34 17 20.5 20.5 17 34 13.5 20.5 0 17 13.5 13.500Z"
					fill="var(--color-leather)"
				/>
				<circle
					cx="17"
					cy="17"
					r="10.5"
					fill="var(--color-parchment-light)"
					stroke="currentColor"
					stroke-width="1.2"
				/>
				<circle cx="17" cy="17" r="8.3" fill="none" stroke="currentColor" stroke-width="0.5" />
			</svg>
			<span class="relative font-body text-[14px] leading-none font-bold uppercase"
				>{enemy.location[0]}</span
			>
		</div>
	{/if}

	<div class="relative flex h-full flex-col items-center px-[19px] pt-[15px] pb-[17px]">
		<h3
			class="flex min-h-[27px] items-center px-[34px] text-center font-display text-[23px] leading-[0.98] text-balance"
		>
			{enemy.name}
		</h3>

		<img class="mt-[2px] h-[148px] w-full shrink-0 object-contain" src={enemy.image} alt="" />

		<!-- health and attack -->
		<div class="mt-[3px] flex w-full shrink-0 items-stretch justify-center gap-[10px]">
			<div class="stat">
				<svg viewBox="0 0 16 16" class="stat-icon text-blood" role="img" aria-label="Health"
					><path
						d="M8 14.200C3.5 11 1.5 8.3 1.5 5.8 1.5 3.7 3 2.3 4.8 2.300c1.3 0 2.500.7 3.2 2 .7-1.3 1.9-2 3.2-2 1.8 0 3.3 1.4 3.3 3.5 0 2.5-2 5.2-6.5 8.400Z"
					/></svg
				>
				<span class="stat-value">{enemy.health}</span>
			</div>
			<div class="stat">
				<svg viewBox="0 0 16 16" class="stat-icon text-ink" role="img" aria-label="Attack"
					><path
						d="M8 .8 9.7 4.900l3.8-2.1-1.3 4.1 3.5 1.3-3.5 1.6 1.6 3.7-3.9-1.300L8 15.500l-1.7-3.8-4 1.6 1.8-3.800L.5 8l3.6-1.3-1.5-4L6.5 4.800Z"
					/></svg
				>
				<span class="stat-value">
					{#if enemy.attack === '*'}
						<!-- variable attack: the font's asterisk sits too high and small to read as a value -->
						<span class="relative top-[7px] text-[30px] leading-[0]">*</span>
					{:else}
						<RulesText text={enemy.attack} />
					{/if}
				</span>
			</div>
		</div>

		<p
			class="flex min-h-0 flex-1 items-center text-center font-body text-[15px] leading-[1.2] font-medium text-pretty"
		>
			<span><RulesText text={enemy.ability} /></span>
		</p>

		<!-- reward for defeating it -->
		<div class="w-full shrink-0">
			<div class="flex items-center gap-[6px] text-blood">
				<span class="h-px flex-1 bg-current opacity-60"></span>
				<span class="font-display text-[12px] leading-none tracking-[0.12em]">Reward</span>
				<span class="h-px flex-1 bg-current opacity-60"></span>
			</div>
			<p
				class="mt-[4px] flex min-h-[31px] items-center justify-center text-center font-body text-[15px] leading-[1.15] font-bold text-pretty"
			>
				<span><RulesText text={enemy.reward} /></span>
			</p>
		</div>
	</div>
</div>

<style>
	.stat {
		display: flex;
		align-items: center;
		gap: 5px;
		min-width: 62px;
		justify-content: center;
		padding: 3px 11px 3px 8px;
		border: 1px solid var(--color-ink);
		border-radius: 999px;
		background: rgb(255 240 200 / 0.45);
		box-shadow: inset 0 0 0 2px rgb(42 26 14 / 0.1);
	}
	.stat-icon {
		width: 19px;
		height: 19px;
		flex-shrink: 0;
		fill: currentColor;
		stroke: var(--color-ink);
		stroke-width: 0.9;
		stroke-linejoin: round;
		paint-order: stroke;
	}
	.stat-value {
		font-family: var(--font-body);
		font-weight: 700;
		font-size: 21px;
		line-height: 1;
		white-space: nowrap;
	}
</style>
