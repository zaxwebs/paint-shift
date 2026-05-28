<script lang="ts">
	import Copy from '@lucide/svelte/icons/copy';
	import Eye from '@lucide/svelte/icons/eye';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import ConfirmDialog from '$lib/components/ConfirmDialog.svelte';
	import { Badge } from '$lib/components/ui/badge';
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent } from '$lib/components/ui/card';
	import { activeShift } from '$lib/stores/activeShift';
	import { copyShiftToDraft } from '$lib/stores/draftShift';
	import { deleteSavedShift, savedShifts, useSavedShift } from '$lib/stores/savedShifts';

	const shiftId = $derived(page.params.id);
	const shift = $derived($savedShifts.find((savedShift) => savedShift.id === shiftId));
	const isActive = $derived($activeShift.source === 'saved' && $activeShift.savedShiftId === shiftId);
	let deleteOpen = $state(false);

	function previewThisShift() {
		if (!shift) return;

		useSavedShift(shift.id);
		goto(resolve('/preview'));
	}

	function duplicateAndEdit() {
		if (!shift) return;

		copyShiftToDraft(shift);
		goto(resolve('/shifts/create'));
	}
</script>

{#if shift}
	<div class="page-stack">
		<div>
			<p class="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
				Shift detail
			</p>
			<div class="mt-1 flex items-start justify-between gap-3">
				<div>
					<h1 class="font-mono text-xl font-black tracking-normal">
						{shift.knownHex} -&gt; {shift.observedHex}
					</h1>
					<p class="mt-1 text-sm capitalize text-[var(--muted-foreground)]">{shift.summary}</p>
				</div>
				{#if isActive}
					<Badge>Active</Badge>
				{/if}
			</div>
		</div>

		<Card>
			<CardContent class="grid gap-4">
				<div class="section-stack">
					<p class="text-sm font-semibold">Color I picked</p>
					<ColorSwatch hex={shift.knownHex} large />
				</div>
				<div class="section-stack">
					<p class="text-sm font-semibold">Color it became</p>
					<ColorSwatch hex={shift.observedHex} large />
				</div>
			</CardContent>
		</Card>

		<div class="grid gap-3">
			<Button onclick={previewThisShift}>
				<Eye size={18} aria-hidden="true" />
				Preview with this shift
			</Button>
			<Button variant="secondary" onclick={duplicateAndEdit}>
				<Copy size={18} aria-hidden="true" />
				Duplicate and edit
			</Button>
			<Button variant="outline" onclick={() => (deleteOpen = true)}>
				<Trash2 size={18} aria-hidden="true" />
				Delete
			</Button>
		</div>
	</div>
{:else}
	<Card>
		<CardContent class="grid gap-4 py-8 text-center">
			<div>
				<h1 class="text-2xl font-black tracking-normal">Shift not found.</h1>
				<p class="mt-2 text-[var(--muted-foreground)]">It may have been deleted from this browser.</p>
			</div>
			<Button onclick={() => goto(resolve('/shifts'))}>Back to shifts</Button>
		</CardContent>
	</Card>
{/if}

<ConfirmDialog
	open={deleteOpen}
	title="Delete this shift?"
	body={shift ? `${shift.knownHex} -> ${shift.observedHex} will be removed from this browser.` : ''}
	onCancel={() => (deleteOpen = false)}
	onConfirm={() => {
		if (shift) deleteSavedShift(shift.id);
		deleteOpen = false;
		goto(resolve('/shifts'));
	}}
/>
