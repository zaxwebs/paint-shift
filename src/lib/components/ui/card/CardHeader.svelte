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

<div class={cn('grid gap-1.5 p-4 pb-2', className)}>
	{@render children?.()}
</div>
