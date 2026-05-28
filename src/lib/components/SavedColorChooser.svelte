<script lang="ts">
	import Plus from '@lucide/svelte/icons/plus';
	import X from '@lucide/svelte/icons/x';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Dialog from '$lib/components/ui/dialog';
	import { Input } from '$lib/components/ui/input';
	import { savedColors, markSavedColorUsed } from '$lib/stores/savedColors';
	import type { SavedColor } from '$lib/types/paint-shift';

	let {
		open = false,
		onClose,
		onChoose
	}: {
		open: boolean;
		onClose: () => void;
		onChoose: (hex: string) => void;
	} = $props();

	let query = $state('');

	const filteredColors = $derived(
		[...$savedColors]
			.sort((a, b) => (b.lastUsedAt ?? b.updatedAt).localeCompare(a.lastUsedAt ?? a.updatedAt))
			.filter((color) => {
				const normalizedQuery = query.trim().toLowerCase();
				if (!normalizedQuery) return true;

				return (
					color.name.toLowerCase().includes(normalizedQuery) ||
					color.hex.toLowerCase().includes(normalizedQuery)
				);
			})
	);

	function chooseColor(color: SavedColor) {
		markSavedColorUsed(color.id);
		onChoose(color.hex);
		onClose();
	}

	function handleSearchInput(event: Event) {
		query = (event.currentTarget as HTMLInputElement).value;
	}
</script>

<Dialog.Root {open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
	<Dialog.Content
		class="max-h-[86vh] max-w-sm overflow-auto border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-xl"
		showCloseButton={false}
	>
		<Dialog.Header>
			<div class="flex items-start justify-between gap-3">
				<div class="grid gap-1">
					<Dialog.Title class="text-lg font-bold">Choose saved color</Dialog.Title>
					<Dialog.Description class="text-sm text-[var(--muted-foreground)]">
						Use a named color as a valid hex value.
					</Dialog.Description>
				</div>
				<Dialog.Close>
					{#snippet child({ props })}
						<Button variant="ghost" size="icon" aria-label="Close saved colors" {...props}>
							<X size={20} aria-hidden="true" />
						</Button>
					{/snippet}
				</Dialog.Close>
			</div>
		</Dialog.Header>

		<Input
			placeholder="Search colors"
			value={query}
			oninput={handleSearchInput}
		/>

		{#if filteredColors.length > 0}
			<div class="grid gap-2">
				{#each filteredColors as color (color.id)}
					<button
						type="button"
						class="grid grid-cols-[64px_1fr] items-center gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-white p-2 text-left"
						onclick={() => chooseColor(color)}
					>
						<ColorSwatch hex={color.hex} class="min-h-14" />
						<span class="min-w-0">
							<span class="block truncate text-sm font-bold">{color.name}</span>
							<span class="block font-mono text-xs text-[var(--muted-foreground)]">{color.hex}</span>
						</span>
					</button>
				{/each}
			</div>
		{:else}
			<div class="grid gap-3 rounded-[var(--radius)] border border-dashed border-[var(--border)] p-4 text-center">
				<p class="text-sm text-[var(--muted-foreground)]">No saved colors match.</p>
				<Button variant="secondary" onclick={() => goto(resolve('/colors'))}>
					<Plus size={17} aria-hidden="true" />
					Add colors
				</Button>
			</div>
		{/if}
	</Dialog.Content>
</Dialog.Root>
