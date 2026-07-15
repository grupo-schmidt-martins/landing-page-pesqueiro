<script lang="ts">
	import { _ } from 'svelte-i18n';
	import { menuItems } from '$lib/data/menu';
	import { formatPrice } from '$lib/utils/formatPrice';
	import type { Locale, MenuCategory } from '$lib/types';

	let { lang }: { lang: Locale } = $props();

	const categories: readonly MenuCategory[] = ['peixe', 'porcao', 'bebida'];
	const itemsIn = (cat: MenuCategory) => menuItems.filter((i) => i.category === cat);
</script>

<section id="cardapio" class="bg-charcoal py-20 text-white">
	<div class="mx-auto max-w-6xl px-4">
		<div class="max-w-2xl">
			<h2 class="font-display text-3xl uppercase sm:text-4xl">{$_('menu.title')}</h2>
			<p class="mt-3 text-white/70">{$_('menu.subtitle')}</p>
		</div>

		{#each categories as cat (cat)}
			<div class="mt-12">
				<h3 class="font-display text-xl text-ember uppercase">
					{$_(`menu.categories.${cat}`)}
				</h3>
				<div class="mt-5 grid gap-4 md:grid-cols-2">
					{#each itemsIn(cat) as item (item.id)}
						<div class="flex gap-4 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
							<img
								src={item.image}
								alt={$_(`${item.i18nKey}.name`)}
								loading="lazy"
								class="h-20 w-20 flex-none rounded-lg object-cover"
							/>
							<div class="min-w-0 flex-1">
								<div class="flex items-baseline justify-between gap-3">
									<h4 class="font-bold">{$_(`${item.i18nKey}.name`)}</h4>
									<span class="flex-none font-display text-ember">
										{formatPrice(item.priceBRL, lang)}
									</span>
								</div>
								<p class="mt-1 text-sm text-white/60">{$_(`${item.i18nKey}.desc`)}</p>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>
