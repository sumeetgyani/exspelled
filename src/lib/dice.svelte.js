export const dice = $state({
	/** @type {number[]} */
	results: []
});

export function rollDice() {
	dice.results = Array.from({ length: 5 }, () => Math.floor(Math.random() * 6) + 1);
}

/** @param {number} index */
export function rerollDie(index) {
	dice.results = dice.results.map((r, i) => (i === index ? Math.floor(Math.random() * 6) + 1 : r));
}
