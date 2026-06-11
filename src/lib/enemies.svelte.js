import { shuffle } from './shuffle.js';
import enemiesByChapter from '../data/enemies.js';

/** @typedef {(typeof enemiesByChapter)[number][number]} Enemy */
/** @typedef {Enemy & {currentHealth: number}} RevealedEnemy */

const LOCATION_ORDER = ['north', 'east', 'south', 'west'];

/** @param {Enemy} enemy */
function locationRank(enemy) {
	return LOCATION_ORDER.indexOf(/** @type {{ location?: string }} */ (enemy).location ?? '');
}

let currentChapter = 0;

export const enemies = $state({
	/** @type {Enemy[]} */
	deck: shuffle(enemiesByChapter[currentChapter]),
	/** @type {RevealedEnemy[]} */
	revealed: []
});

export function drawEnemy() {
	if (enemies.deck.length === 0) return;
	const [next, ...rest] = enemies.deck;
	enemies.revealed = [...enemies.revealed, { ...next, currentHealth: next.health }];
	enemies.deck = rest;
}

/** @param {number} index */
export function returnEnemy(index) {
	const { currentHealth: _currentHealth, ...enemy } = enemies.revealed[index];
	enemies.revealed = enemies.revealed.filter((_, i) => i !== index);
	enemies.deck = shuffle([...enemies.deck, enemy]);
}

export function revealAllEnemies() {
	enemies.revealed = [
		...enemies.revealed,
		...enemies.deck.map((enemy) => ({ ...enemy, currentHealth: enemy.health }))
	];
	enemies.deck = [];
}

/** @param {number} [chapterIndex] */
export function resetEnemies(chapterIndex = currentChapter) {
	currentChapter = chapterIndex;
	// chapter 2 is always ordered N, E, S, W from left to right; other chapters shuffle
	enemies.deck =
		chapterIndex === 1
			? [...enemiesByChapter[chapterIndex]].sort((a, b) => locationRank(a) - locationRank(b))
			: shuffle(enemiesByChapter[chapterIndex]);
	enemies.revealed = [];
}
