<script lang="ts">
	import { _ } from 'svelte-i18n';
	import Button from './Button.svelte';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import { navLinks } from '$lib/data/nav';
	import { site } from '$lib/data/site';
	import { buildWhatsAppUrl } from '$lib/utils/whatsapp';
	import type { Locale } from '$lib/types';

	let { lang }: { lang: Locale } = $props();

	let open = $state(false);

	const wa = $derived(buildWhatsAppUrl(site.whatsappPhone, $_('whatsapp.defaultMessage')));
	const homeHref = $derived(lang === 'pt' ? '/' : `/${lang}`);
</script>

<header class="sticky top-0 z-50 border-b border-charcoal/10 bg-white/90 backdrop-blur">
	<nav class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
		<a href={homeHref} class="flex items-center gap-2">
			<span class="text-2xl">🎣</span>
			<span class="font-display text-lg text-brand">{$_('nav.brand')}</span>
		</a>

		<ul class="hidden items-center gap-6 md:flex">
			{#each navLinks as link (link.href)}
				<li>
					<a
						href={link.href}
						class="text-sm font-medium text-charcoal/70 transition-colors hover:text-brand"
					>
						{$_(link.i18nKey)}
					</a>
				</li>
			{/each}
		</ul>

		<div class="hidden items-center gap-4 md:flex">
			<LanguageSwitcher current={lang} />
			<Button href={wa} external ariaLabel={$_('nav.reserve')}>{$_('nav.reserve')}</Button>
		</div>

		<button
			type="button"
			class="text-charcoal md:hidden"
			aria-label="Menu"
			aria-expanded={open}
			onclick={() => (open = !open)}
		>
			<span class="text-2xl">{open ? '✕' : '☰'}</span>
		</button>
	</nav>

	{#if open}
		<div class="border-t border-charcoal/10 bg-white px-4 py-4 md:hidden">
			<ul class="flex flex-col gap-3">
				{#each navLinks as link (link.href)}
					<li>
						<a
							href={link.href}
							class="block text-sm font-medium text-charcoal/80"
							onclick={() => (open = false)}
						>
							{$_(link.i18nKey)}
						</a>
					</li>
				{/each}
			</ul>
			<div class="mt-4 flex items-center justify-between">
				<LanguageSwitcher current={lang} />
				<Button href={wa} external>{$_('nav.reserve')}</Button>
			</div>
		</div>
	{/if}
</header>
