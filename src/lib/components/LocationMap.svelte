<script lang="ts">
	import { _ } from 'svelte-i18n';
	import Button from './Button.svelte';
	import { site } from '$lib/data/site';
</script>

<section id="contato" class="bg-charcoal py-20 text-white">
	<div class="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
		<div>
			<h2 class="font-display text-3xl uppercase sm:text-4xl">{$_('location.title')}</h2>
			<p class="mt-3 text-white/70">{$_('location.subtitle')}</p>

			<dl class="mt-8 space-y-6">
				<div>
					<dt class="text-sm font-bold text-ember uppercase">{$_('location.addressLabel')}</dt>
					<dd class="mt-1 text-white/85">
						{#each site.addressLines as line (line)}
							<span class="block">{line}</span>
						{/each}
					</dd>
				</div>
				<div>
					<dt class="text-sm font-bold text-ember uppercase">{$_('location.hoursLabel')}</dt>
					<dd class="mt-1 space-y-0.5 text-white/85">
						<span class="block">{$_('location.hours.weekdays')}</span>
						<span class="block">{$_('location.hours.weekend')}</span>
						<span class="block text-white/50">{$_('location.hours.closed')}</span>
					</dd>
				</div>
				<div class="flex flex-wrap gap-8">
					<div>
						<dt class="text-sm font-bold text-ember uppercase">{$_('location.phoneLabel')}</dt>
						<dd class="mt-1 text-white/85">{site.displayPhone}</dd>
					</div>
					<div>
						<dt class="text-sm font-bold text-ember uppercase">{$_('location.emailLabel')}</dt>
						<dd class="mt-1 text-white/85">{site.email}</dd>
					</div>
				</div>
			</dl>

			<div class="mt-8">
				<Button href={site.mapLinkUrl} external variant="primary">
					{$_('location.directions')}
				</Button>
			</div>
		</div>

		<div class="overflow-hidden rounded-2xl ring-1 ring-white/15">
			<iframe
				title={$_('location.title')}
				src={site.mapEmbedUrl}
				class="h-full min-h-[360px] w-full"
				loading="lazy"
				referrerpolicy="no-referrer-when-downgrade"
			></iframe>
		</div>
	</div>
</section>
