<script lang="ts">
	import Plus from '@lucide/svelte/icons/plus';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';
	import ShiftCard from '$lib/components/ShiftCard.svelte';
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent } from '$lib/components/ui/card';
	import { activeShift } from '$lib/stores/activeShift';
	import { deleteSavedShift, savedShifts, useSavedShift } from '$lib/stores/savedShifts';
	import type { SavedShift } from '$lib/types/paint-shift';

	let shiftToDelete = $state<SavedShift | null>(null);

	const sortedShifts = $derived(
		[...$savedShifts].sort((a, b) => {
			const aDate = a.lastUsedAt ?? a.updatedAt;
			const bDate = b.lastUsedAt ?? b.updatedAt;

			return bDate.localeCompare(aDate);
		})
	);

	function previewShift(id: string) {
		useSavedShift(id);
		goto(resolve('/preview'));
	}

	function isActive(id: string) {
		return $activeShift.source === 'saved' && $activeShift.savedShiftId === id;
	}
</script>

<div class="page-stack">
	{#if sortedShifts.length === 0}
		<Card>
			<CardContent class="grid gap-4 py-8 text-center">
				<div>
					<h1 class="text-2xl font-black tracking-normal">No shifts yet.</h1>
					<p class="mt-2 leading-6 text-[var(--muted-foreground)]">
						Create your first shift by matching a color you picked to how it looked on your wall.
					</p>
				</div>
				<Button onclick={() => goto(resolve('/shifts/create'))}>
					<Plus size={18} aria-hidden="true" />
					Create shift
				</Button>
			</CardContent>
		</Card>
	{:else}
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
					Your shifts
				</p>
				<h1 class="mt-1 text-2xl font-black tracking-normal">Choose a saved shift</h1>
			</div>
			<Button size="icon" aria-label="Create shift" onclick={() => goto(resolve('/shifts/create'))}>
				<Plus size={20} aria-hidden="true" />
			</Button>
		</div>

		<div class="grid gap-3">
			{#each sortedShifts as shift (shift.id)}
				<ShiftCard
					{shift}
					active={isActive(shift.id)}
					onPreview={() => previewShift(shift.id)}
					onDetails={() => goto(resolve('/shifts/[id]', { id: shift.id }))}
					onDelete={() => (shiftToDelete = shift)}
				/>
			{/each}
		</div>

		<Button class="w-full" variant="secondary" onclick={() => goto(resolve('/shifts/create'))}>
			<Plus size={18} aria-hidden="true" />
			Create shift
		</Button>
	{/if}
</div>

<ConfirmDialog
	open={shiftToDelete !== null}
	title="Delete this shift?"
	body={shiftToDelete
		? `${shiftToDelete.knownHex} -> ${shiftToDelete.observedHex} will be removed from this browser.`
		: ''}
	onCancel={() => (shiftToDelete = null)}
	onConfirm={() => {
		if (shiftToDelete) deleteSavedShift(shiftToDelete.id);
		shiftToDelete = null;
	}}
/>
