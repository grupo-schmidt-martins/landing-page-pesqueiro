<script lang="ts">
	import { _ } from 'svelte-i18n';
	import Button from './Button.svelte';
	import { site } from '$lib/data/site';
	import { buildWhatsAppUrl } from '$lib/utils/whatsapp';

	const wa = $derived(buildWhatsAppUrl(site.whatsappPhone, $_('whatsapp.defaultMessage')));
	const heroImg =
		'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1600&q=80';
</script>

<section id="inicio" class="relative isolate flex min-h-[92vh] items-center overflow-hidden">
	<img
		src={heroImg}
		alt=""
		class="absolute inset-0 -z-10 h-full w-full object-cover"
		fetchpriority="high"
	/>
	<div class="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/20"></div>

	<div class="mx-auto w-full max-w-6xl px-4 py-20">
		<div class="max-w-2xl text-white">
			<span
				class="inline-flex rounded-full bg-brand px-4 py-1.5 text-xs font-bold tracking-wide uppercase"
			>
				{$_('hero.badge')}
			</span>
			<h1 class="font-display mt-6 text-4xl leading-[1.05] uppercase sm:text-6xl">
				{$_('hero.title')}
			</h1>
			<p class="mt-5 max-w-xl text-lg text-white/85">
				{$_('hero.subtitle')}
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<Button href={wa} external variant="primary" size="lg">
					{$_('hero.ctaReserve')}
				</Button>
				<Button href="#cardapio" variant="ghost" size="lg">
					{$_('hero.ctaMenu')}
				</Button>
			</div>
		</div>
	</div>
</section>
