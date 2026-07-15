<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { setupI18n } from '$lib/i18n';

	// Garante o i18n inicializado também na hidratação do client.
	setupI18n();

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
