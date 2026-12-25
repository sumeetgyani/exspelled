/**
 * @typedef {{
 *   name: string,
 *   image?: string,
 *   theme?: import('$lib/cardTheme.js').CardTheme,
 *   ability: string,
 *   health: number,
 *   energy: number,
 *   gold: number,
 *   corruption: number
 * }} Character
 */

import hugo from '$lib/assets/characters/hugo.svg';
import sara from '$lib/assets/characters/sara.svg';
import mai from '$lib/assets/characters/mai.svg';
import mahone from '$lib/assets/characters/mahone.svg';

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
			accent: '#2c5a82',
			shade: '16 44 84',
			stain: '24 60 110'
		},
		ability: 'You may pay 1 💰 to peek at the top card of the deck',
		health: 12,
		energy: 3,
		gold: 4,
		corruption: 0
	},
	{
		name: 'Sara',
		image: sara,
		theme: {
			paper: '#9cbf7e',
			paperLight: '#d6e8b4',
			ink: '#1f3320',
			inkSoft: '#3f5a3a',
			accent: '#3f7a4a',
			shade: '34 70 24',
			stain: '60 96 36'
		},
		ability: 'todo',
		health: 12,
		energy: 3,
		gold: 3,
		corruption: 0
	},
	{
		name: 'Mahone',
		image: mahone,
		theme: {
			paper: '#2e2a35',
			paperLight: '#4a4356',
			ink: '#efe6d2',
			inkSoft: '#b9aec4',
			accent: '#a56be0',
			shade: '0 0 0',
			stain: '8 4 14'
		},
		// placeholder: same rules and starting values as Hugo for now
		ability:
			'Your attacks deal +1 💥 for every 2 💀 you have (up to +2). When you defeat an enemy, you may gain 1 💀',
		health: 10,
		energy: 3,
		gold: 3,
		corruption: 2
	},
	{
		name: 'Mai',
		image: mai,
		theme: {
			paper: '#d9643f',
			paperLight: '#f4a66e',
			ink: '#3a120a',
			inkSoft: '#6e2a16',
			accent: '#f2c14a',
			shade: '90 20 6',
			stain: '120 30 10'
		},
		// placeholder: same rules and starting values as Hugo for now
		ability: 'The first item you purchase from the merchant costs 1 less',
		health: 12,
		energy: 3,
		gold: 3,
		corruption: 0
	}
];
