<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { galleryPhotos } from '$lib/data/gallery';
</script>

<section id="galeria" class="py-20">
	<div class="mx-auto max-w-6xl px-4">
		<div class="max-w-2xl">
			<h2 class="font-display text-3xl text-charcoal uppercase sm:text-4xl">
				{$_('gallery.title')}
			</h2>
			<p class="mt-3 text-charcoal/70">{$_('gallery.subtitle')}</p>
		</div>

		<div class="mt-10 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3">
			{#each galleryPhotos as photo, i (photo.id)}
				<figure
					class="overflow-hidden rounded-2xl ring-1 ring-charcoal/10 {i % 5 === 0
						? 'row-span-2'
						: ''}"
				>
					<img
						src={photo.src}
						alt={$_(photo.i18nAltKey)}
						loading="lazy"
						class="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
					/>
				</figure>
			{/each}
		</div>
	</div>
</section>
