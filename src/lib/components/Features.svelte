<script lang="ts">
	import { _ } from 'svelte-i18n';

	/** Faixa de diferenciais. `key` → `features.items.<key>.{title,desc}`. */
	const features: readonly { icon: string; key: string }[] = [
		{ icon: '🐟', key: 'lago' },
		{ icon: '🔥', key: 'peixe' },
		{ icon: '👨‍👩‍👧', key: 'familia' },
		{ icon: '🍢', key: 'brasa' }
	];
</script>

<section class="bg-sand py-16">
	<div class="mx-auto max-w-6xl px-4">
		<div class="mx-auto max-w-2xl text-center">
			<h2 class="font-display text-3xl text-charcoal uppercase sm:text-4xl">
				{$_('features.title')}
			</h2>
			<p class="mt-3 text-charcoal/70">{$_('features.subtitle')}</p>
		</div>

		<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each features as f (f.key)}
				<div
					class="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-charcoal/5 transition-shadow hover:shadow-md"
				>
					<div
						class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-3xl"
					>
						{f.icon}
					</div>
					<h3 class="mt-4 text-lg font-bold text-charcoal">
						{$_(`features.items.${f.key}.title`)}
					</h3>
					<p class="mt-2 text-sm text-charcoal/70">
						{$_(`features.items.${f.key}.desc`)}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>
