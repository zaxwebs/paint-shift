<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils/cn';

	export type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
	export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';

	const variants: Record<ButtonVariant, string> = {
		default: 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm hover:bg-[#1e293b]',
		secondary: 'bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[#e2e8f0]',
		outline: 'border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--muted)]',
		ghost: 'text-[var(--foreground)] hover:bg-[var(--muted)]',
		destructive:
			'bg-[var(--destructive)] text-[var(--destructive-foreground)] shadow-sm hover:bg-[#b91c1c]',
		link: 'text-[var(--primary)] underline-offset-4 hover:underline'
	};

	const sizes: Record<ButtonSize, string> = {
		default: 'min-h-11 px-4 py-2 text-sm',
		sm: 'min-h-10 px-3 py-2 text-sm',
		lg: 'min-h-12 px-5 py-3 text-base',
		icon: 'h-11 w-11 p-0',
		'icon-sm': 'h-9 w-9 p-0',
		'icon-lg': 'h-12 w-12 p-0'
	};

	export function buttonVariants({
		variant = 'default',
		size = 'default',
		class: className = ''
	}: {
		variant?: ButtonVariant;
		size?: ButtonSize;
		class?: string;
	} = {}) {
		return cn(
			'inline-flex items-center justify-center gap-2 rounded-[var(--radius)] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-50',
			variants[variant],
			sizes[size],
			className
		);
	}

	export type ButtonProps = {
		variant?: ButtonVariant;
		size?: ButtonSize;
		class?: string;
		children?: Snippet;
		ref?: HTMLButtonElement | null;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		[key: string]: unknown;
	};
</script>

<script lang="ts">
	let {
		variant = 'default',
		size = 'default',
		class: className = '',
		children,
		ref = $bindable(null),
		type = 'button',
		disabled,
		...rest
	}: ButtonProps = $props();
</script>

<button
	bind:this={ref}
	class={buttonVariants({ variant, size, class: className })}
	{type}
	{disabled}
	{...rest}
>
	{@render children?.()}
</button>
