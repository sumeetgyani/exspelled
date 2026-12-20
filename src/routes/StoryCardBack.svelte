<script>
	/** @type {{ theme: import('$lib/storyThemes.js').StoryTheme }} */
	let { theme } = $props();
</script>

<div
	class="relative h-full w-full overflow-hidden {theme.vertical
		? 'card-vertical'
		: 'card-horizontal'}"
>
	<img class="absolute inset-0 h-full w-full" src={theme.back} alt="" />
	<div
		class="absolute inset-x-0 text-center {theme.vertical ? 'top-[165.5px]' : 'top-[111px]'}"
		style="color: {theme.backInk};"
	>
		<p class="font-flavor text-[12px] leading-none tracking-[0.2em] uppercase">
			Chapter {theme.numeral}
		</p>
		<p
			class="mt-[17px] font-display leading-none tracking-[0.08em] {theme.vertical
				? 'text-[18px]'
				: 'text-[20px]'}"
		>
			{theme.title}
		</p>
	</div>
</div>
