const chapter1 = [
	{
		name: 'Goblin',
		image:
			'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiVFhCxktMUV0HA8FdEBiMiZ4r1uSUvsbFuQ&s',
		health: 2,
		attack: '1',
		ability: 'You only roll 4 dice. You can pay 2 💰 to avoid combat with the goblin (no reward)',
		reward: '2 💰'
	},
	{
		name: 'Troll',
		image: 'https://i.redd.it/wxwvwa2nd8n91.jpg',
		health: 3,
		attack: '3',
		ability: 'You cannot use items against me!',
		reward: '3 ⚡'
	},
	{
		name: 'Dementor',
		image: 'https://watsonyourmindharrypotter.wordpress.com/wp-content/uploads/2014/10/ucvd.jpg',
		health: 3,
		attack: '1',
		ability: 'Before each attack, the dementor drain 1 ⚡',
		reward: 'Set your 💀 to 0'
	},
	{
		name: 'The Wanderers',
		image:
			'https://cards.scryfall.io/art_crop/front/7/c/7ca0e682-22c1-4cd9-9283-fb91ef29a752.jpg?1562924394',
		health: 3,
		attack: '3',
		ability: 'You can discard an item to avoid combat with us (no reward)',
		reward: 'Top card of item deck'
	}
];

/** @type {typeof chapter1} */
const chapter2 = [
	{
		name: 'Flying brooms',
		image:
			'https://cards.scryfall.io/art_crop/front/0/7/071e8f20-18b3-4bf5-a23a-adb42bf5819b.jpg?1592485689',
		health: 2,
		attack: '1',
		ability: 'This monster gains 1 attack if you are less than 1 up',
		reward: '2 ⚡ or move up 1',
		location: 'up'
	},
	{
		name: 'Snake',
		image:
			'https://cards.scryfall.io/art_crop/front/d/4/d4c36e32-59e8-4e3d-903e-a264211f2a82.jpg?1562447847',
		health: 3,
		attack: '2',
		ability: 'Take a corruption before each of my attacks.',
		reward: '2 ⚡ or move up 1',
		location: 'down'
	},
	{
		name: 'Ghost',
		image:
			'https://cards.scryfall.io/art_crop/front/3/4/347760a1-03f5-4cc9-87ad-e08986b1ea21.jpg?1562301299',
		health: 4,
		attack: '1',
		ability: 'You can only defeat me with exact damage',
		reward: '2 ⚡ or move left or right 1',
		location: 'left'
	},
	{
		name: 'Teacher',
		image:
			'https://cards.scryfall.io/art_crop/front/b/8/b8d8e608-6de4-4b90-aeb7-d060d1f44844.jpg?1726284891',
		health: 0,
		attack: '1',
		ability: 'My health is your health plus 1',
		reward: 'Flip item deck until a spell and gain it',
		location: 'right'
	}
];

/** @type {typeof chapter1} */
const chapter3 = [];

export default [chapter1, chapter2, chapter3];
