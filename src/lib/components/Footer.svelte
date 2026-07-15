<script lang="ts">
	import { _ } from 'svelte-i18n';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import { navLinks } from '$lib/data/nav';
	import { site } from '$lib/data/site';
	import type { Locale } from '$lib/types';

	let { lang }: { lang: Locale } = $props();

	const year = new Date().getFullYear();
</script>

<footer class="bg-black py-14 text-white/70">
	<div class="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 lg:grid-cols-4">
		<div class="lg:col-span-2">
			<div class="flex items-center gap-2">
				<span class="text-2xl">🎣</span>
				<span class="font-display text-lg text-white">{$_('nav.brand')}</span>
			</div>
			<p class="mt-4 max-w-sm text-sm">{$_('footer.tagline')}</p>
		</div>

		<nav>
			<h3 class="text-sm font-bold text-white uppercase">{$_('footer.navLabel')}</h3>
			<ul class="mt-4 space-y-2 text-sm">
				{#each navLinks as link (link.href)}
					<li><a href={link.href} class="hover:text-white">{$_(link.i18nKey)}</a></li>
				{/each}
			</ul>
		</nav>

		<div>
			<h3 class="text-sm font-bold text-white uppercase">{$_('footer.followLabel')}</h3>
			<ul class="mt-4 space-y-2 text-sm">
				<li><a href={site.instagram} class="hover:text-white" rel="noopener">Instagram</a></li>
				<li><a href={site.facebook} class="hover:text-white" rel="noopener">Facebook</a></li>
				<li>{site.displayPhone}</li>
			</ul>
			<div class="mt-5"><LanguageSwitcher current={lang} tone="dark" /></div>
		</div>
	</div>

	<div class="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs">
		<p>© {year} {$_('nav.brand')}. {$_('footer.rights')}</p>
		<p class="mt-1 text-white/40">{$_('footer.disclaimer')}</p>
	</div>
</footer>
