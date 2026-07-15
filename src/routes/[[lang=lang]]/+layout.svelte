<script lang="ts">
	import { page } from '$app/state';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { localizePath } from '$lib/utils/localizePath';
	import { LOCALES, type Locale } from '$lib/types';

	let { data, children } = $props();

	const hrefLang = (loc: Locale): string => localizePath(page.url.pathname, loc);
</script>

<svelte:head>
	{#each LOCALES as loc (loc)}
		<link rel="alternate" hreflang={loc} href={hrefLang(loc)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={hrefLang('pt')} />
</svelte:head>

<Nav lang={data.lang} />
{@render children()}
<Footer lang={data.lang} />
