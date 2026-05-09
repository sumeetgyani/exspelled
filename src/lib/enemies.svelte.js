import { shuffle } from './shuffle.js';

const initialEnemies = [
	{
		name: 'Goblin',
		image:
			'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiVFhCxktMUV0HA8FdEBiMiZ4r1uSUvsbFuQ&s',
		health: '2',
		attack: '1',
		ability: 'You only roll 4 dice. You can pay 2 gold to avoid combat with the goblin (no reward)',
		reward: '2 gold'
	},
	{
		name: 'Troll',
		image: 'https://i.redd.it/wxwvwa2nd8n91.jpg',
		health: '3',
		attack: '3',
		ability: 'You cannot use items or wand abilities against me!',
		reward: '3 energy'
	},
	{
		name: 'Dementor',
		image: 'https://watsonyourmindharrypotter.wordpress.com/wp-content/uploads/2014/10/ucvd.jpg',
		health: '3',
		attack: '1',
		ability: 'Before each attack, the dementor drain 1 energy',
		reward: 'Set your corruption to 0'
	},
	{
		name: 'The Wanderers',
		image:
			'https://anime.astronerdboy.com/wp-content/uploads/blogger/_abkMP58OLUA/ScdSxBEp1JI/AAAAAAAAMbA/kybEiYx5xx8/s1600/03%2BBandit%2Bploy.jpg',
		health: '3',
		attack: '3',
		ability: 'You can discard an item to avoid combat with us (no reward)',
		reward: 'Top card of item deck'
	}
];

export const enemies = $state({
	/** @type {typeof initialEnemies} */
	deck: shuffle(initialEnemies),
	/** @type {typeof initialEnemies} */
	revealed: []
});

export function drawEnemy() {
	if (enemies.deck.length === 0) return;
	enemies.revealed = [...enemies.revealed, enemies.deck[0]];
	enemies.deck = enemies.deck.slice(1);
}

/** @param {number} index */
export function returnEnemy(index) {
	const enemy = enemies.revealed[index];
	enemies.revealed = enemies.revealed.filter((_, i) => i !== index);
	enemies.deck = shuffle([...enemies.deck, enemy]);
}

export function resetEnemies() {
	enemies.deck = shuffle(initialEnemies);
	enemies.revealed = [];
}
