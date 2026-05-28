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
		'inline-flex min-h-6 items-center rounded-full bg-[#dbe9e3] px-2.5 text-xs font-semibold text-[#224a40]',
		className
	)}
>
	{@render children?.()}
</span>
