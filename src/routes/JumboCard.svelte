<script>
	import RulesText from './RulesText.svelte';

	/** @type {{ chapterCardView?: 'intro' | 'conclusion' | null, chapterCards?: { intro: string, conclusion: string, conclusionImage?: string } }} */
	let { chapterCardView = null, chapterCards } = $props();

	// `cube` is the colour of the marker cube that sits on the current value
	const stats = [
		{ emoji: '❤️', name: 'Health', count: 12, start: 12, cube: '#a82c2c', ink: '#fdf0d0' },
		{ emoji: '⚡', name: 'Energy', count: 6, start: 3, cube: '#2a6592', ink: '#fdf0d0' },
		{ emoji: '💰', name: 'Gold', count: 6, start: 3, cube: '#dba93f', ink: '#2a1a0e' },
		{ emoji: '💀', name: 'Corruption', count: 6, start: 0, cube: '#33263d', ink: '#fdf0d0' }
	];

	let values = $state(stats.map((s) => s.start));

	/**
	 * @param {number} statIndex
	 * @param {number} value
	 */
	function setValue(statIndex, value) {
		// clicking the current top box decrements so you can reach 0
		values[statIndex] = values[statIndex] === value ? value - 1 : value;
	}

	const enemyHealthCount = 12;
	let enemyHealth = $state(12);

	/** @param {number} value */
	function setEnemyHealth(value) {
		enemyHealth = enemyHealth === value ? value - 1 : value;
	}

	// The tracker is a utility board, not a story piece, so it's a quiet
	// silver-grey rather than the gold parchment the cards use.
	const silver = [
		'--color-parchment: #d9dce1',
		'--color-parchment-light: #f0f2f5',
		'--color-ink: #23262c',
		'--color-ink-soft: #4a4f58',
		'--paper-shade: 120 126 138',
		'--paper-stain: 150 156 168'
	].join('; ');
</script>

{#snippet track(
	/** @type {number} */ count,
	/** @type {number} */ current,
	/** @type {number | null} */ start,
	/** @type {string} */ cube,
	/** @type {string} */ ink,
	/** @type {(value: number) => void} */ pick
)}
	<div class="flex flex-wrap gap-1" style="--cube: {cube}; --cube-ink: {ink};">
		{#each Array.from({ length: count + 1 }, (_, i) => count - i) as value (value)}
			<button
				onclick={() => pick(value)}
				class="well"
				class:is-cube={value === current}
				class:is-start={value === start}
				aria-pressed={value === current}
			>
				{value}
			</button>
		{/each}
	</div>
{/snippet}

<div
	class="relative shrink-0 overflow-hidden rounded-xl parchment"
	style="width: 381px; height: 595px; --tx: 140px; --ty: 60px; {silver}"
>
	<!-- hand-ruled double frame -->
	<div class="pointer-events-none absolute inset-[6px] rounded-[9px] border border-ink/70"></div>
	<div class="pointer-events-none absolute inset-[9px] rounded-[6px] border border-ink/30"></div>

	{#if chapterCardView}
		<div class="relative flex h-full flex-col items-center justify-center gap-5 px-10 text-center">
			<p class="font-display text-[22px] leading-none tracking-[0.08em]">
				{chapterCardView === 'intro' ? 'Introduction' : 'Conclusion'}
			</p>
			<svg viewBox="0 0 150 6" class="h-[6px] w-[150px] text-ink/70" aria-hidden="true">
				<path
					d="M2 3H62M88 3H148M69 3l6-2.5L81 3l-6 2.5Z"
					fill="none"
					stroke="currentColor"
					stroke-width="0.9"
					stroke-linecap="round"
				/>
			</svg>
			{#if chapterCardView === 'conclusion' && chapterCards?.conclusionImage}
				<img src={chapterCards.conclusionImage} alt="" class="h-[230px] w-[230px] shrink-0" />
			{/if}
			<p class="font-flavor text-[17px] leading-[1.35] text-pretty">
				{chapterCardView === 'intro' ? chapterCards?.intro : chapterCards?.conclusion}
			</p>
		</div>
	{:else}
		<div class="relative flex h-full flex-col px-[31px] pt-[19px] pb-[20px]">
			<section class="flex flex-1 flex-col justify-between">
				{#each stats as stat, statIndex (stat.emoji)}
					<div class="flex flex-col gap-[6px]">
						<p class="label"><RulesText text={stat.emoji} /><span>{stat.name}</span></p>
						{@render track(
							stat.count,
							values[statIndex],
							stat.start,
							stat.cube,
							stat.ink,
							(value) => setValue(statIndex, value)
						)}
					</div>
				{/each}
			</section>

			<!-- the foe's side of the ledger -->
			<div class="my-[13px] flex items-center gap-[8px] text-blood">
				<span class="h-px flex-1 bg-current opacity-60"></span>
				<svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
					<path
						d="M4 3c1 3.5 2.5 5.5 5 6.5-1.3 1-2 2.5-2 4.3 0 1.6.7 2.8 1.8 3.6V20c0 .6.4 1 1 1h4.4c.6 0 1-.4 1-1v-2.6c1.1-.8 1.8-2 1.8-3.6 0-1.8-.7-3.3-2-4.3 2.5-1 4-3 5-6.5-2.5 1.5-4.5 2.5-6.3 2.8C13.2 5.5 12.6 5.4 12 5.4s-1.2.1-1.7.4C8.5 5.5 6.5 4.5 4 3Zm5.8 9.2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"
					/>
				</svg>
				<span class="h-px flex-1 bg-current opacity-60"></span>
			</div>

			<section class="flex flex-col gap-[6px]">
				<p class="label text-blood"><RulesText text="❤️" /><span>Enemy health</span></p>
				{@render track(enemyHealthCount, enemyHealth, null, '#6d1717', '#fdf0d0', setEnemyHealth)}
			</section>
		</div>
	{/if}
</div>

<style>
	.label {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--font-display);
		font-size: 17px;
		line-height: 1;
		letter-spacing: 0.06em;
	}

	/* A recess in the board, sized for the physical marker cube. */
	.well {
		position: relative;
		width: 42px;
		height: 42px;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(42 26 14 / 0.6);
		border-radius: 7px;
		background: rgb(42 26 14 / 0.07);
		box-shadow: inset 0 1px 3px rgb(42 26 14 / 0.3);
		color: rgb(42 26 14 / 0.75);
		font-family: var(--font-body);
		font-weight: 700;
		font-size: 17px;
		line-height: 1;
		cursor: pointer;
	}
	.well:hover {
		background: rgb(42 26 14 / 0.13);
	}
	/* where the cube sits at the start of the game */
	.is-start::after {
		content: '';
		position: absolute;
		inset: 3px;
		border: 1.5px solid var(--cube);
		border-radius: 4px;
		opacity: 0.75;
		pointer-events: none;
	}
	/* the marker cube itself */
	.is-cube {
		border-color: var(--color-ink);
		background: linear-gradient(
			145deg,
			color-mix(in srgb, var(--cube) 82%, white),
			var(--cube) 45%,
			color-mix(in srgb, var(--cube) 78%, black)
		);
		color: var(--cube-ink);
		box-shadow:
			inset 0 2px 0 rgb(255 255 255 / 0.3),
			inset 0 -3px 0 rgb(0 0 0 / 0.25),
			0 2px 3px rgb(42 26 14 / 0.55);
	}
	.is-cube:hover {
		background: linear-gradient(
			145deg,
			color-mix(in srgb, var(--cube) 82%, white),
			var(--cube) 45%,
			color-mix(in srgb, var(--cube) 78%, black)
		);
	}
	.is-cube.is-start::after {
		display: none;
	}
</style>
