<script>
	/**
	 * @param {number} n
	 * @param {number} [max]
	 */
	const clamp = (n, max = 6) => Math.max(0, Math.min(max, n || 0));

	const characters = [
		{
			name: 'Hugo',
			image: 'https://i.scdn.co/image/ab67616100005174877d4c061d08c040974224be',
			ability: 'The first item you purchase from the merchant costs 1 less',
			health: 12,
			energy: 3,
			gold: 3,
			corruption: 0
		},
		{
			name: 'Elf',
			image:
				'https://cards.scryfall.io/art_crop/front/f/3/f395278e-6d74-4f35-af9d-21bad7b19763.jpg?1562952805',
			ability: 'todo',
			health: 12,
			energy: 3,
			gold: 3,
			corruption: 0
		}
	];

	let characterIndex = $state(0);
	let character = $derived(characters[characterIndex]);

	let health = $state(characters[0].health);
	let energy = $state(characters[0].energy);
	let gold = $state(characters[0].gold);
	let corruption = $state(characters[0].corruption);

	$effect(() => {
		health = character.health;
		energy = character.energy;
		gold = character.gold;
		corruption = character.corruption;
	});
</script>

<div class="flex flex-col items-center gap-2">
	<div class="card-vertical border bg-white p-4 text-sm">
		<p class="text-base font-bold">{character.name}</p>
		<img class="my-2 aspect-square w-24 object-cover" src={character.image} alt="" />
		<p class="mb-4">{character.ability}</p>
		<div class="flex flex-col gap-1 text-sm">
			<label class="flex items-center gap-2">
				<input
					type="number"
					min="0"
					max="12"
					bind:value={health}
					oninput={() => (health = clamp(health, 12))}
					class="w-14 border px-1"
				/>
				❤️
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
				⚡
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
				💰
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
				💀
			</label>
		</div>
	</div>
	<select bind:value={characterIndex} class="border bg-white px-2 py-1 text-sm">
		{#each characters as c, i}
			<option value={i}>{c.name}</option>
		{/each}
	</select>
</div>
