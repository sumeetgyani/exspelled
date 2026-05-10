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
const chapter2 = [];
/** @type {typeof chapter1} */
const chapter3 = [];

export default [chapter1, chapter2, chapter3];
