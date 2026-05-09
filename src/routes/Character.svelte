<script>
	let health = $state(6);
	let energy = $state(3);
	let gold = $state(3);
	let corruption = $state(0);

	/** @param {number} n */
	const clamp = (n) => Math.max(0, Math.min(6, n || 0));
</script>

<div class="aspect-[5/7] w-[300px] border bg-white p-4">
	<p class="font-bold">Hugo</p>
	<img
		class="mb-4 aspect-square w-32"
		src="https://i.scdn.co/image/ab67616100005174877d4c061d08c040974224be"
		alt=""
	/>
	<p class="mb-4">When gaining an item, you may look at the top 2 cards of the deck and choose 1</p>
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
