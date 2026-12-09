<script>
	import floor from '$lib/assets/chapter2/compass.svg';

	// positions sit just outside the inlaid ring, whose centre is (136, 178)
	const directions = [
		{ key: 'N', name: 'North', turn: 0, pos: 'top-[74px] left-[136px]' },
		{ key: 'E', name: 'East', turn: 90, pos: 'top-[178px] left-[240px]' },
		{ key: 'S', name: 'South', turn: 180, pos: 'top-[282px] left-[136px]' },
		{ key: 'W', name: 'West', turn: 270, pos: 'top-[178px] left-[32px]' }
	];

	let selected = $state(directions[0]);
	// accumulate rotation so the needle always takes the short way round
	let turn = $state(0);

	/** @param {(typeof directions)[number]} d */
	function face(d) {
		const delta = ((d.turn - (turn % 360) + 540) % 360) - 180;
		turn += delta;
		selected = d;
	}
</script>

<div class="relative card-vertical overflow-hidden text-[#d9bf7a]">
	<img class="absolute inset-0 h-full w-full" src={floor} alt="" />

	<p
		class="absolute inset-x-0 top-[24px] text-center font-display text-[19px] leading-none tracking-[0.08em]"
	>
		The Stairwell
	</p>

	<!-- needle -->
	<svg
		viewBox="-70 -70 140 140"
		class="pointer-events-none absolute top-[108px] left-[66px] h-[140px] w-[140px] transition-transform duration-500"
		style="transform: rotate({turn}deg);"
		aria-hidden="true"
	>
		<path
			d="M0 -62 9 0H-9Z"
			fill="#a82c2c"
			stroke="#171922"
			stroke-width="1.4"
			stroke-linejoin="round"
		/>
		<path d="M0 -62 9 0H0Z" fill="#7a1f24" />
		<path
			d="M0 30 6 0H-6Z"
			fill="#e6e9f2"
			stroke="#171922"
			stroke-width="1.4"
			stroke-linejoin="round"
		/>
		<circle r="5" fill="#d0aa52" stroke="#171922" stroke-width="1.4" />
	</svg>

	{#each directions as d (d.key)}
		<button
			onclick={() => face(d)}
			aria-pressed={selected === d}
			aria-label="Face {d.name}"
			class="absolute {d.pos} flex h-[32px] w-[32px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#171922] font-body text-[15px] leading-none font-bold transition-colors {selected ===
			d
				? 'bg-[#a82c2c] text-[#f8e9c0] shadow-[0_0_10px_2px_rgb(247_181_74/0.6)]'
				: 'bg-[#d0aa52] text-[#2a1c08]'}"
		>
			{d.key}
		</button>
	{/each}

	<div class="absolute inset-x-0 top-[302px] text-center">
		<p class="font-flavor text-[12px] leading-none tracking-[0.2em] uppercase">You are facing</p>
		<p class="mt-[26px] font-display text-[22px] leading-none tracking-[0.08em]">{selected.name}</p>
	</div>
</div>
