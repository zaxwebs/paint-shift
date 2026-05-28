<script lang="ts">
	import { cn } from '$lib/utils/cn';

	let {
		class: className = '',
		children,
		...rest
	}: {
		class?: string;
		children?: import('svelte').Snippet;
		[key: string]: unknown;
	} = $props();
</script>

<label class={cn('text-sm font-semibold leading-none', className)} {...rest}>
	{@render children?.()}
</label>
