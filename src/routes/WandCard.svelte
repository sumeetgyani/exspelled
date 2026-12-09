<script>
	import RulesText from './RulesText.svelte';
	import unknown from '$lib/assets/wands/unknown.svg';
	import { themeVars } from '$lib/cardTheme.js';

	/** @type {{ wand: import('../data/wands.js').Wand }} */
	let { wand } = $props();

	// Shift the paper stains per card so each one looks individually aged.
	const offset = $derived.by(() => {
		let h = 0;
		for (const ch of wand.name) h = (h * 31 + ch.charCodeAt(0)) % 9973;
		return { x: h % 300, y: (h * 7) % 300 };
	});
</script>

<div
	class="relative card-item overflow-hidden parchment"
	style="--tx: {offset.x}px; --ty: {offset.y}px; {themeVars(wand.theme)}"
>
	<!-- hand-ruled double frame -->
	<div class="pointer-events-none absolute inset-[5px] rounded-[9px] border border-ink/70"></div>
	<div class="pointer-events-none absolute inset-[8px] rounded-[6px] border border-ink/30"></div>

	<div class="relative flex h-full flex-col items-center px-[13px] pt-[14px] pb-[13px]">
		<h3 class="font-display text-[19px] leading-none">{wand.name}</h3>

		<div class="art mt-[9px] shrink-0">
			<img class="h-full w-full object-cover" src={wand.image ?? unknown} alt="" />
		</div>

		<div class="flex w-full flex-1 flex-col items-center justify-evenly pt-[4px]">
			<p class="rules">
				<!-- the glyph renderer leaves a space after the symbol; pull the colon back against it -->
				<span class="font-bold"
					><RulesText text={`Spend ${wand.cast.cost} ⚡`} /><span class="-ml-[0.22em]">:</span
					></span
				>
				<RulesText text={wand.cast.text} />
			</p>
			{#if wand.passive}
				<svg viewBox="0 0 150 6" class="h-[6px] w-[150px] shrink-0 text-ink/70" aria-hidden="true">
					<path
						d="M2 3H62M88 3H148M69 3l6-2.500L81 3l-6 2.500Z"
						fill="none"
						stroke="currentColor"
						stroke-width="0.9"
						stroke-linecap="round"
					/>
				</svg>
				<p class="rules"><RulesText text={wand.passive} /></p>
			{/if}
		</div>
	</div>
</div>

<style>
	.art {
		width: 150px;
		height: 93px;
		overflow: hidden;
		border: 1.5px solid var(--color-ink);
		border-radius: 6px;
		background: radial-gradient(ellipse at 50% 35%, #fbf3d6, var(--art-wash, #ecd08a) 85%);
		box-shadow:
			inset 0 0 0 3px rgb(246 227 173 / 0.9),
			inset 0 0 0 4px rgb(42 26 14 / 0.45),
			inset 0 0 14px color-mix(in srgb, var(--art-edge, #6e3e08) 45%, transparent),
			0 1px 0 rgb(255 240 190 / 0.5);
	}
	.rules {
		text-align: center;
		font-family: var(--font-body);
		font-size: 14.5px;
		font-weight: 500;
		line-height: 1.2;
		text-wrap: pretty;
	}
</style>
