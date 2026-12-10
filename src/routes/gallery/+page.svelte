<script>
	import items from '../../data/items.js';
	import enemiesByChapter from '../../data/enemies.js';
	import ItemCard from '../ItemCard.svelte';
	import ItemCardBack from '../ItemCardBack.svelte';
	import EnemyCard from '../EnemyCard.svelte';
	import EnemyCardBack from '../EnemyCardBack.svelte';
	import chapter1Locations from '../../data/chapter1Locations.js';
	import chapter2Locations from '../../data/chapter2Locations.js';
	import StoryCard from '../StoryCard.svelte';
	import StoryCardBack from '../StoryCardBack.svelte';
	import CompassCard from '../CompassCard.svelte';
	import characters from '../../data/characters.js';
	import CharacterCard from '../CharacterCard.svelte';
	import HandRankings from '../HandRankings.svelte';
	import wands from '../../data/wands.js';
	import WandCard from '../WandCard.svelte';
	import JumboCard from '../JumboCard.svelte';
	import chapter1Cards from '../../data/chapter1Cards.js';
	import { storyThemes } from '$lib/storyThemes.js';

	const [forest, castle] = /** @type {import('$lib/storyThemes.js').StoryTheme[]} */ (storyThemes);
</script>

<!-- Every finished card laid out at once, for reviewing the art without drawing from the decks. -->
<div class="flex min-h-screen flex-col gap-10 bg-stone-100 p-8">
	<section class="flex flex-wrap content-start gap-6">
		{#each chapter1Locations as card}
			<StoryCard {card} theme={forest} />
		{/each}
		<div class="card-horizontal"><StoryCardBack theme={forest} /></div>
	</section>
	<section class="flex flex-wrap content-start gap-6">
		{#each chapter2Locations as card}
			<StoryCard {card} theme={castle} />
		{/each}
		<div class="card-horizontal"><StoryCardBack theme={castle} /></div>
		<CompassCard />
	</section>
	<section class="flex flex-wrap content-start gap-6">
		{#each items as item}
			<ItemCard {item} />
		{/each}
		<div class="card-item"><ItemCardBack /></div>
	</section>
	<section class="flex flex-wrap content-start gap-6">
		{#each enemiesByChapter.flat() as enemy}
			<EnemyCard {enemy} />
		{/each}
		<div class="card-vertical"><EnemyCardBack /></div>
	</section>
	<section id="characters" class="flex flex-wrap content-start gap-6">
		{#each characters as character}
			<CharacterCard {character} />
		{/each}
		<HandRankings />
		{#each wands as wand}
			<WandCard {wand} />
		{/each}
	</section>
	<section id="chapter-cards" class="flex flex-wrap content-start gap-6">
		<JumboCard chapterCardView="intro" chapterCards={chapter1Cards} />
		<JumboCard chapterCardView="conclusion" chapterCards={chapter1Cards} />
	</section>
</div>
