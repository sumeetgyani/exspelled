<div
	class="relative card-vertical h-full w-full overflow-hidden leather"
	style="--color-leather: #0b0a0b; --color-leather-light: #1b1517; color: #ff4b3a;"
>
	<div
		class="pointer-events-none absolute inset-[6px] rounded-[9px] border border-[#ff4b3a]/85"
	></div>
	<div
		class="pointer-events-none absolute inset-[9px] rounded-[6px] border border-[#ff4b3a]/60"
	></div>

	<svg
		viewBox="0 0 272 381"
		class="absolute inset-0 h-full w-full"
		fill="none"
		stroke="currentColor"
		stroke-width="1.9"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<defs>
			<filter id="enemy-back-wobble">
				<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="14" />
				<feDisplacementMap in="SourceGraphic" scale="2.4" />
			</filter>
		</defs>
		<g filter="url(#enemy-back-wobble)">
			<!-- corner flourishes -->
			{#each [[1, 1], [-1, 1], [1, -1], [-1, -1]] as [sx, sy]}
				<g transform="translate(136 190.5) scale({sx} {sy}) translate(-136 -190.5)">
					<path d="M20 56C20 36 36 20 56 20M20 74C28 46 46 28 74 20" stroke-width="1.4" />
					<path d="M28 28l9 9M37 28l-9 9" stroke-width="1.4" />
				</g>
			{/each}

			<!-- lozenge -->
			<path d="M136 62L226 180L136 298L46 180Z" />
			<path d="M136 76L216 180L136 284L56 180Z" opacity="0.85" />
			<path d="M26 180h10M236 180h10M136 34v14M130 41h12" stroke-width="1.4" />

			<!-- horns -->
			<path
				d="M104 150C82 148 66 130 66 104C76 122 92 132 110 136ZM168 150C190 148 206 130 206 104C196 122 180 132 162 136Z"
				fill="rgb(255 75 58 / 0.2)"
			/>
			<path d="M76 122q8 8 18 12M196 122q-8 8-18 12" stroke-width="0.9" />
			<!-- skull -->
			<path
				d="M136 128C168 128 188 150 188 178C188 195 180 206 170 213L170 232L102 232L102 213C92 206 84 195 84 178C84 150 104 128 136 128Z"
				fill="rgb(255 75 58 / 0.2)"
			/>
			<path
				d="M116 168C124 168 130 174 130 183C130 192 124 197 116 197C108 197 103 192 103 183C103 174 108 168 116 168ZM156 168C164 168 169 174 169 183C169 192 164 197 156 197C148 197 142 192 142 183C142 174 148 168 156 168ZM136 198L129 212L143 212Z"
				fill="rgb(255 75 58 / 0.85)"
				stroke-width="1.2"
			/>
			<path
				d="M114 220L114 232M125 221L125 232M136 221L136 232M147 221L147 232M158 220L158 232M102 220L170 220"
				stroke-width="1.4"
			/>
			<path d="M96 160q4-12 14-18M176 190q2 8-4 16M150 136q10 2 18 10" stroke-width="0.9" />
			<!-- sparks -->
			<path
				d="M136 98v10M131 103h10M76 226l5-5M196 226l-5-5M90 80l5 5M182 80l-5 5"
				stroke-width="1.4"
			/>
		</g>
	</svg>

	<p
		class="absolute inset-x-0 bottom-[38px] text-center font-display text-[23px] leading-none tracking-[0.16em]"
	>
		Enemies
	</p>
</div>
