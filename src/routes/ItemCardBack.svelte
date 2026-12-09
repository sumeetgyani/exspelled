<div class="relative card-item h-full w-full overflow-hidden leather">
	<div class="pointer-events-none absolute inset-[5px] rounded-[9px] border border-gilt/80"></div>
	<div class="pointer-events-none absolute inset-[8px] rounded-[6px] border border-gilt/40"></div>

	<svg
		viewBox="0 0 191 272"
		class="absolute inset-0 h-full w-full"
		fill="none"
		stroke="currentColor"
		stroke-width="1.2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<defs>
			<filter id="item-back-wobble">
				<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="8" />
				<feDisplacementMap in="SourceGraphic" scale="2" />
			</filter>
		</defs>
		<g filter="url(#item-back-wobble)">
			<!-- corner flourishes -->
			{#each [[1, 1], [-1, 1], [1, -1], [-1, -1]] as [sx, sy]}
				<g transform="translate(95.5 136) scale({sx} {sy}) translate(-95.5 -136)">
					<path d="M16 40C16 26 26 16 40 16M16 52C22 34 34 22 52 16" stroke-width="0.9" />
					<path d="M22 22l7 7M29 22l-7 7" stroke-width="0.9" />
				</g>
			{/each}

			<!-- lozenge -->
			<path d="M95.5 44L157 128L95.5 212L34 128Z" />
			<path d="M95.5 54L150 128L95.5 202L41 128Z" stroke-width="0.7" opacity="0.7" />
			<path d="M20 128h8M163 128h8M95.5 24v10M91.5 29h8" stroke-width="0.9" />

			<g transform="translate(0 -8)">
				<!-- satchel -->
				<path
					d="M78 118C66 128 60 146 64 160C67 171 80 175 95.5 175C111 175 124 171 127 160C131 146 125 128 113 118Z"
					fill="rgb(217 164 65 / 0.12)"
				/>
				<path d="M79 118C84 114 88 110 86 103C92 106 99 106 105 103C103 110 107 114 112 118" />
				<path d="M77 118.500Q95.5 124 114 118.5" stroke-width="2" />
				<path
					d="M101 121C108 126 112 132 108 138M104 121.500C114 124 119 130 117 136"
					stroke-width="0.9"
				/>
				<path
					d="M72 150C74 160 82 166 92 167M118 142C120 150 118 158 112 163M70 140l3-6M76 158l4 3"
					stroke-width="0.8"
				/>
				<!-- star on the satchel -->
				<path
					d="M95.5 134Q95.5 146 107.5 146Q95.5 146 95.5 158Q95.5 146 83.5 146Q95.5 146 95.5 134Z"
					fill="currentColor"
					stroke-width="0.6"
				/>
				<!-- sparks -->
				<path
					d="M95.5 84v8M91.5 88h8M62 104l4 4M129 104l-4 4M60 176l4-3M131 176l-4-3"
					stroke-width="0.9"
				/>
			</g>
		</g>
	</svg>

	<p
		class="absolute inset-x-0 bottom-[26px] text-center font-display text-[15px] leading-none tracking-[0.18em]"
	>
		Items
	</p>
</div>
