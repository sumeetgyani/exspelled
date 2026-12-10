import deathEater from '$lib/assets/wands/death-eater.svg';
import matchstick from '$lib/assets/wands/matchstick.svg';
import olReliable from '$lib/assets/wands/ol-reliable.svg';
import staff from '$lib/assets/wands/staff.svg';
import characters from './characters.js';

/**
 * Every wand has a spell you pay energy to cast, and usually a passive effect
 * that depends on the dice in your hand.
 * @typedef {{
 *   name: string,
 *   image?: string,
 *   theme?: import('$lib/cardTheme.js').CardTheme,
 *   cast: { cost: number, text: string },
 *   passive?: string
 * }} Wand
 */

// `image` is drawn on a 200×124 canvas, imported from $lib/assets/wands.
// A wand borrows the colours of the character it suits, but any character
// can carry any wand.
const themeOf = (/** @type {string} */ name) => characters.find((c) => c.name === name)?.theme;

// placeholder: every wand has Ol’ Reliable's rules for now
const cast = { cost: 2, text: 'turn a die to 1' };
const passive = 'If your hand contains two or more 1s, stun the enemy';

/** @type {Wand[]} */
export default [
	{ name: 'Ol’ Reliable', image: olReliable, theme: themeOf('Hugo'), cast, passive },
	{ name: 'Death eater', image: deathEater, theme: themeOf('Mahone'), cast, passive },
	{ name: 'Rootwhisper', image: staff, theme: themeOf('Sara'), cast, passive },
	{ name: 'Matchstick', image: matchstick, theme: themeOf('Mai'), cast, passive }
];
