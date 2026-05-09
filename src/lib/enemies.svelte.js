import { shuffle } from './shuffle.js';
import initialEnemies from '../data/enemies.js';

/** @typedef {(typeof initialEnemies)[number]} Enemy */
/** @typedef {Enemy & {currentHealth: number}} RevealedEnemy */

export const enemies = $state({
	/** @type {Enemy[]} */
	deck: shuffle(initialEnemies),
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

export function resetEnemies() {
	enemies.deck = shuffle(initialEnemies);
	enemies.revealed = [];
}
