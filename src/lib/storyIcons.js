/**
 * Event symbols for story cards, keyed by the card's `type`.
 * Each is the inner markup of a 24×24 SVG drawn with `currentColor`;
 * `var(--icon-bg)` is the colour of whatever the symbol sits on, for cut-outs.
 */
const stroke = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';

/** @type {Record<string, string>} */
export const storyIcons = {
	// a roofed well with its bucket
	'wishing well': `<path fill="currentColor" d="M3.5 9.5 12 3l8.5 6.5Z"/><path ${stroke} stroke-width="1.6" d="M6.5 9.5V15M17.5 9.5V15M12 9.5v2.5"/><path fill="currentColor" d="M10.3 12h3.4l-.4 2.6h-2.6Z"/><path ${stroke} stroke-width="1.5" d="M4.8 15h14.4v6H4.8ZM4.8 18h14.4M9.5 15v3M14.5 15v3M12 18v3"/>`,
	// a tied coin purse
	merchant: `<path fill="currentColor" d="M9 7.5C5 10.5 3.8 14.5 5 18c.7 2.2 3 3.2 7 3.2s6.3-1 7-3.2c1.2-3.5 0-7.5-4-10.5Z"/><path ${stroke} stroke-width="1.5" d="M9.2 7 7.5 3.3l3 1.2L12 3l1.5 1.5 3-1.2L14.8 7"/><path ${stroke} stroke-width="1.8" d="M8.3 7.3h7.4"/><circle cx="12" cy="14.3" r="3" fill="var(--icon-bg)"/><path fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" d="M12 12.6v3.4"/>`,
	// crossed blades
	enemy: `<path ${stroke} stroke-width="2.2" d="M4.5 3.5 15.5 14.5M19.5 3.5 8.5 14.5"/><path fill="currentColor" d="M3.3 2.3 7 3.2 4.2 6ZM20.7 2.3 17 3.2 19.8 6Z"/><path ${stroke} stroke-width="1.9" d="M12.8 17.5 18.5 11.8M11.2 17.5 5.5 11.8M16 15l3.3 3.3M8 15l-3.3 3.3"/><circle cx="20" cy="19.8" r="1.5" fill="currentColor"/><circle cx="4" cy="19.8" r="1.5" fill="currentColor"/>`,
	// the forest floor: a great root-footed trunk and a toadstool
	'lower forest': `<path fill="currentColor" d="M7 2.5h7c0 8 .8 13.5 4.5 18.5h-4l-1.5-2.5-1.5 2.5H9l-1-2.5L6 21H2.5C6.2 16 7 10.5 7 2.5Z"/><ellipse cx="10.5" cy="10.5" rx="1.5" ry="2.5" fill="var(--icon-bg)"/><path fill="currentColor" d="M16.5 16.5a3 2.6 0 0 1 6 0Z"/><path ${stroke} stroke-width="1.4" d="M19.5 16.5V21M1.5 21.5h21"/>`,
	// the canopy: a full leafy crown
	'upper forest': `<path fill="currentColor" d="M12 2C8.5 2 6.3 4.5 6.8 7.3 4 7.8 2.8 11 4.3 13.3c1.2 2 4.2 2.7 7.7 2 3.5.7 6.5 0 7.7-2 1.5-2.3.3-5.5-2.5-6C17.7 4.5 15.5 2 12 2Z"/><path ${stroke} stroke-width="2.2" d="M12 13v8.5"/><path ${stroke} stroke-width="1.4" d="M12 21.5l-3.5 1M12 21.5l3.5 1M12 18l3-2.5M12 17l-3-2"/><path fill="none" stroke="var(--icon-bg)" stroke-width="1" stroke-linecap="round" d="M8 7.5q2-2 4.5-1.5M7 11q1.5 1.5 3.5 1M14.5 10q1.5-.5 2.5-2"/>`,
	// the unknown
	mystery: `<path ${stroke} stroke-width="2.6" d="M8.3 8.3C8.3 5.5 10.2 4 12.3 4 14.6 4 16.2 5.6 16.2 7.7c0 3-4 3-4 6.5"/><circle cx="12.2" cy="18.7" r="1.7" fill="currentColor"/><path fill="currentColor" d="M5 13l.7 1.8 1.8.7-1.8.7L5 18l-.7-1.8-1.8-.7 1.8-.7ZM19.5 11l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6Z"/>`,
	// one face, two natures
	'friend or foe': `<circle cx="12" cy="12" r="9" ${stroke} stroke-width="1.6"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18Z"/><path ${stroke} stroke-width="1.4" d="M6.3 10.3q1.4-1.7 2.8 0M6 14q2.5 3 5 1.2"/><path fill="none" stroke="var(--icon-bg)" stroke-width="1.4" stroke-linecap="round" d="M14.3 9.3l3 1.5M13.3 16.8q2.3-2.6 4.7-.8"/>`,
	// a spotted toadstool under falling sparks
	'enchanted forest': `<path fill="currentColor" d="M3 12.5C3 7 7 3.5 12 3.5s9 3.5 9 9Z"/><g fill="var(--icon-bg)"><circle cx="7.8" cy="9" r="1.4"/><circle cx="12.8" cy="6.8" r="1.2"/><circle cx="16.8" cy="10" r="1.3"/></g><path ${stroke} stroke-width="1.5" d="M9.5 12.5c0 3-.5 5.5-1.5 8h8c-1-2.5-1.5-5-1.5-8"/><path fill="currentColor" d="M20.5 15l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6ZM3.8 15.5l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5Z"/>`,
	// a voice that winds inward
	'the calling': `<path ${stroke} stroke-width="1.9" d="M12 12c0-1.6 2.6-1.6 2.6.5 0 2.7-5.2 3.2-5.8-.5C8.2 7.3 16.3 6.2 17.4 12c1.1 6.3-10.4 8.4-12.6.5C3.2 4.3 16.2.5 20.5 9.8"/>`,
	// a flight of steps, climbing
	stairs: `<path fill="currentColor" d="M2 21.5v-4.5h4.7v-4.3h4.7V8.4h4.7V4.1H22v17.4Z"/><path ${stroke} stroke-width="1.6" d="M3.5 11 9 5.5M9 5.5H5.2M9 5.5v3.8"/>`,
	// a figure watching from a gilded frame
	portrait: `<path fill="currentColor" fill-rule="evenodd" d="M4 2h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm2.2 3.2v13.6h11.6V5.2Z"/><circle cx="12" cy="10" r="2.7" fill="currentColor"/><path fill="currentColor" d="M7.2 18.8c0-3.4 2-5.3 4.8-5.3s4.8 1.9 4.8 5.3Z"/>`
};
