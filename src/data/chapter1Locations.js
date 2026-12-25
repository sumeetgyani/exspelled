import merchant from '$lib/assets/chapter1/merchant.svg';
import wishingWell from '$lib/assets/chapter1/wishing-well.svg';
import beggar from '$lib/assets/chapter1/beggar.svg';
import enchantedForest from '$lib/assets/chapter1/enchanted-forest.svg';
import forest from '$lib/assets/chapter1/forest.svg';
import calling from '$lib/assets/chapter1/calling.svg';
import beastWhisperer from '$lib/assets/chapter1/beast-whisperer.svg';
import trap from '$lib/assets/chapter1/trap.svg';
import broom from '$lib/assets/chapter1/broom.svg';
import broomMan from '$lib/assets/chapter1/broom-man.svg';

// `image` is optional art, drawn on a 212×120 canvas, shown in a box at the top of the card.
// `options` are optional choices, listed as bullets under the text.
// `copies` is how many of the card go in the deck, when it isn't the usual number.
// `pushed` is the card's "Night" section: what you do instead of the main text if you
// flipped the card by pushing your luck.
// `retreat` marks a card that lets you retreat that many cards instead of advancing.
// `keepAdvance` marks a card you may keep in your item area, advancing that many if you do.
/**
 * A story card. Chapters 2 and 3 use the same shape.
 * @typedef {{
 *   side: string, progress: number, text: string, type: string, name: string, icon?: string,
 *   image?: string, options?: string[], pushed?: string, copies?: number, retreat?: number,
 *   keepAdvance?: number
 * }} StoryCardData
 */

/** @type {StoryCardData[]} */
const chapter1Locations = [
	{
		side: 'day',
		progress: 2,
		text: 'You may pay 1 💰 to choose one:',
		options: ['Gain 4 ❤️', 'Gain 2 ⚡', 'Remove all 💀'],
		image: wishingWell,
		type: 'wishing well',
		name: 'wishing well',
		icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M22 16H2v2h2v4h16v-4h2zm-11.56-1c-.25 0-.44-.19-.49-.44l-.38-3v-.06c0-.28.22-.5.5-.5H14c.27.04.46.29.43.56l-.38 3c-.05.25-.24.44-.49.44zM19 2l2.56 4.68c.04.1.05.21.05.32c0 .56-.45 1-1 1H19v7h-2V8h-4v2h-2V8H7v7H5V8H3.62a.998.998 0 0 1-.9-1.45L5 2z"/></svg>`
	},
	{
		side: 'day',
		progress: 2,
		text: 'Flip top 3 cards of item deck and buy',
		pushed: 'Flip top 3 cards of item deck and buy for 1 💰 more each',
		image: merchant,
		type: 'merchant',
		name: 'merchant',
		icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M7 15h2c0 1.08 1.37 2 3 2s3-.92 3-2c0-1.1-1.04-1.5-3.24-2.03C9.64 12.44 7 11.78 7 9c0-1.79 1.47-3.31 3.5-3.82V3h3v2.18C15.53 5.69 17 7.21 17 9h-2c0-1.08-1.37-2-3-2s-3 .92-3 2c0 1.1 1.04 1.5 3.24 2.03C14.36 11.56 17 12.22 17 15c0 1.79-1.47 3.31-3.5 3.82V21h-3v-2.18C8.47 18.31 7 16.79 7 15"/></svg>`
	},
	{
		side: 'day',
		progress: 0,
		copies: 1,
		text: 'You may put this card in your item area. If you do, advance 5.',
		keepAdvance: 5,
		image: broom,
		type: 'broom',
		name: 'broom'
	},
	{
		side: 'day',
		progress: 2,
		copies: 1,
		text: 'If you own the Broom, lose 2 ❤️. If you don’t, gain 2 ❤️.',
		image: broomMan,
		type: 'broom man',
		name: 'broom man'
	},
	{
		side: 'day',
		progress: 2,
		text: 'Roll d6. On a 6, gain an item.',
		pushed: 'Flip cards from the top of the deck until you reveal an enemy, then fight it.',
		image: forest,
		type: 'forest',
		name: 'forest',
		icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12L12 2L5 12h1.86L3 18h7v4h4v-4h7l-3.86-6z"/></svg>`
	},
	{
		side: 'day',
		progress: 2,
		text: 'Flip cards from the top of the item deck until you reveal a pet. You may buy that pet.',
		image: beastWhisperer,
		type: 'beast whisperer',
		name: 'beast whisperer'
	},
	{
		side: 'day',
		progress: 2,
		text: 'You may give the beggar 2 💰 or an item. If you do, gain The Ring.',
		pushed: 'Roll a d6. 1–3: lose 2 ❤️. 4–6: lose an item of your choice.',
		image: beggar,
		type: 'the beggar',
		name: 'the beggar',
		icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m6.2 2.44l11.9 11.9l2.12-2.12l1.41 1.41l-2.47 2.47l3.18 3.18c.39.39.39 1.02 0 1.41l-.71.71a.996.996 0 0 1-1.41 0L17 18.23l-2.44 2.47l-1.41-1.41l2.12-2.12l-11.9-11.9V2.44zM15.89 10l4.74-4.74V2.44H17.8l-4.74 4.74zm-4.95 5l-2.83-2.87l-2.21 2.21l-2.12-2.12l-1.41 1.41l2.47 2.47l-3.18 3.19a.996.996 0 0 0 0 1.41l.71.71c.39.39 1.02.39 1.41 0L7 18.23l2.44 2.47l1.41-1.41l-2.12-2.12z"/></svg>`
	},
	{
		side: 'day',
		progress: 2,
		copies: 4,
		text: 'Pay 1 ⚡ or retreat 2.',
		retreat: 2,
		pushed: 'Lose 2 ❤️ for each 💀',
		image: enchantedForest,
		type: 'enchanted forest',
		name: 'enchanted forest',
		icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12L12 2L5 12h1.86L3 18h7v4h4v-4h7l-3.86-6z"/></svg>`
	},
	{
		side: 'day',
		progress: 2,
		copies: 4,
		text: 'Choose one:',
		options: ['Gain 2 💀 and 1 ⚡', 'Retreat 4'],
		retreat: 4,
		pushed: 'Lose 2(d6 - d6) ❤️',
		image: calling,
		type: 'the calling',
		name: 'the calling',
		icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m15.8 18.5l6 1.6l-.4 1.9l-9.4-2.5L2.6 22l-.5-1.9l6-1.6L2 16.9l.5-1.9l9.4 2.5l9.4-2.5l.5 1.9zM18 8c0 1.8-.8 3.3-2 4.4V15h-2v-2h-1v2h-2v-2h-1v2H8v-2.6C6.8 11.3 6 9.8 6 8a6 6 0 0 1 6-6a6 6 0 0 1 6 6m-7-.5c0-.8-.7-1.5-1.5-1.5S8 6.7 8 7.5S8.7 9 9.5 9S11 8.3 11 7.5m2 3.5l-1-2l-1 2zm3-3.5c0-.8-.7-1.5-1.5-1.5S13 6.7 13 7.5S13.7 9 14.5 9S16 8.3 16 7.5"/></svg>`
	},
	{
		side: 'day',
		progress: 2,
		text: 'Roll 5 dice. If you get three of a kind or better, nothing happens. Otherwise, retreat 2.',
		retreat: 2,
		pushed: 'Lose 2 ❤️',
		image: trap,
		type: 'trap',
		name: 'trap'
	}
];

export default chapter1Locations;
