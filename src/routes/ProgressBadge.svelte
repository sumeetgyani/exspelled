<script>
	/**
	 * A card's progress number: once the card is dealt with, that many cards
	 * are flipped off the top of the deck unplayed.
	 * @type {{ value: number, bg: string, ink: string, class?: string }}
	 */
	let { value, bg, ink, class: className = '' } = $props();
</script>

<div
	class="badge {className}"
	style="--bg: {bg}; --ink: {ink};"
	title="Progress: skip {value} card{value === 1 ? '' : 's'}"
>
	<span class="font-display text-[17px] leading-none">{value}</span>
	<svg viewBox="0 0 12 8" class="h-[6px] w-[9px]" aria-hidden="true">
		<path d="M1 1l3 3-3 3M6 1l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.6" />
	</svg>
</div>

<style>
	.badge {
		position: absolute;
		width: 32px;
		height: 32px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1px;
		padding-top: 2px;
		border-radius: 999px;
		color: var(--ink);
		background: var(--bg);
		border: 1.5px solid var(--ink);
		box-shadow:
			inset 0 0 0 2px color-mix(in srgb, var(--bg) 70%, transparent),
			inset 0 0 0 2.6px color-mix(in srgb, var(--ink) 45%, transparent),
			0 1px 2px rgb(0 0 0 / 0.35);
	}
</style>
