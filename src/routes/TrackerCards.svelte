<script>
	import RulesText from './RulesText.svelte';

	import characters from '../data/characters.js';
	import { player } from '$lib/player.svelte.js';

	// `cube` is the colour of the marker cube that sits on the current value
	/** @type {{ key: import('$lib/player.svelte.js').Stat, emoji: string, name: string, count: number, cube: string, ink: string }[]} */
	const stats = [
		{ key: 'health', emoji: '❤️', name: 'Health', count: 12, cube: '#a82c2c', ink: '#fdf0d0' },
		{ key: 'energy', emoji: '⚡', name: 'Energy', count: 6, cube: '#2a6592', ink: '#fdf0d0' },
		{ key: 'gold', emoji: '💰', name: 'Gold', count: 6, cube: '#dba93f', ink: '#2a1a0e' },
		{
			key: 'corruption',
			emoji: '💀',
			name: 'Corruption',
			count: 6,
			cube: '#33263d',
			ink: '#fdf0d0'
		}
	];

	// the outlined "start here" box on each track follows the chosen character
	let character = $derived(characters[player.characterIndex]);

	/**
	 * @param {import('$lib/player.svelte.js').Stat} key
	 * @param {number} value
	 */
	function setValue(key, value) {
		// clicking the current top box decrements so you can reach 0
		player[key] = player[key] === value ? value - 1 : value;
	}

	const enemyHealthCount = 12;
	let enemyHealth = $state(12);

	/** @param {number} value */
	function setEnemyHealth(value) {
		enemyHealth = enemyHealth === value ? value - 1 : value;
	}

	// The trackers are utility boards, not story pieces, so they're a quiet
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

<!--
	The stat tracks, printed on two cards the same size as the chapter cards
	(so the game needs no odd-sized card): one for the player, one for the foe.
	Seven wells fit across a card, each sized for the physical marker cube.
-->

{#snippet track(
	/** @type {number} */ count,
	/** @type {number} */ current,
	/** @type {number | null} */ start,
	/** @type {string} */ cube,
	/** @type {string} */ ink,
	/** @type {(value: number) => void} */ pick
)}
	<div class="flex w-[318px] shrink-0 flex-wrap gap-1" style="--cube: {cube}; --cube-ink: {ink};">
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

{#snippet frame()}
	<!-- hand-ruled double frame -->
	<div class="pointer-events-none absolute inset-[6px] rounded-[9px] border border-ink/70"></div>
	<div class="pointer-events-none absolute inset-[9px] rounded-[6px] border border-ink/30"></div>
{/snippet}

<!-- the player's card: no room for words, so each track is named by its symbol -->
<div
	class="relative card-horizontal overflow-hidden parchment"
	style="--tx: 140px; --ty: 60px; {silver}"
>
	{@render frame()}
	<div class="relative flex h-full flex-col justify-between py-[15px] pr-[18px] pl-[13px]">
		{#each stats as stat (stat.key)}
			<div class="flex items-start gap-[6px]">
				<span class="icon" role="img" aria-label={stat.name} title={stat.name}>
					<RulesText text={stat.emoji} />
				</span>
				{@render track(
					stat.count,
					player[stat.key],
					character[stat.key],
					stat.cube,
					stat.ink,
					(value) => setValue(stat.key, value)
				)}
			</div>
		{/each}
	</div>
</div>

<!-- the foe's card -->
<div
	class="relative card-horizontal overflow-hidden parchment"
	style="--tx: 40px; --ty: 210px; {silver}"
>
	{@render frame()}
	<div class="relative flex h-full flex-col items-center justify-center gap-[14px]">
		<p
			class="flex items-center gap-[6px] font-display text-[19px] leading-none tracking-[0.06em] text-blood"
		>
			<RulesText text="❤️" /><span>Enemy health</span>
		</p>
		<div class="flex w-[318px] items-center gap-[8px] text-blood">
			<span class="h-px flex-1 bg-current opacity-60"></span>
			<svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
				<path
					d="M4 3c1 3.5 2.5 5.5 5 6.5-1.3 1-2 2.5-2 4.3 0 1.6.7 2.8 1.8 3.6V20c0 .6.4 1 1 1h4.4c.6 0 1-.4 1-1v-2.6c1.1-.8 1.8-2 1.8-3.6 0-1.8-.7-3.3-2-4.3 2.5-1 4-3 5-6.5-2.5 1.5-4.5 2.5-6.3 2.8C13.2 5.5 12.6 5.4 12 5.4s-1.2.1-1.7.4C8.5 5.5 6.5 4.5 4 3Zm5.8 9.2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"
				/>
			</svg>
			<span class="h-px flex-1 bg-current opacity-60"></span>
		</div>
		{@render track(enemyHealthCount, enemyHealth, null, '#6d1717', '#fdf0d0', setEnemyHealth)}
	</div>
</div>

<style>
	/* a track's symbol, centred on its first row of wells */
	.icon {
		display: flex;
		width: 26px;
		height: 42px;
		flex-shrink: 0;
		align-items: center;
		justify-content: center;
		font-size: 21px;
		line-height: 1;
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
