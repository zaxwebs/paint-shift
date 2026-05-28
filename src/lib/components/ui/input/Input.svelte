<script lang="ts">
	import { cn } from '$lib/utils/cn';

	let {
		class: className = '',
		...rest
	}: {
		class?: string;
		[key: string]: unknown;
	} = $props();
</script>

<input
	class={cn(
		'flex min-h-11 w-full rounded-[var(--radius)] border border-[var(--input)] bg-white px-3 py-2 text-base text-[var(--foreground)] shadow-sm outline-none transition-colors placeholder:text-[var(--muted-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50',
		className
	)}
	{...rest}
/>
