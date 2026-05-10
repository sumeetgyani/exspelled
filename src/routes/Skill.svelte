<script>
	const skills = [
		{
			name: 'Balanced',
			attack: `
		<p>Skip: gain 2 ⚡</p>
		<p>Pair: deal 1 💥</p>
		<p>3 in a row: deal 2 💥 <br/>(stun if it has a 1)</p>
		<p>3 of a kind: deal 3 💥 <br/>(stun if three 1s)</p>
		<p>4 in a row: deal 4 💥 <br/>(stun if it has a 1)</p>
`
		},
		{
			name: 'Matching',
			attack: `
		<p>Skip: gain 2 ⚡</p>
		<p>Pair: deal 1 💥</p>
		<p>3 of a kind: deal 2 💥 (stun if all 6s)</p>
		<p>Full house: deal 4 💥 (stun if trips are 6s)</p>
		<p>4 of a kind: defeat enemy (heal up to 6 ❤️ if all 6s)</p>

`
		},
		{
			name: 'Runs',
			attack: `
		<p>Skip: gain 2 ⚡</p>
		<p>2 in a row: deal 1 💥 and gain 1 ⚡</p>
		<p>3 in a row: deal 2 💥 </p>
		<p>4 in a row: deal 4 💥 </p>
		<p>5 in a row: defeat enemy </p>
`
		}
	];

	let skillIndex = $state(0);
	let skill = $derived(skills[skillIndex]);
</script>

<div class="flex flex-col items-center gap-2">
	<div class="card-vertical border bg-white p-4 text-sm">
		<p class="mb-2 text-base font-bold">{skill.name}</p>
		<div class="flex flex-col gap-0.5 text-sm">{@html skill.attack}</div>
	</div>
	<select bind:value={skillIndex} class="border px-2 py-1 text-sm">
		{#each skills as s, i}
			<option value={i}>{s.name}</option>
		{/each}
	</select>
</div>
