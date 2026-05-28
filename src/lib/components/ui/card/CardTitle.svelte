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

<h2 class={cn('text-lg font-semibold tracking-normal', className)}>
	{@render children?.()}
</h2>
