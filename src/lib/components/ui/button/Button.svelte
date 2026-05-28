<script lang="ts">
	import { cn } from '$lib/utils/cn';

	type Variant = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
	type Size = 'default' | 'sm' | 'icon';

	let {
		variant = 'default',
		size = 'default',
		class: className = '',
		children,
		...rest
	}: {
		variant?: Variant;
		size?: Size;
		class?: string;
		children?: import('svelte').Snippet;
		[key: string]: unknown;
	} = $props();

	const variants: Record<Variant, string> = {
		default: 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm hover:bg-[#254b41]',
		secondary: 'bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[#ddc9af]',
		outline: 'border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)]',
		ghost: 'text-[var(--foreground)] hover:bg-[var(--muted)]',
		destructive:
			'bg-[var(--destructive)] text-[var(--destructive-foreground)] shadow-sm hover:bg-[#842626]'
	};

	const sizes: Record<Size, string> = {
		default: 'min-h-11 px-4 py-2 text-sm',
		sm: 'min-h-10 px-3 py-2 text-sm',
		icon: 'h-11 w-11 p-0'
	};
</script>

<button
	class={cn(
		'inline-flex items-center justify-center gap-2 rounded-[var(--radius)] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-50',
		variants[variant],
		sizes[size],
		className
	)}
	{...rest}
>
	{@render children?.()}
</button>
