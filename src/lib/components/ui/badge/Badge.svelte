<script lang="ts">
	import { cn } from '$lib/utils/cn';

	let {
		class: className = '',
		children
	}: {
		class?: string;
		children?: import('svelte').Snippet;
	} = $props();
</script>

<span
	class={cn(
		'inline-flex min-h-6 items-center rounded-full bg-[#e2e8f0] px-2.5 text-xs font-semibold text-[#334155]',
		className
	)}
>
	{@render children?.()}
</span>
