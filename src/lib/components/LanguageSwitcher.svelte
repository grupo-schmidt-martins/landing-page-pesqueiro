<script lang="ts">
	import { page } from '$app/state';
	import { localizePath } from '$lib/utils/localizePath';
	import { LOCALES, type Locale } from '$lib/types';

	let { current, tone = 'light' }: { current: Locale; tone?: 'light' | 'dark' } = $props();

	const labels: Record<Locale, string> = { pt: 'PT', en: 'EN', es: 'ES' };

	// `light` = sobre fundo claro (nav); `dark` = sobre fundo escuro (footer).
	const idle = $derived(
		tone === 'light' ? 'text-charcoal/60 hover:text-charcoal' : 'text-white/60 hover:text-white'
	);
	const activeCls = $derived(tone === 'light' ? 'bg-brand text-white' : 'bg-white text-charcoal');
</script>

<div class="flex items-center gap-1" role="group" aria-label="Idioma">
	{#each LOCALES as loc (loc)}
		<a
			href={localizePath(page.url.pathname, loc)}
			class="rounded-full px-2.5 py-1 text-xs font-bold uppercase transition-colors {loc ===
			current
				? activeCls
				: idle}"
			aria-current={loc === current ? 'page' : undefined}
			data-sveltekit-noscroll
		>
			{labels[loc]}
		</a>
	{/each}
</div>
