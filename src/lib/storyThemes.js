import forestDay from '$lib/assets/chapter1/story-front-day.svg';
import forestNight from '$lib/assets/chapter1/story-front-night.svg';
import forestBack from '$lib/assets/chapter1/story-back.svg';
import castleDay from '$lib/assets/chapter2/story-front-day.svg';
import castleNight from '$lib/assets/chapter2/story-front-night.svg';
import castleBack from '$lib/assets/chapter2/story-back.svg';

/**
 * One look per chapter for the story cards. The artwork is a full-card SVG;
 * the colours here are for the text and symbols laid over it. Every card is
 * one-sided; `now` styles day cards and `later` styles night cards (what used
 * to be the immediate and delayed halves of a two-sided card).
 *
 * @typedef {{ ink: string, label: string, hollow: string, energy?: string }} SideColours
 * @typedef {{
 *   vertical: boolean, front: { day: string, night: string }, back: string, numeral: string, title: string,
 *   nameInk: string, typeInk: string, iconInk: string, iconBg: string,
 *   now: SideColours, later: SideColours, backInk: string,
 *   stackBack: string, stackFront: string, edge: string
 * }} StoryTheme
 */

/** @type {(StoryTheme | undefined)[]} indexed by chapter; undefined = not designed yet */
export const storyThemes = [
	// Chapter 1: sunlit meadow now, moonlit wood later
	{
		vertical: true,
		front: { day: forestDay, night: forestNight },
		back: forestBack,
		numeral: 'I',
		title: 'The Enchanted Forest',
		nameInk: '#18251a',
		typeInk: '#4a5a34',
		iconInk: '#22381f',
		iconBg: '#f4f1d0',
		now: { ink: '#18251a', label: '#5a4a1c', hollow: '#f4f3d2' },
		later: { ink: '#eef0cf', label: '#d9c979', hollow: '#1f3835', energy: '#7cc4ea' },
		backInk: '#d9c979',
		stackBack: '#14251f',
		stackFront: '#1b2d1f',
		edge: '#0c1712'
	},
	// Chapter 2: torchlit landing now, the dark of the stairwell later
	{
		vertical: false,
		front: { day: castleDay, night: castleNight },
		back: castleBack,
		numeral: 'II',
		title: 'The Shifting Stairs',
		nameInk: '#2a1c08',
		typeInk: '#5c4516',
		iconInk: '#23262f',
		iconBg: '#ece6d2',
		now: { ink: '#171922', label: '#7a2430', hollow: '#f1e3bf' },
		later: { ink: '#e6e9f2', label: '#d9bf7a', hollow: '#1f2639', energy: '#7cc4ea' },
		backInk: '#d9bf7a',
		stackBack: '#151924',
		stackFront: '#2a2d36',
		edge: '#0a0c12'
	}
];
