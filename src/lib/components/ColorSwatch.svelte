<script lang="ts">
	import X from '@lucide/svelte/icons/x';
	import { getReadableTextColor } from '$lib/utils/color';
	import { cn } from '$lib/utils/cn';

	let {
		hex,
		label,
		large = false,
		class: className = ''
	}: {
		hex: string;
		label?: string;
		large?: boolean;
		class?: string;
	} = $props();

	let fullScreenOpen = $state(false);
	const textColor = $derived(getReadableTextColor(hex));

	function closeFullScreen() {
		fullScreenOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (fullScreenOpen && event.key === 'Escape') {
			closeFullScreen();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if large}
	<button
		type="button"
		class={cn(
			'grid w-full cursor-zoom-in content-end rounded-[var(--radius)] border border-black/10 p-4 text-left shadow-inner transition-transform active:scale-[0.99]',
			'min-h-40',
			className
		)}
		style={`background-color: ${hex}; color: ${textColor};`}
		aria-label={`Open ${label ?? hex} full screen`}
		onclick={() => (fullScreenOpen = true)}
	>
		{#if label}
			<span class="text-sm font-semibold">{label}</span>
		{/if}
		<span class="mt-1 font-mono text-sm font-bold">{hex}</span>
	</button>
{:else}
	<div
		class={cn(
			'grid w-full content-end rounded-[var(--radius)] border border-black/10 p-4 shadow-inner',
			'min-h-28',
			className
		)}
		style={`background-color: ${hex}; color: ${textColor};`}
	>
		{#if label}
			<span class="text-sm font-semibold">{label}</span>
		{/if}
		<span class="mt-1 font-mono text-sm font-bold">{hex}</span>
	</div>
{/if}

{#if fullScreenOpen}
	<div
		class="fixed inset-0 z-50 grid content-end p-6"
		style={`background-color: ${hex}; color: ${textColor};`}
		role="dialog"
		aria-modal="true"
		aria-label={`${label ?? 'Color'} full screen`}
	>
		<button
			type="button"
			class="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full border border-current/35 bg-white/20 shadow-lg backdrop-blur-sm transition-transform active:scale-95"
			aria-label="Close full screen color"
			onclick={closeFullScreen}
		>
			<X size={26} aria-hidden="true" />
		</button>
		<div class="pb-[env(safe-area-inset-bottom)]">
			{#if label}
				<p class="text-base font-semibold">{label}</p>
			{/if}
			<p class="mt-2 font-mono text-3xl font-black tracking-normal">{hex}</p>
		</div>
	</div>
{/if}
