/**
 * @typedef {{
 *   name: string,
 *   image?: string,
 *   theme?: { paper: string, paperLight: string, ink: string, inkSoft: string, accent: string },
 *   ability: string,
 *   health: number,
 *   energy: number,
 *   gold: number,
 *   corruption: number
 * }} Character
 */

import hugo from '$lib/assets/characters/hugo.svg';

// `image` is a portrait drawn on a 200×160 canvas, imported from
// $lib/assets/characters. Characters without one show a hooded stand-in.
// `theme` recolours the card; without it the card is plain parchment.

/** @type {Character[]} */
export default [
	{
		name: 'Hugo',
		image: hugo,
		theme: {
			paper: '#7daed4',
			paperLight: '#c6e3f6',
			ink: '#14263a',
			inkSoft: '#2c4a68',
			accent: '#2c5a82'
		},
		ability: 'The first item you purchase from the merchant costs 1 less',
		health: 12,
		energy: 3,
		gold: 3,
		corruption: 0
	},
	{
		name: 'Elf',
		ability: 'todo',
		health: 12,
		energy: 3,
		gold: 3,
		corruption: 0
	}
];
