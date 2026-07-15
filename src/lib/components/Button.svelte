<script lang="ts">
	import type { Snippet } from 'svelte';

	type Variant = 'primary' | 'secondary' | 'ghost';
	type Size = 'md' | 'lg';

	let {
		href,
		variant = 'primary',
		size = 'md',
		external = false,
		ariaLabel,
		children
	}: {
		href?: string;
		variant?: Variant;
		size?: Size;
		external?: boolean;
		ariaLabel?: string;
		children: Snippet;
	} = $props();

	const base =
		'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2';

	const variants: Record<Variant, string> = {
		primary: 'bg-brand text-white hover:bg-brand-dark shadow-lg shadow-brand/25',
		secondary: 'bg-white text-charcoal ring-1 ring-charcoal/15 hover:ring-charcoal/40',
		ghost: 'bg-transparent text-white ring-2 ring-white/70 hover:bg-white/10'
	};

	const sizes: Record<Size, string> = {
		md: 'px-5 py-2.5 text-sm',
		lg: 'px-7 py-3.5 text-base'
	};

	const cls = $derived(`${base} ${variants[variant]} ${sizes[size]}`);
</script>

{#if href}
	<a
		{href}
		class={cls}
		aria-label={ariaLabel}
		target={external ? '_blank' : undefined}
		rel={external ? 'noopener noreferrer' : undefined}
	>
		{@render children()}
	</a>
{:else}
	<button type="button" class={cls} aria-label={ariaLabel}>
		{@render children()}
	</button>
{/if}
