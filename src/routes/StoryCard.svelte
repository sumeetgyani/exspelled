<script>
	import { storyIcons } from '$lib/storyIcons.js';
	import RulesText from './RulesText.svelte';

	/**
	 * A story card in its chapter's look. The left half is what happens now;
	 * the right half is what happens if the card was delayed and has come
	 * round again.
	 * @type {{
	 *   card: { name: string, type: string, side1: string, side2?: string },
	 *   theme: import('$lib/storyThemes.js').StoryTheme
	 * }}
	 */
	let { card, theme } = $props();

	/** @param {import('$lib/storyThemes.js').SideColours} side */
	const sideStyle = (side) =>
		`color: ${side.ink}; --label: ${side.label}; --glyph-ink: ${side.ink}; --glyph-hollow: ${side.hollow};` +
		(side.energy ? ` --glyph-energy: ${side.energy};` : '');
</script>

<div class="story relative card-horizontal overflow-hidden" style="--edge: {theme.edge};">
	<img class="absolute inset-0 h-full w-full" src={theme.front} alt="" />

	<!-- name board -->
	<div
		class="absolute top-[9px] left-[116px] flex h-[34px] w-[149px] flex-col items-center justify-center"
		style="color: {theme.nameInk};"
	>
		<h3
			class="font-display leading-[0.95] whitespace-nowrap {card.name.length > 20
				? 'text-[11.5px]'
				: card.name.length > 15
					? 'text-[14px]'
					: 'text-[17px]'}"
		>
			{card.name}
		</h3>
		{#if card.type !== card.name}
			<p class="font-flavor text-[10px] leading-[1.1] italic" style="color: {theme.typeInk};">
				{card.type}
			</p>
		{/if}
	</div>

	<!-- event symbol -->
	<div
		class="absolute top-[148px] left-[190.5px] flex h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
		style="color: {theme.iconInk};"
		title={card.type}
	>
		<svg
			viewBox="0 0 24 24"
			class="h-full w-full"
			style="--icon-bg: {theme.iconBg};"
			aria-hidden="true"
		>
			{@html storyIcons[card.type] ?? storyIcons.mystery}
		</svg>
	</div>

	<!-- now -->
	<div class="side left-[23px]" style={sideStyle(theme.now)}>
		<p class="side-label">Now</p>
		<p class="side-text"><span><RulesText text={card.side1.trim()} /></span></p>
	</div>

	<!-- if delayed -->
	<div class="side left-[232px]" style={sideStyle(theme.later)}>
		{#if card.side2}
			<p class="side-label">If delayed</p>
			<p class="side-text"><span><RulesText text={card.side2.trim()} /></span></p>
		{:else}
			<p class="side-label opacity-60">No way round</p>
			<p class="side-text font-flavor text-[13px] italic opacity-60">
				<span>This card cannot be delayed. You must face it now.</span>
			</p>
		{/if}
	</div>
</div>

<style>
	.story {
		box-shadow:
			0 1px 2px color-mix(in srgb, var(--edge) 50%, transparent),
			0 6px 14px -6px color-mix(in srgb, var(--edge) 55%, transparent);
	}
	.side {
		position: absolute;
		top: 50px;
		width: 126px;
		height: 186px;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.side-label {
		color: var(--label);
		font-family: var(--font-display);
		font-size: 13px;
		line-height: 1;
		letter-spacing: 0.14em;
	}
	.side-text {
		flex: 1;
		min-height: 0;
		display: flex;
		align-items: center;
		text-align: center;
		font-family: var(--font-body);
		font-weight: 500;
		font-size: 13.5px;
		line-height: 1.2;
		text-wrap: pretty;
	}
</style>
