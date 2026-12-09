<script>
	/**
	 * Rules text is authored with emoji; on cards they become inked symbols
	 * that scale with the surrounding font size.
	 * @type {{ text: string }}
	 */
	let { text } = $props();

	const parts = $derived(
		String(text)
			.split(/(⚡|❤️|💥|💰|💀)/u)
			.filter(Boolean)
	);
</script>

{#each parts as part}
	{#if part === '⚡'}
		<svg class="glyph g-energy" viewBox="0 0 16 16" role="img" aria-label="energy"
			><path d="M9.8 1 3.5 9h3.7L5.8 15 12.5 6.8H8.6Z" /></svg
		>
	{:else if part === '❤️'}
		<svg class="glyph g-health" viewBox="0 0 16 16" role="img" aria-label="health"
			><path
				d="M8 14.2C3.5 11 1.5 8.3 1.5 5.8 1.5 3.7 3 2.3 4.8 2.3c1.3 0 2.5.7 3.2 2 .7-1.3 1.9-2 3.2-2 1.8 0 3.3 1.4 3.3 3.5 0 2.5-2 5.2-6.5 8.400Z"
			/></svg
		>
	{:else if part === '💥'}
		<svg class="glyph g-ink" viewBox="0 0 16 16" role="img" aria-label="damage"
			><path
				d="M8 .8 9.7 4.9l3.8-2.1-1.3 4.1 3.5 1.3-3.5 1.6 1.6 3.7-3.9-1.300L8 15.5l-1.7-3.8-4 1.6 1.8-3.800L.5 8l3.6-1.3-1.5-4L6.5 4.800Z"
			/></svg
		>
	{:else if part === '💰'}
		<svg class="glyph g-gold" viewBox="0 0 16 16" role="img" aria-label="gold"
			><circle cx="8" cy="8" r="6.3" /><path
				d="M8 4.300v7.400M10 6.200C9.4 5.3 6.3 5.2 6.3 6.800c0 1.7 3.5.8 3.5 2.5 0 1.5-3 1.5-3.8.5"
				fill="none"
				stroke-width="1.1"
				stroke-linecap="round"
			/></svg
		>
	{:else if part === '💀'}
		<svg class="glyph g-ink" viewBox="0 0 16 16" role="img" aria-label="corruption"
			><path
				d="M8 1.200c-3.7 0-6 2.4-6 5.4 0 1.9.9 3.2 2.2 4v2.600c0 .9.6 1.5 1.5 1.500h4.600c.9 0 1.5-.6 1.5-1.500v-2.600c1.3-.8 2.2-2.1 2.2-4 0-3-2.3-5.4-6-5.400Z"
			/><path
				class="hollow"
				d="M5.6 5.600a1.6 1.6 0 1 0 .01 0ZM10.4 5.600a1.6 1.6 0 1 0 .01 0ZM8 9.200l-1 1.800h2Z"
			/></svg
		>
	{:else}
		{part}
	{/if}
{/each}

<style>
	/*
	 * Symbols default to ink-on-parchment. A card with a dark surface can
	 * re-tint them by setting --glyph-ink / --glyph-hollow / --glyph-energy.
	 */
	.glyph {
		display: inline-block;
		width: 1.05em;
		height: 1.05em;
		vertical-align: -0.16em;
		fill: currentColor;
		stroke: var(--glyph-ink, var(--color-ink));
		stroke-width: 0.9;
		stroke-linejoin: round;
		paint-order: stroke;
	}
	.g-energy {
		color: var(--glyph-energy, var(--color-arcane));
	}
	.g-health {
		color: var(--color-blood);
	}
	.g-gold {
		color: var(--color-gilt);
	}
	.g-ink {
		color: var(--glyph-ink, var(--color-ink));
	}
	.hollow {
		fill: var(--glyph-hollow, var(--color-parchment-light));
		stroke: none;
	}
</style>
