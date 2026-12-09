<script>
	import RulesText from './RulesText.svelte';
	import unknown from '$lib/assets/characters/unknown.svg';

	/** @type {{ character: import('../data/characters.js').Character }} */
	let { character } = $props();

	const stats = $derived([
		{ emoji: '❤️', name: 'Health', value: character.health },
		{ emoji: '⚡', name: 'Energy', value: character.energy },
		{ emoji: '💰', name: 'Gold', value: character.gold },
		{ emoji: '💀', name: 'Corruption', value: character.corruption }
	]);

	// A character's theme swaps the paper and ink colours for the whole card.
	const themeVars = $derived.by(() => {
		const t = character.theme;
		if (!t) return '';
		return [
			`--color-parchment: ${t.paper}`,
			`--color-parchment-light: ${t.paperLight}`,
			`--color-ink: ${t.ink}`,
			`--color-ink-soft: ${t.inkSoft}`,
			`--glyph-energy: ${t.accent}`,
			'--paper-shade: 16 44 84',
			'--paper-stain: 24 60 110',
			`--portrait-wash: ${t.paperLight}`,
			`--portrait-edge: ${t.accent}`
		].join('; ');
	});

	// Shift the paper stains per card so each one looks individually aged.
	const offset = $derived.by(() => {
		let h = 0;
		for (const ch of character.name) h = (h * 31 + ch.charCodeAt(0)) % 9973;
		return { x: h % 300, y: (h * 7) % 300 };
	});
</script>

<div
	class="relative card-vertical overflow-hidden parchment"
	style="--tx: {offset.x}px; --ty: {offset.y}px; {themeVars}"
>
	<!-- hand-ruled double frame -->
	<div class="pointer-events-none absolute inset-[6px] rounded-[9px] border border-ink/70"></div>
	<div class="pointer-events-none absolute inset-[9px] rounded-[6px] border border-ink/30"></div>

	<div class="relative flex h-full flex-col items-center px-[22px] pt-[17px] pb-[17px]">
		<h3 class="font-display text-[26px] leading-none">{character.name}</h3>

		<!-- portrait window -->
		<div class="portrait mt-[9px] shrink-0">
			<img class="h-full w-full object-cover" src={character.image ?? unknown} alt="" />
		</div>

		<svg
			viewBox="0 0 200 8"
			class="mt-[9px] h-[8px] w-[200px] shrink-0 text-ink/70"
			aria-hidden="true"
		>
			<path
				d="M2 4H84M116 4H198M92 4l8-3 8 3-8 3Z"
				fill="none"
				stroke="currentColor"
				stroke-width="0.9"
				stroke-linecap="round"
			/>
		</svg>

		<p
			class="flex min-h-0 flex-1 items-center text-center font-body text-[14px] leading-[1.2] font-medium text-pretty"
		>
			<span><RulesText text={character.ability} /></span>
		</p>

		<!-- starting values -->
		<div class="flex w-full shrink-0 items-center gap-[6px] text-ink-soft">
			<span class="h-px flex-1 bg-ink/40"></span>
			<span class="font-display text-[11px] leading-none tracking-[0.08em]">Begin with</span>
			<span class="h-px flex-1 bg-ink/40"></span>
		</div>
		<div class="mt-[6px] grid w-full shrink-0 grid-cols-4">
			{#each stats as stat (stat.name)}
				<div class="stat" title={stat.name}>
					<p class="flex items-center gap-[3px] font-body text-[21px] leading-none font-bold">
						<span class="text-[17px]"><RulesText text={stat.emoji} /></span>{stat.value}
					</p>
					<p class="mt-[3px] font-display text-[9px] leading-none text-ink-soft">{stat.name}</p>
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	.portrait {
		width: 222px;
		height: 178px;
		overflow: hidden;
		border: 1.5px solid var(--color-ink);
		border-radius: 46px 46px 6px 6px;
		background: radial-gradient(ellipse at 50% 35%, #fbf3d6, var(--portrait-wash, #ecd08a) 85%);
		box-shadow:
			inset 0 0 0 3px rgb(246 227 173 / 0.9),
			inset 0 0 0 4px rgb(42 26 14 / 0.45),
			inset 0 0 14px color-mix(in srgb, var(--portrait-edge, #6e3e08) 45%, transparent),
			0 1px 0 rgb(255 240 190 / 0.5);
	}
	.stat {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.stat + .stat {
		border-left: 1px solid rgb(42 26 14 / 0.25);
	}
</style>
