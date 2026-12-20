<script>
	/**
	 * A card's progress number: once the card is dealt with, that many cards
	 * are flipped off the top of the deck unplayed. It sits in the same corner
	 * of every card, so place it inside a `relative` card.
	 * @type {{ value: number, bg: string, ink: string }}
	 */
	let { value, bg, ink } = $props();
</script>

<div class="badge" style="--bg: {bg}; --ink: {ink};" title="Progress: {value}">
	<span class="font-display text-[18px] leading-none">{value}</span>
</div>

<style>
	.badge {
		position: absolute;
		right: 14px;
		bottom: 14px;
		width: 30px;
		height: 30px;
		display: flex;
		align-items: center;
		justify-content: center;
		padding-top: 1px;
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
