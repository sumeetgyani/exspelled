<script>
	import RulesText from './RulesText.svelte';
	import ProgressBadge from './ProgressBadge.svelte';

	/**
	 * A chapter's introduction or conclusion as a card. At setup the
	 * introduction starts face up on the revealed pile and the conclusion goes
	 * on the bottom of the deck, so drawing it means you've reached the end.
	 * @type {{ title: string, text: string, image?: string, vertical: boolean, progress?: number }}
	 */
	let { title, text, image, vertical, progress } = $props();
</script>

<div
	class="relative h-full w-full overflow-hidden rounded-xl parchment {vertical
		? 'card-vertical'
		: 'card-horizontal'}"
>
	<div class="pointer-events-none absolute inset-[6px] rounded-[9px] border border-ink/70"></div>
	<div class="pointer-events-none absolute inset-[9px] rounded-[6px] border border-ink/30"></div>

	<div
		class="relative flex h-full flex-col items-center justify-center gap-3 px-[24px] py-[20px] text-center text-ink"
	>
		<p class="font-display text-[20px] leading-none tracking-[0.08em]">{title}</p>
		<svg viewBox="0 0 150 6" class="h-[6px] w-[120px] shrink-0 text-ink/70" aria-hidden="true">
			<path d="M0 3H66M84 3H150" stroke="currentColor" stroke-width="0.8" />
			<path d="M75 0l3 3-3 3-3-3Z" fill="currentColor" />
		</svg>
		{#if image}
			<img
				src={image}
				alt=""
				class="shrink-0 {vertical ? 'h-[110px] w-[110px]' : 'h-[70px] w-[70px]'}"
			/>
		{/if}
		<p class="font-flavor text-[14px] leading-[1.3] text-pretty">
			<RulesText {text} />
		</p>
	</div>

	{#if progress !== undefined}
		<ProgressBadge value={progress} bg="var(--color-parchment-light)" ink="var(--color-ink)" />
	{/if}
</div>
