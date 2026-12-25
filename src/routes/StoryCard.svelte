<script>
	import { storyIcons } from '$lib/storyIcons.js';
	import RulesText from './RulesText.svelte';
	import ProgressBadge from './ProgressBadge.svelte';

	/**
	 * A one-sided story card in its chapter's look. Day and night cards differ
	 * only in styling: night marks what used to be the delayed side of a card.
	 * @type {{
	 *   card: { name: string, type: string, side: string, text: string, progress: number, image?: string, options?: string[], pushed?: string },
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

	// the "Night" section of a card is a dark panel in the chapter's night colours
	let nightStyle = $derived(
		`--night: ${theme.stackBack}; border-color: ${theme.edge}; color: ${theme.later.ink};` +
			` --glyph-ink: ${theme.later.ink}; --glyph-hollow: ${theme.later.hollow};` +
			(theme.later.energy ? ` --glyph-energy: ${theme.later.energy};` : '')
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

	{#if card.image && theme.vertical}
		<!-- art box, in place of the event symbol (portrait cards only) -->
		<img
			class="art absolute"
			src={card.image}
			alt=""
			style="border-color: {colours.ink}; background: {theme.iconBg};"
		/>
	{:else}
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
	{/if}

	<div class="card-text" class:with-art={card.image && theme.vertical} style={textStyle}>
		<div>
			<p><RulesText text={card.text.trim()} /></p>
			{#if card.options}
				<ul class="options">
					{#each card.options as option (option)}
						<li><span><RulesText text={option} /></span></li>
					{/each}
				</ul>
			{/if}
			{#if card.pushed}
				<!-- "Night": replaces the text above when the card was flipped by pushing your luck -->
				<div class="night" style={nightStyle}>
					<p class="night-label" style="color: {theme.later.label};">
						<span></span>Night<span></span>
					</p>
					<p><RulesText text={card.pushed} /></p>
				</div>
			{/if}
		</div>
	</div>

	<ProgressBadge value={card.progress} bg={theme.iconBg} ink={theme.iconInk} />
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
	/* choices, as a left-aligned list centred under the text */
	.options {
		display: inline-flex;
		flex-direction: column;
		gap: 7px;
		margin-top: 12px;
		text-align: left;
	}
	.options li {
		display: flex;
		align-items: baseline;
		gap: 8px;
	}
	.options li::before {
		content: '';
		width: 6px;
		height: 6px;
		flex-shrink: 0;
		transform: translateY(-2px) rotate(45deg);
		background: currentColor;
	}
	/* the text block fills the column so every Night panel is the same width */
	.card-text > div {
		width: 100%;
	}
	.night {
		margin-top: 12px;
		border-width: 1px;
		border-radius: 7px;
		padding: 8px 9px 9px;
		background: radial-gradient(
			circle at 50% 35%,
			color-mix(in srgb, var(--night) 78%, white),
			var(--night) 85%
		);
		box-shadow:
			inset 0 0 0 1px rgb(255 255 255 / 0.08),
			0 1px 3px rgb(0 0 0 / 0.35);
	}
	.night-label {
		display: flex;
		align-items: center;
		gap: 6px;
		margin-bottom: 6px;
		font-family: var(--font-display);
		font-size: 12px;
		line-height: 1;
		letter-spacing: 0.1em;
		white-space: nowrap;
	}
	.night-label span {
		height: 1px;
		flex: 1;
		background: currentColor;
		opacity: 0.6;
	}
	/* portrait layout */
	.vertical .name {
		left: 61.5px;
	}
	.vertical .symbol {
		top: 95px;
		left: 136px;
	}
	.vertical .card-text {
		top: 140px;
		left: 30px;
		width: 212px;
		height: 180px;
	}
	.art {
		top: 53px;
		left: 30px;
		width: 212px;
		height: 120px;
		border-width: 1.5px;
		border-radius: 6px;
		box-shadow: 0 1px 3px rgb(0 0 0 / 0.35);
	}
	.vertical .card-text.with-art {
		top: 180px;
		height: 154px;
	}
</style>
