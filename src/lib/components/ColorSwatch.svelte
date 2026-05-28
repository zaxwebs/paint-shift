<script lang="ts">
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

	const textColor = $derived(getReadableTextColor(hex));
</script>

<div
	class={cn(
		'grid w-full content-end rounded-[var(--radius)] border border-black/10 p-4 shadow-inner',
		large ? 'min-h-40' : 'min-h-28',
		className
	)}
	style={`background-color: ${hex}; color: ${textColor};`}
>
	{#if label}
		<span class="text-sm font-semibold">{label}</span>
	{/if}
	<span class="mt-1 font-mono text-sm font-bold">{hex}</span>
</div>
