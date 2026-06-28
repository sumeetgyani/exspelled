<script>
	/** @type {{ chapterCardView?: 'intro' | 'conclusion' | null, chapterCards?: { intro: string, conclusion: string } }} */
	let { chapterCardView = null, chapterCards } = $props();

	const stats = [
		{ emoji: '❤️', name: 'Health', count: 12, start: 12, color: 'bg-red-600' },
		{ emoji: '⚡', name: 'Energy', count: 6, start: 3, color: 'bg-blue-600' },
		{ emoji: '💰', name: 'Gold', count: 6, start: 3, color: 'bg-yellow-500' },
		{ emoji: '💀', name: 'Corruption', count: 6, start: 0, color: 'bg-black' }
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

{#if chapterCardView}
	<div
		class="flex shrink-0 items-center justify-center rounded-md border border-slate-800 bg-white p-6 text-center"
		style="width: 381px; height: 595px;"
	>
		{chapterCardView === 'intro' ? chapterCards?.intro : chapterCards?.conclusion}
	</div>
{:else}
	<div
		class="flex shrink-0 flex-col justify-between gap-3 rounded-md border border-slate-800 bg-white p-6"
		style="width: 381px; height: 595px;"
	>
		<section class="flex flex-col gap-4">
		{#each stats as stat, statIndex (stat.emoji)}
			<div class="flex flex-col gap-2">
				<span class="flex items-center gap-1 text-xs"
					><span class="text-sm">{stat.emoji}</span>{stat.name}</span
				>
				<div class="flex flex-wrap gap-1">
					{#each Array.from({ length: stat.count + 1 }, (_, i) => stat.count - i) as value (value)}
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

	<hr class="border-slate-200" />

	<section class="flex flex-col gap-4">
		<div class="flex flex-col gap-2">
			<span class="flex items-center gap-1 text-xs">Enemy health</span>
			<div class="flex flex-wrap gap-1">
				{#each Array.from({ length: enemyHealthCount + 1 }, (_, i) => enemyHealthCount - i) as value (value)}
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
{/if}
