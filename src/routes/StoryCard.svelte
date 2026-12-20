<script>
	import { storyIcons } from '$lib/storyIcons.js';
	import RulesText from './RulesText.svelte';
	import ProgressBadge from './ProgressBadge.svelte';

	/**
	 * A one-sided story card in its chapter's look. Day and night cards differ
	 * only in styling: night marks what used to be the delayed side of a card.
	 * @type {{
	 *   card: { name: string, type: string, side: string, text: string, progress: number },
	 *   theme: import('$lib/storyThemes.js').StoryTheme
	 * }}
	 */
	let { card, theme } = $props();

	let night = $derived(card.side === 'night');
	let colours = $derived(night ? theme.later : theme.now);
	let textStyle = $derived(
		`color: ${colours.ink}; --glyph-ink: ${colours.ink}; --glyph-hollow: ${colours.hollow};` +
			(colours.energy ? ` --glyph-energy: ${colours.energy};` : '')
	);
</script>

<div
	class="story relative overflow-hidden {theme.vertical
		? 'vertical card-vertical'
		: 'card-horizontal'}"
	style="--edge: {theme.edge};"
>
	<img
		class="absolute inset-0 h-full w-full"
		src={night ? theme.front.night : theme.front.day}
		alt=""
	/>

	<!-- name board -->
	<div
		class="name absolute top-[9px] flex h-[34px] w-[149px] flex-col items-center justify-center"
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
		class="symbol absolute flex h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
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

	<p class="card-text" style={textStyle}>
		<span><RulesText text={card.text.trim()} /></span>
	</p>

	<ProgressBadge
		class="progress -translate-x-1/2 -translate-y-1/2"
		value={card.progress}
		bg={theme.iconBg}
		ink={theme.iconInk}
	/>
</div>

<style>
	.story {
		box-shadow:
			0 1px 2px color-mix(in srgb, var(--edge) 50%, transparent),
			0 6px 14px -6px color-mix(in srgb, var(--edge) 55%, transparent);
	}
	/* landscape layout (chapters still on the wide cards) */
	.name {
		left: 116px;
	}
	.symbol {
		top: 82px;
		left: 190.5px;
	}
	.story :global(.progress) {
		top: 241px;
		left: 190.5px;
	}
	.card-text {
		position: absolute;
		top: 124px;
		left: 50px;
		width: 281px;
		height: 100px;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-family: var(--font-body);
		font-weight: 500;
		font-size: 16px;
		line-height: 1.25;
		text-wrap: pretty;
	}
	/* portrait layout */
	.vertical .name {
		left: 61.5px;
	}
	.vertical .symbol {
		top: 95px;
		left: 136px;
	}
	.vertical :global(.progress) {
		top: 347px;
		left: 136px;
	}
	.vertical .card-text {
		top: 140px;
		left: 30px;
		width: 212px;
		height: 180px;
	}
</style>
