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

<section
	class={cn(
		'rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-sm',
		className
	)}
	{...rest}
>
	{@render children?.()}
</section>
