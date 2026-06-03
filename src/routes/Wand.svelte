<script>
	import Rules from '../Rules.svelte';
	import { rollDice } from '$lib/dice.svelte.js';

	/** @type {HTMLDialogElement} */
	let dialog;

	const wands = [
		{
			name: 'Ol Reliable',
			image: 'https://i.ytimg.com/vi/4dFgGp8Bfoo/hqdefault.jpg',
			ability: `
	<p class="mt-2"><span class="font-bold">Spend 2 ⚡:</span> turn a die to 1</p>
`
		},
		{
			name: 'Death eater',
			image:
				'https://cards.scryfall.io/art_crop/front/b/6/b6bc3f71-b4ce-4c05-be3c-7a0faad476c3.jpg?1654567069',
			ability: `
	<p class="mt-2"><span class="font-bold">Spend 2 ⚡:</span> turn a die to 1</p>
`
		},
		{
			name: 'Staff',
			image:
				'https://cards.scryfall.io/art_crop/front/e/6/e64f31e8-0b49-4510-a4df-2e0bea793d3e.jpg?1562796077',
			ability: `
	<p class="mt-2"><span class="font-bold">Spend 2 ⚡:</span> turn a die to a side plus or minus 1</p>
`
		}
	];

	let wandIndex = $state(0);
	let wand = $derived(wands[wandIndex]);
</script>

<div class="flex flex-col items-center gap-2">
	<button
		onclick={rollDice}
		class="w-full cursor-pointer rounded bg-emerald-600 px-6 py-1.5 text-sm text-white"
		>Roll dice</button
	>
	<button
		onclick={() => dialog.showModal()}
		class="w-full cursor-pointer rounded bg-sky-600 px-6 py-1.5 text-sm text-white"
		>View Rules</button
	>

	<div class="card-item border bg-white p-4 text-sm">
		<p class="text-base font-bold">{wand.name}</p>
		<img class="my-2 aspect-square w-24" src={wand.image} alt="" />
		{@html wand.ability}
	</div>
	<select bind:value={wandIndex} class="border bg-white px-2 py-1 text-sm">
		{#each wands as w, i}
			<option value={i}>{w.name}</option>
		{/each}
	</select>
</div>

<dialog
	bind:this={dialog}
	onclick={(e) => {
		if (e.target === dialog) dialog.close();
	}}
	class="fixed inset-0 m-auto rounded-lg p-6 backdrop:bg-black/50"
>
	<Rules />
	<button onclick={() => dialog.close()} class="mt-4 border px-2 py-1 text-sm">Close modal</button>
</dialog>
