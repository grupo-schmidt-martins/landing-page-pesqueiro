<script lang="ts">
	import { _ } from 'svelte-i18n';
	import Button from './Button.svelte';
	import { packages } from '$lib/data/packages';
	import { site } from '$lib/data/site';
	import { formatPrice } from '$lib/utils/formatPrice';
	import { buildWhatsAppUrl } from '$lib/utils/whatsapp';
	import type { Locale } from '$lib/types';

	let { lang }: { lang: Locale } = $props();

	const wa = $derived(buildWhatsAppUrl(site.whatsappPhone, $_('whatsapp.defaultMessage')));
</script>

<section id="pacotes" class="bg-sand py-20">
	<div class="mx-auto max-w-6xl px-4">
		<div class="mx-auto max-w-2xl text-center">
			<h2 class="font-display text-3xl text-charcoal uppercase sm:text-4xl">
				{$_('packages.title')}
			</h2>
			<p class="mt-3 text-charcoal/70">{$_('packages.subtitle')}</p>
		</div>

		<div class="mt-12 grid gap-6 lg:grid-cols-3">
			{#each packages as pkg (pkg.id)}
				<article
					class="relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 {pkg.highlighted
						? 'ring-2 ring-brand shadow-xl lg:-translate-y-3'
						: 'ring-charcoal/10'}"
				>
					{#if pkg.highlighted}
						<span
							class="absolute top-4 right-4 z-10 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white uppercase"
						>
							{$_('packages.popular')}
						</span>
					{/if}
					<img src={pkg.image} alt="" loading="lazy" class="h-44 w-full object-cover" />
					<div class="flex flex-1 flex-col p-6">
						<h3 class="text-xl font-bold text-charcoal">
							{$_(`packages.items.${pkg.id}.name`)}
						</h3>
						<p class="mt-2 flex-1 text-sm text-charcoal/70">
							{$_(`packages.items.${pkg.id}.desc`)}
						</p>
						<p class="mt-5 flex items-baseline gap-1">
							<span class="font-display text-3xl text-brand">
								{formatPrice(pkg.priceBRL, lang)}
							</span>
							<span class="text-sm text-charcoal/60">
								{$_(`packages.items.${pkg.id}.unit`)}
							</span>
						</p>
						<div class="mt-5">
							<Button
								href={wa}
								external
								variant={pkg.highlighted ? 'primary' : 'secondary'}
							>
								{$_('packages.cta')}
							</Button>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
