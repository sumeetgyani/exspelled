<script>
	import RulesText from './RulesText.svelte';

	// `dice` is an example roll for the hand; dice that don't count are drawn
	// blank to make up five. Weakest hand first.
	const hands = [
		{ name: 'Pair', dice: [3, 3], damage: 1 },
		{ name: 'Two pair', dice: [3, 3, 5, 5], damage: 2 },
		{ name: 'Three of a kind', dice: [3, 3, 3], damage: 3 },
		{ name: 'Small straight', dice: [2, 3, 4, 5], damage: 4 },
		{ name: 'Full house', dice: [3, 3, 3, 5, 5], damage: 5 },
		{ name: 'Four of a kind', dice: [3, 3, 3, 3], damage: 6 },
		{ name: 'Large straight', dice: [2, 3, 4, 5, 6], damage: 7 },
		{ name: 'Five of a kind', dice: [3, 3, 3, 3, 3], damage: 8 }
	];

	// In a straight every die differs, so only matching hands get a second colour.
	/** @param {{ dice: number[] }} hand */
	const isMatching = (hand) => new Set(hand.dice).size <= 2;
</script>

<div class="relative card-vertical overflow-hidden parchment" style="--tx: 140px; --ty: 220px;">
	<!-- hand-ruled double frame -->
	<div class="pointer-events-none absolute inset-[6px] rounded-[9px] border border-ink/70"></div>
	<div class="pointer-events-none absolute inset-[9px] rounded-[6px] border border-ink/30"></div>

	<div class="relative flex h-full flex-col items-center px-[17px] pt-[16px] pb-[17px]">
		<h3 class="font-display text-[20px] leading-none">Spell Rankings</h3>
		<svg
			viewBox="0 0 200 8"
			class="mt-[6px] h-[8px] w-[200px] shrink-0 text-ink/70"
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

		<ul class="mt-[6px] flex w-full flex-1 flex-col justify-between">
			{#each hands as hand (hand.name)}
				<li class="row">
					<span class="flex-1 font-display text-[13.5px] leading-none">{hand.name}</span>
					<span class="flex gap-[2px]" aria-hidden="true">
						{#each hand.dice as die, i}
							<span class="die is-set" class:is-second={die !== hand.dice[0] && isMatching(hand)}
								>{die}</span
							>
						{/each}
						{#each { length: 5 - hand.dice.length } as _}
							<span class="die"></span>
						{/each}
					</span>
					<span class="damage">
						{hand.damage}<span class="text-[16px]"><RulesText text="💥" /></span>
					</span>
				</li>
			{/each}
		</ul>

		<div class="mt-[7px] flex w-full shrink-0 items-center gap-[6px] text-ink-soft">
			<span class="h-px flex-1 bg-ink/40"></span>
			<span class="font-display text-[11px] leading-none tracking-[0.08em]">Or skip</span>
			<span class="h-px flex-1 bg-ink/40"></span>
		</div>
		<p class="mt-[6px] shrink-0 text-center font-body text-[13px] leading-[1.2] font-medium">
			<RulesText text="Gain 2 ⚡ instead of attacking (once per fight)" />
		</p>
	</div>
</div>

<style>
	.row {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 0 6px 0 7px;
		height: 30px;
		border-radius: 5px;
	}
	.row:nth-child(odd) {
		background: rgb(42 26 14 / 0.07);
	}
	.die {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 13px;
		height: 13px;
		border: 1.2px solid var(--color-ink);
		border-radius: 3px;
		opacity: 0.35;
		font-family: var(--font-body);
		font-size: 10px;
		font-weight: 700;
		line-height: 1;
		color: #fdf0d0;
	}
	.is-set {
		opacity: 1;
		background: var(--color-blood);
	}
	.is-second {
		background: var(--color-arcane);
	}
	.damage {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 2px;
		width: 36px;
		font-family: var(--font-body);
		font-size: 20px;
		font-weight: 700;
		line-height: 1;
	}
</style>
