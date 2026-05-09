import { shuffle } from './shuffle.js';

const initialItems = [
	{
		name: 'Blast',
		description: 'discard to deal 2 damage',
		cost: 2
	},
	{
		name: 'Stun bomb',
		description: 'discard to stun enemy',
		cost: 2
	},
	{
		name: 'Healing potion',
		description: 'discard to gain 2 health',
		cost: 2
	},
	{
		name: 'Change potion',
		description: 'discard to set a die to any side',
		cost: 2
	},
	{
		name: 'Bat',
		description: 'You gain an attack: Pair - deal 1 damage and gain 1 life',
		cost: 2
	},
	{
		name: 'Owl',
		description: 'When revealing a random enemy, reveal 2 and choose 1 instead',
		cost: 2
	}
];

export const items = $state({
	/** @type {typeof initialItems} */
	deck: shuffle(initialItems),
	/** @type {typeof initialItems} */
	owned: []
});

export function drawItem() {
	if (items.deck.length === 0) return;
	items.owned = [...items.owned, items.deck[0]];
	items.deck = items.deck.slice(1);
}

/** @param {number} index */
export function returnItem(index) {
	const item = items.owned[index];
	items.owned = items.owned.filter((_, i) => i !== index);
	items.deck = shuffle([...items.deck, item]);
}

export function resetItems() {
	items.deck = shuffle(initialItems);
	items.owned = [];
}
