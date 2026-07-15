<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { testimonials } from '$lib/data/testimonials';

	const stars = (rating: number): string => '★★★★★☆☆☆☆☆'.slice(5 - rating, 10 - rating);
</script>

<section class="py-20">
	<div class="mx-auto max-w-6xl px-4">
		<div class="mx-auto max-w-2xl text-center">
			<h2 class="font-display text-3xl text-charcoal uppercase sm:text-4xl">
				{$_('testimonials.title')}
			</h2>
			<p class="mt-3 text-charcoal/70">{$_('testimonials.subtitle')}</p>
		</div>

		<div class="mt-12 grid gap-6 md:grid-cols-3">
			{#each testimonials as t (t.id)}
				<figure class="flex flex-col rounded-2xl bg-sand p-6 ring-1 ring-charcoal/5">
					<div class="text-ember" aria-label={`${t.rating}/5`}>{stars(t.rating)}</div>
					<blockquote class="mt-3 flex-1 text-charcoal/80">
						“{$_(`testimonials.items.${t.id}.quote`)}”
					</blockquote>
					<figcaption class="mt-5 flex items-center gap-3">
						<img
							src={t.avatar}
							alt=""
							loading="lazy"
							class="h-11 w-11 rounded-full object-cover"
						/>
						<span class="font-semibold text-charcoal">
							{$_(`testimonials.items.${t.id}.name`)}
						</span>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>
