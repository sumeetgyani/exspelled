import { shuffle } from './shuffle.js';
import enemiesByChapter from '../data/enemies.js';

/** @typedef {(typeof enemiesByChapter)[number][number]} Enemy */
/** @typedef {Enemy & {currentHealth: number}} RevealedEnemy */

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
	enemies.deck = shuffle(enemiesByChapter[chapterIndex]);
	enemies.revealed = [];
}
