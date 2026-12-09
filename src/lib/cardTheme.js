/**
 * A colour scheme that replaces plain parchment on a character's cards.
 * `shade` and `stain` are "r g b" triplets for the paper's edge darkening.
 * @typedef {{
 *   paper: string,
 *   paperLight: string,
 *   ink: string,
 *   inkSoft: string,
 *   accent: string,
 *   shade: string,
 *   stain: string
 * }} CardTheme
 */

/**
 * Inline CSS variables that recolour a `parchment` card and its art window.
 * @param {CardTheme | undefined} theme
 */
export function themeVars(theme) {
	if (!theme) return '';
	return [
		`--color-parchment: ${theme.paper}`,
		`--color-parchment-light: ${theme.paperLight}`,
		`--color-ink: ${theme.ink}`,
		`--color-ink-soft: ${theme.inkSoft}`,
		`--glyph-energy: ${theme.accent}`,
		`--paper-shade: ${theme.shade}`,
		`--paper-stain: ${theme.stain}`,
		`--art-wash: ${theme.paperLight}`,
		`--art-edge: ${theme.accent}`
	].join('; ');
}
