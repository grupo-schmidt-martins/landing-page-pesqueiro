<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { attractions } from '$lib/data/attractions';
</script>

<section id="atracoes" class="py-20">
	<div class="mx-auto max-w-6xl px-4">
		<div class="max-w-2xl">
			<h2 class="font-display text-3xl text-charcoal uppercase sm:text-4xl">
				{$_('attractions.title')}
			</h2>
			<p class="mt-3 text-charcoal/70">{$_('attractions.subtitle')}</p>
		</div>

		<div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
			{#each attractions as item (item.id)}
				<article class="group overflow-hidden rounded-2xl ring-1 ring-charcoal/10">
					<div class="relative h-52 overflow-hidden">
						<img
							src={item.image}
							alt={$_(`attractions.items.${item.id}.title`)}
							loading="lazy"
							class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
						/>
						<span class="absolute top-3 left-3 text-3xl drop-shadow">{item.icon}</span>
					</div>
					<div class="bg-white p-5">
						<h3 class="text-lg font-bold text-charcoal">
							{$_(`attractions.items.${item.id}.title`)}
						</h3>
						<p class="mt-2 text-sm text-charcoal/70">
							{$_(`attractions.items.${item.id}.desc`)}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
