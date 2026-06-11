<script>
	const stats = [
		{ emoji: '❤️', count: 12, start: 12, color: 'bg-red-600' },
		{ emoji: '⚡', count: 6, start: 3, color: 'bg-blue-600' },
		{ emoji: '💰', count: 6, start: 3, color: 'bg-yellow-500' },
		{ emoji: '💀', count: 6, start: 0, color: 'bg-black' }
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
</script>

<div
	class="flex shrink-0 flex-col justify-between gap-3 rounded-md border border-slate-800 bg-white p-6"
	style="width: 381px; height: 595px;"
>
	<section class="flex flex-col gap-4">
		<h2 class="text-sm font-medium tracking-wider text-slate-500 uppercase">Stats</h2>
		{#each stats as stat, statIndex (stat.emoji)}
			<div class="flex items-center gap-2">
				<span class="text-2xl">{stat.emoji}</span>
				<div class="flex flex-wrap gap-1">
					{#each Array.from({ length: stat.count }, (_, i) => stat.count - i) as value (value)}
						<button
							onclick={() => setValue(statIndex, value)}
							class="flex items-center justify-center border border-slate-800 text-sm {value ===
							values[statIndex]
								? `${stat.color} text-white`
								: 'bg-white text-slate-800'}"
							style="width: 42px; height: 42px;"
						>
							{value}
						</button>
					{/each}
				</div>
			</div>
		{/each}
	</section>

	<section class="flex flex-col gap-4">
		<h2 class="text-sm font-medium tracking-wider text-slate-500 uppercase">Enemy health</h2>
		<div class="flex items-center gap-2">
			<span class="text-2xl">❤️</span>
			<div class="flex flex-wrap gap-1">
				{#each Array.from({ length: enemyHealthCount }, (_, i) => enemyHealthCount - i) as value (value)}
					<button
						onclick={() => setEnemyHealth(value)}
						class="flex items-center justify-center border border-slate-800 text-sm {value ===
						enemyHealth
							? 'bg-red-600 text-white'
							: 'bg-white text-slate-800'}"
						style="width: 42px; height: 42px;"
					>
						{value}
					</button>
				{/each}
			</div>
		</div>
	</section>
</div>
