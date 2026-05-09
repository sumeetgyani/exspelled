<script>
	let health = $state(6);
	let energy = $state(3);
	let gold = $state(3);
	let corruption = $state(0);

	/** @param {number} n */
	const clamp = (n) => Math.max(0, Math.min(6, n || 0));
</script>

<div class="aspect-[5/7] w-[300px] border bg-white p-4">
	<p>Hugo</p>
	<img
		class="mb-4 aspect-square w-32"
		src="https://i.scdn.co/image/ab67616100005174877d4c061d08c040974224be"
		alt=""
	/>
	<p>Only count highest thing (e.g. fullhouse is not both pair and 3 of a kind)</p>
	<div class="mb-4 text-sm">
		<p>Skip: gain 2 energy</p>
		<p>Pair: deal 1 damage</p>
		<p>3 of a kind: deal 2 damage (stun if all 1s)</p>
		<p>Full house: deal 4 damage (stun if trips are 1s)</p>
		<p>4 of a kind: defeat enemy (heal up to 6 health if all 1s)</p>
	</div>
	<div class="flex flex-col gap-1 text-sm">
		<label class="flex items-center gap-2">
			<input
				type="number"
				min="0"
				max="6"
				bind:value={health}
				oninput={() => (health = clamp(health))}
				class="w-14 border px-1"
			/>
			health
		</label>
		<label class="flex items-center gap-2">
			<input
				type="number"
				min="0"
				max="6"
				bind:value={energy}
				oninput={() => (energy = clamp(energy))}
				class="w-14 border px-1"
			/>
			energy
		</label>
		<label class="flex items-center gap-2">
			<input
				type="number"
				min="0"
				max="6"
				bind:value={gold}
				oninput={() => (gold = clamp(gold))}
				class="w-14 border px-1"
			/>
			gold
		</label>
		<label class="flex items-center gap-2">
			<input
				type="number"
				min="0"
				max="6"
				bind:value={corruption}
				oninput={() => (corruption = clamp(corruption))}
				class="w-14 border px-1"
			/>
			corruption
		</label>
	</div>
</div>
