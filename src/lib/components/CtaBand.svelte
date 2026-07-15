<script lang="ts">
	import { _ } from 'svelte-i18n';
	import Button from './Button.svelte';
	import { site } from '$lib/data/site';
	import { buildWhatsAppUrl } from '$lib/utils/whatsapp';

	const wa = $derived(buildWhatsAppUrl(site.whatsappPhone, $_('whatsapp.defaultMessage')));
</script>

<section class="bg-brand py-16 text-white">
	<div class="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center">
		<h2 class="font-display text-3xl uppercase sm:text-4xl">{$_('cta.title')}</h2>
		<p class="max-w-xl text-white/85">{$_('cta.subtitle')}</p>
		<Button href={wa} external variant="secondary" size="lg">{$_('cta.button')}</Button>
	</div>
</section>
