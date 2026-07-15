<script lang="ts">
	import { _ } from 'svelte-i18n';
	import Hero from '$lib/components/Hero.svelte';
	import Features from '$lib/components/Features.svelte';
	import Attractions from '$lib/components/Attractions.svelte';
	import Menu from '$lib/components/Menu.svelte';
	import Gallery from '$lib/components/Gallery.svelte';
	import Packages from '$lib/components/Packages.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import LocationMap from '$lib/components/LocationMap.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{$_('nav.brand')} — {$_('hero.badge')}</title>
	<meta name="description" content={$_('hero.subtitle')} />
</svelte:head>

<main>
	<Hero />
	<Features />
	<Attractions />
	<Menu lang={data.lang} />
	<Gallery />
	<Packages lang={data.lang} />
	<Testimonials />
	<LocationMap />
	<CtaBand />
</main>
