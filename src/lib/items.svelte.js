import { shuffle } from './shuffle.js';
import initialItems from '../data/items.js';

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
