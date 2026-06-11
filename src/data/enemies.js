const chapter1 = [
	{
		name: 'Goblin',
		image:
			'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiVFhCxktMUV0HA8FdEBiMiZ4r1uSUvsbFuQ&s',
		health: 4,
		attack: '2',
		ability: 'You only roll 4 dice.',
		reward: '1 💰'
	},
	{
		name: 'Troll',
		image: 'https://i.redd.it/wxwvwa2nd8n91.jpg',
		health: 6,
		attack: '4',
		ability: 'You cannot use potion items as long as this card is in play',
		reward: '2 ⚡'
	},
	{
		name: 'Dementor',
		image:
			'https://cards.scryfall.io/art_crop/front/7/d/7dd5b0a1-104d-4e0f-82de-65487fbf01ff.jpg?1557576137',
		health: 4,
		attack: '2',
		ability: 'Before each attack, lose 1 ⚡',
		reward: 'Remove all 💀'
	},
	{
		name: 'The Wanderers',
		image:
			'https://cards.scryfall.io/art_crop/front/7/c/7ca0e682-22c1-4cd9-9283-fb91ef29a752.jpg?1562924394',
		health: 6,
		attack: '4',
		ability: 'Before I attack, you can discard a gear item to prevent it',
		reward: 'Top card of item deck'
	},
	{
		name: 'Faeries',
		image:
			'https://cards.scryfall.io/art_crop/front/4/e/4e76d04a-0038-4b5b-a026-3056ee940da9.jpg?1562862818',
		health: 5,
		attack: '*',
		ability:
			'Roll a die for each health the faeries have. Their attack is equal to the number of dice that are 3 or less.',
		reward: '2 ⚡'
	}
];

/** @type {typeof chapter1} */
const chapter2 = [
	{
		name: 'Flying brooms',
		image:
			'https://cards.scryfall.io/art_crop/front/0/7/071e8f20-18b3-4bf5-a23a-adb42bf5819b.jpg?1592485689',
		health: 4,
		attack: '1',
		ability: 'This monster gains 3 attack if you have less than 3 ⚡',
		reward: 'Face any direction of your choice',
		location: 'north'
	},
	{
		name: 'Basilisk',
		image:
			'https://cards.scryfall.io/art_crop/front/d/4/d4c36e32-59e8-4e3d-903e-a264211f2a82.jpg?1562447847',
		health: 4,
		attack: '2 + 💀',
		ability: 'Take a 💀 after each of my attacks.',
		reward: 'Gain 4 ❤️',
		location: 'south'
	},
	{
		name: 'Poltergeist',
		image:
			'https://cards.scryfall.io/art_crop/front/3/4/347760a1-03f5-4cc9-87ad-e08986b1ea21.jpg?1562301299',
		health: 4,
		attack: '1',
		ability: 'After each attack, face any direction of your choice',
		reward: 'Remove all 💀',
		location: 'west'
	},
	{
		name: 'Door defender',
		image:
			'https://cards.scryfall.io/art_crop/front/c/c/cc0be4ff-c346-4c22-8357-9a2383a53469.jpg?1562419631',
		health: 6,
		attack: '1',
		ability: 'Each time you successfully attack me, I deal 1 to you',
		reward: 'Gain the top card of the item deck',
		location: 'east'
	}
];

/** @type {typeof chapter1} */
const chapter3 = [
	{
		name: 'Ghost',
		image:
			'https://cards.scryfall.io/art_crop/front/3/4/347760a1-03f5-4cc9-87ad-e08986b1ea21.jpg?1562301299',
		health: 8,
		attack: '1',
		ability: 'You can only defeat me with exact damage',
		reward: 'Remove all 💀'
	}
];

export default [chapter1, chapter2, chapter3];
