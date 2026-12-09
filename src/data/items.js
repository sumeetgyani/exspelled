import energyPotion from '$lib/assets/items/energy-potion.svg';
import stunPotion from '$lib/assets/items/stun-potion.svg';
import healthPotion from '$lib/assets/items/health-potion.svg';
import poisonPotion from '$lib/assets/items/poison-potion.svg';
import snake from '$lib/assets/items/snake.svg';
import owl from '$lib/assets/items/owl.svg';
import phoenix from '$lib/assets/items/phoenix.svg';
import frog from '$lib/assets/items/frog.svg';
import shield from '$lib/assets/items/shield.svg';
import philosopherStone from '$lib/assets/items/philosopher-stone.svg';
import ring from '$lib/assets/items/ring.svg';

const items = [
	{
		name: 'Energy potion',
		image: energyPotion,
		description: 'Discard to gain 2 ⚡',
		type: 'potion',
		cost: 2
	},
	{
		name: 'Stun potion',
		image: stunPotion,
		description: 'Discard to stun enemy',
		type: 'potion',
		cost: 2
	},
	{
		name: 'Health potion',
		image: healthPotion,
		description: 'Discard to gain 3 ❤️',
		type: 'potion',
		cost: 2
	},
	{
		name: 'Poison potion',
		image: poisonPotion,
		description: 'Discard to deal 2 💥',
		type: 'potion',
		cost: 3
	},
	{
		name: 'Snake',
		image: snake,
		description: 'After you are attacked by an enemy, deal 2 💥 to them',
		type: 'pet',
		cost: 2
	},
	{
		name: 'Owl',
		image: owl,
		description:
			'When revealing a random enemy, you may discard this card to choose 1 instead (before revealing)',
		type: 'pet',
		cost: 1
	},
	{
		name: 'Phoenix',
		image: phoenix,
		description: 'Spend 1 ⚡: gain 2 ❤️',
		type: 'pet',
		cost: 3
	},
	{
		name: 'Frog',
		image: frog,
		description: 'Discard to bring a delayed card to the top of the deck',
		type: 'pet',
		cost: 2
	},
	{
		name: 'Shield',
		image: shield,
		description: 'Take 1 less damage from the first attack in combat',
		type: 'gear',
		cost: 2
	},
	{
		name: 'Philosopher Stone',
		image: philosopherStone,
		description: 'Discard to set a die to any side',
		type: 'gear',
		cost: 2
	},
	{
		name: 'The Ring',
		image: ring,
		description: 'A mysterious ring, maybe it will help you in your journey',
		type: 'gear',
		cost: 2
	}
];

export default items;
