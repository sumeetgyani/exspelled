# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

`exspelled` is a SvelteKit app, currently a prototype/sketch for a card-and-dice game (cards with two-sided choices, characters with health/energy/gold, items). The UI is the single route `src/routes/+page.svelte` rendering hand-coded card layouts — there is no game logic, state, or persistence yet.

## Commands

- `npm run dev` — start Vite dev server (`-- --open` to open browser)
- `npm run build` / `npm run preview` — production build / preview it
- `npm run check` — run `svelte-kit sync` then `svelte-check` (TypeScript + Svelte diagnostics). Use `check:watch` for the watch variant.
- `npm run lint` — Prettier check; `npm run format` to write fixes.

There is no test runner configured.

## Stack notes that affect how you write code

- **Svelte 5 in runes mode**, forced via `svelte.config.js` for everything outside `node_modules`. Use `$props()`, `$state()`, `$derived()`, etc. — do not use the legacy `export let` / reactive `$:` syntax.
- **Tailwind CSS v4** via `@tailwindcss/vite`. Styles are pulled in by `src/routes/layout.css` which is just `@import 'tailwindcss';` — there is no `tailwind.config.js`. Customization happens through CSS `@theme` directives, not a JS config.
- **Adapter is `@sveltejs/adapter-auto`** — no deployment target locked in yet; if you need platform-specific features, swap to a concrete adapter rather than assuming one.
- TypeScript has `checkJs: true`, so `.js`/`.svelte` `<script>` blocks are also type-checked. `$lib` resolves to `src/lib`.
