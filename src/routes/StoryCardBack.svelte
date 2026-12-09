<script>
	/** @type {{ theme: import('$lib/storyThemes.js').StoryTheme }} */
	let { theme } = $props();
</script>

<div class="relative card-horizontal h-full w-full overflow-hidden">
	<img class="absolute inset-0 h-full w-full" src={theme.back} alt="" />
	<div class="absolute inset-x-0 top-[111px] text-center" style="color: {theme.backInk};">
		<p class="font-flavor text-[12px] leading-none tracking-[0.2em] uppercase">
			Chapter {theme.numeral}
		</p>
		<p class="mt-[17px] font-display text-[20px] leading-none tracking-[0.08em]">{theme.title}</p>
	</div>
</div>
