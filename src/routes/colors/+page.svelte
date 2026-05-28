<script lang="ts">
	import Plus from '@lucide/svelte/icons/plus';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import Eye from '@lucide/svelte/icons/eye';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent } from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { addSavedColor, deleteSavedColor, markSavedColorUsed, savedColors } from '$lib/stores/savedColors';
	import { updateCandidateHex } from '$lib/stores/previewState';
	import { isValidHex, normalizeHex } from '$lib/utils/color';

	let name = $state('');
	let hex = $state('#94A3B8');

	const normalizedHex = $derived(normalizeHex(hex));
	const canSave = $derived(name.trim().length > 0 && normalizedHex !== null);
	const sortedColors = $derived(
		[...$savedColors].sort((a, b) => (b.lastUsedAt ?? b.updatedAt).localeCompare(a.lastUsedAt ?? a.updatedAt))
	);

	function addColor(event: SubmitEvent) {
		event.preventDefault();
		const savedColor = addSavedColor(name, hex);
		if (!savedColor) return;

		name = '';
		hex = savedColor.hex;
	}

	function handleHexInput(event: Event) {
		hex = (event.currentTarget as HTMLInputElement).value;
	}

	function handleNameInput(event: Event) {
		name = (event.currentTarget as HTMLInputElement).value;
	}

	function useInPreview(id: string, colorHex: string) {
		updateCandidateHex(colorHex);
		markSavedColorUsed(id);
		goto(resolve('/preview'));
	}
</script>

<div class="page-stack">
	<div>
		<p class="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">Colors</p>
		<h1 class="mt-1 text-2xl font-black tracking-normal">Saved colors</h1>
		<p class="mt-2 leading-6 text-[var(--muted-foreground)]">
			Save named hex colors, then choose them from Preview or when creating a shift.
		</p>
	</div>

	<Card>
		<CardContent>
			<form class="grid gap-4" onsubmit={addColor}>
				<div class="grid gap-2">
					<Label for="color-name">Name</Label>
					<Input id="color-name" placeholder="Cloud Cover" value={name} oninput={handleNameInput} />
				</div>
				<div class="grid gap-2">
					<Label for="color-hex">Hex</Label>
					<div class="grid grid-cols-[72px_1fr] gap-3">
						<label
							class="grid min-h-11 place-items-center rounded-[var(--radius)] border border-[var(--border)] bg-white"
							aria-label="Color picker"
						>
							<input
								type="color"
								class="h-9 w-14 cursor-pointer border-0 bg-transparent p-0"
								value={normalizedHex ?? '#94A3B8'}
								oninput={handleHexInput}
							/>
						</label>
						<Input
							id="color-hex"
							inputmode="text"
							autocomplete="off"
							spellcheck="false"
							aria-invalid={hex.length > 0 && !isValidHex(hex)}
							value={hex}
							oninput={handleHexInput}
						/>
					</div>
				</div>
				{#if hex.length > 0 && !isValidHex(hex)}
					<p class="text-sm font-medium text-[var(--destructive)]">Use a hex color like #94A3B8.</p>
				{/if}
				{#if normalizedHex}
					<ColorSwatch hex={normalizedHex} />
				{/if}
				<Button type="submit" disabled={!canSave}>
					<Plus size={18} aria-hidden="true" />
					Add color
				</Button>
			</form>
		</CardContent>
	</Card>

	{#if sortedColors.length > 0}
		<div class="grid gap-3">
			{#each sortedColors as color (color.id)}
				<Card>
					<CardContent class="grid gap-3">
						<div class="grid grid-cols-[96px_1fr] gap-3">
							<ColorSwatch hex={color.hex} class="min-h-20" />
							<div class="min-w-0">
								<h2 class="truncate text-base font-bold">{color.name}</h2>
								<p class="mt-1 font-mono text-sm text-[var(--muted-foreground)]">{color.hex}</p>
							</div>
						</div>
						<div class="grid grid-cols-[1fr_44px] gap-2">
							<Button variant="outline" onclick={() => useInPreview(color.id, color.hex)}>
								<Eye size={17} aria-hidden="true" />
								Use in preview
							</Button>
							<Button
								variant="ghost"
								size="icon"
								aria-label={`Delete ${color.name}`}
								onclick={() => deleteSavedColor(color.id)}
							>
								<Trash2 size={18} aria-hidden="true" />
							</Button>
						</div>
					</CardContent>
				</Card>
			{/each}
		</div>
	{:else}
		<Card>
			<CardContent class="grid gap-2 py-6 text-center">
				<h2 class="text-xl font-black tracking-normal">No saved colors yet.</h2>
				<p class="leading-6 text-[var(--muted-foreground)]">
					Add a color name and hex above. It will be available in color fields right away.
				</p>
			</CardContent>
		</Card>
	{/if}
</div>
