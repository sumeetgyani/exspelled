<script>
	const wands = [
		{
			name: 'Ol Reliable',
			image: 'https://i.ytimg.com/vi/4dFgGp8Bfoo/hqdefault.jpg',
			attack: `
	<div>
		<p>Skip: gain 2 ⚡</p>
		<p>Pair: deal 1 💥</p>
		<p>Two pair: deal 2 💥 (stun if two 1s)</p>
		<p>3 in a row: deal 3 💥 (stun if includes a 1)</p>
		<p>3 of a kind: deal 4 💥 (stun if trips are 1s)</p>

`,
			ability: `
	<p class="mt-2"><span class="font-bold">Spend 2 ⚡:</span> turn a die to 1</p>
`
		},
		{
			name: 'Death eater',
			image:
				'https://cards.scryfall.io/art_crop/front/b/6/b6bc3f71-b4ce-4c05-be3c-7a0faad476c3.jpg?1654567069',
			attack: `
	<div>
		<p>Skip: gain 2 ⚡</p>
		<p>Pair: deal 1 💥</p>
		<p>3 of a kind: deal 2 💥 (stun if all 6s)</p>
		<p>Full house: deal 4 💥 (stun if trips are 6s)</p>
		<p>4 of a kind: defeat enemy (heal up to 6 ❤️ if all 6s)</p>

`,
			ability: `
	<p class="mt-2"><span class="font-bold">Spend 2 ⚡:</span> turn a die to 1</p>
`
		},
		{
			name: 'Staff',
			image:
				'https://cards.scryfall.io/art_crop/front/e/6/e64f31e8-0b49-4510-a4df-2e0bea793d3e.jpg?1562796077',
			attack: `
	<div>
		<p>Skip: gain 2 ⚡</p>
		<p>2 in a row: deal 1 💥 and gain 1 ⚡</p>
		<p>3 in a row: deal 2 💥 </p>
		<p>4 in a row: deal 4 💥 </p>
		<p>5 in a row: defeat enemy </p>

`,
			ability: `
	<p class="mt-2"><span class="font-bold">Spend 2 ⚡:</span> turn a die to a side plus or minus 1</p>
`
		}
	];

	let wandIndex = $state(0);
	let wand = $derived(wands[wandIndex]);
</script>

<div class="flex flex-col items-center gap-2">
	<div class="card-vertical border bg-white p-4 text-sm">
		<p class="text-base font-bold">{wand.name}</p>
		<img class="my-2 aspect-square w-24" src={wand.image} alt="" />
		{@html wand.attack}
		{@html wand.ability}
	</div>
	<select bind:value={wandIndex} class="border px-2 py-1 text-sm">
		{#each wands as w, i}
			<option value={i}>{w.name}</option>
		{/each}
	</select>
</div>
