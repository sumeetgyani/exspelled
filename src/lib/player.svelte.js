import characters from '../data/characters.js';

/** @typedef {'health' | 'energy' | 'gold' | 'corruption'} Stat */

/** @param {number} characterIndex */
const startingStats = (characterIndex) => {
	const { health, energy, gold, corruption } = characters[characterIndex];
	return { health, energy, gold, corruption };
};

// the chosen character and where each of their marker cubes currently sits
export const player = $state({ characterIndex: 0, ...startingStats(0) });

/**
 * Choosing a character is part of setup, so it puts every cube back on that
 * character's starting value.
 * @param {number} characterIndex
 */
export function selectCharacter(characterIndex) {
	player.characterIndex = characterIndex;
	Object.assign(player, startingStats(characterIndex));
}
