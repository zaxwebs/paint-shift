<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Palette from '@lucide/svelte/icons/palette';
	import Eye from '@lucide/svelte/icons/eye';
	import SwatchBook from '@lucide/svelte/icons/swatch-book';
	import { cn } from '$lib/utils/cn';

	const pathname = $derived(page.url.pathname);
	const shiftsActive = $derived(pathname === '/' || pathname.startsWith('/shifts'));
	const previewActive = $derived(pathname.startsWith('/preview'));
	const colorsActive = $derived(pathname.startsWith('/colors'));
</script>

<header class="mb-5 grid gap-4">
	<a href={resolve('/shifts')} class="flex min-h-11 items-center" aria-label="Paint Shift home">
		<span class="text-sm font-black uppercase tracking-[0.16em]">Paint Shift</span>
	</a>

	<nav class="grid grid-cols-3 gap-2 rounded-[var(--radius)] bg-[var(--muted)] p-1" aria-label="Main">
		<a
			class={cn(
				'flex min-h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors',
				shiftsActive ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)]'
			)}
			href={resolve('/shifts')}
			aria-current={shiftsActive ? 'page' : undefined}
		>
			<Palette size={17} aria-hidden="true" />
			Shifts
		</a>
		<a
			class={cn(
				'flex min-h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors',
				previewActive ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)]'
			)}
			href={resolve('/preview')}
			aria-current={previewActive ? 'page' : undefined}
		>
			<Eye size={17} aria-hidden="true" />
			Preview
		</a>
		<a
			class={cn(
				'flex min-h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors',
				colorsActive ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)]'
			)}
			href={resolve('/colors')}
			aria-current={colorsActive ? 'page' : undefined}
		>
			<SwatchBook size={17} aria-hidden="true" />
			Colors
		</a>
	</nav>
</header>
