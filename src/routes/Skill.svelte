<script>
	const skills = [
		{
			name: 'Matching',
			attack: `
		<p><span class='font-bold'>Skip:</span> gain 2 ⚡ (limit once per fight)</p>
		<p><span class='font-bold'>Pair:</span> deal 1 💥</p>
		<p><span class='font-bold'>Two Pair:</span> deal 2 💥 <br/></p>
		<p><span class='font-bold'>3 of a kind:</span> deal 3 💥 <br/></p>
		<p><span class='font-bold'>Full house:</span> deal 5 💥 <br/></p>
		<p><span class='font-bold'>4 of a kind:</span> deal 6 💥 <br/></p>
		<p><span class='font-bold'>5 of a kind:</span> deal 8 💥 <br/></p>
		<p>If your hand contains two or more 1s, stun the enemy</p>
`
		},
		{
			name: 'tbd',
			attack: `
		<p><span class='font-bold'>Pair:</span> deal 1 💥</p>
		<p><span class='font-bold'>3 of a kind:</span> deal 2 💥 (stun if all 6s)</p>
		<p><span class='font-bold'>Full house:</span> deal 4 💥 (stun if trips are 6s)</p>
		<p><span class='font-bold'>4 of a kind:</span> defeat enemy (heal up to 6 ❤️ if all 6s)</p>
		<p><span class='font-bold'>5 of a kind:</span> defeat enemy (heal up to 6 ❤️ if all 6s)</p>

`
		},
		{
			name: 'Runs',
			attack: `
		<p><span class='font-bold'>2 in a row:</span> deal 1 💥</p>
		<p><span class='font-bold'>3 in a row:</span> deal 2 💥 </p>
		<p><span class='font-bold'>4 in a row:</span> deal 4 💥 </p>
		<p><span class='font-bold'>5 in a row:</span> defeat enemy </p>
`
		}
	];

	let skillIndex = $state(0);
	let skill = $derived(skills[skillIndex]);
</script>

<div class="flex flex-col items-center gap-2">
	<div class="card-vertical border bg-white p-4 text-sm">
		<p class="mb-2 text-xs font-semibold tracking-wide text-sky-600 uppercase">{skill.name}</p>
		<div class="flex flex-col gap-2 text-sm">{@html skill.attack}</div>
	</div>
	<select bind:value={skillIndex} class="border bg-white px-2 py-1 text-sm">
		{#each skills as s, i}
			<option value={i}>{s.name}</option>
		{/each}
	</select>
</div>
