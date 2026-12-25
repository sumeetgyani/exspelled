import goblin from '$lib/assets/enemies/goblin.svg';
import troll from '$lib/assets/enemies/troll.svg';
import dementor from '$lib/assets/enemies/dementor.svg';
import wanderers from '$lib/assets/enemies/wanderers.svg';
import faeries from '$lib/assets/enemies/faeries.svg';
import flyingBrooms from '$lib/assets/enemies/flying-brooms.svg';
import basilisk from '$lib/assets/enemies/basilisk.svg';
import poltergeist from '$lib/assets/enemies/poltergeist.svg';
import doorDefender from '$lib/assets/enemies/door-defender.svg';
import ghost from '$lib/assets/enemies/ghost.svg';

/**
 * @typedef {{
 *   name: string, image: string, health: number, attack: string, ability: string,
 *   reward: string, location?: string, progress?: number
 * }} Enemy
 * `progress` is only set on enemies that are shuffled into a chapter deck (chapter 1).
 */

/** @type {Enemy[]} */
const chapter1 = [
	{
		name: 'Goblin',
		image: goblin,
		health: 4,
		attack: '2',
		ability: 'You only roll 4 dice.',
		progress: 2,
		reward: '1 💰'
	},
	{
		name: 'Troll',
		image: troll,
		health: 6,
		attack: '4',
		ability: 'You cannot use potion items as long as this card is in play',
		progress: 2,
		reward: '2 ⚡'
	},
	{
		name: 'Dementor',
		image: dementor,
		health: 4,
		attack: '2',
		ability: 'Before each attack, lose 1 ⚡',
		progress: 2,
		reward: 'Remove all 💀'
	},
	{
		name: 'The Wanderers',
		image: wanderers,
		health: 6,
		attack: '4',
		ability: 'Before I attack, you can discard an item to prevent it',
		progress: 2,
		reward: 'Top card of item deck'
	},
	{
		name: 'Faeries',
		image: faeries,
		health: 5,
		attack: '*',
		ability:
			'Roll a die for each health the faeries have. Their attack is equal to the number of dice that are 3 or less.',
		progress: 2,
		reward: '2 ⚡'
	}
];

/** @type {Enemy[]} */
const chapter2 = [
	{
		name: 'Flying brooms',
		image: flyingBrooms,
		health: 4,
		attack: '1',
		ability: 'This monster gains 3 attack if you have less than 3 ⚡',
		reward: 'Face any direction of your choice',
		location: 'north'
	},
	{
		name: 'Basilisk',
		image: basilisk,
		health: 4,
		attack: '2 + 💀',
		ability: 'Take a 💀 after each of my attacks.',
		reward: 'Gain 4 ❤️',
		location: 'south'
	},
	{
		name: 'Poltergeist',
		image: poltergeist,
		health: 4,
		attack: '1',
		ability: 'After each attack, face any direction of your choice',
		reward: 'Remove all 💀',
		location: 'west'
	},
	{
		name: 'Door defender',
		image: doorDefender,
		health: 6,
		attack: '1',
		ability: 'Each time you successfully attack me, I deal 1 to you',
		reward: 'Gain the top card of the item deck',
		location: 'east'
	}
];

/** @type {Enemy[]} */
const chapter3 = [
	{
		name: 'Ghost',
		image: ghost,
		health: 8,
		attack: '1',
		ability: 'You can only defeat me with exact damage',
		reward: 'Remove all 💀'
	}
];

export default [chapter1, chapter2, chapter3];
