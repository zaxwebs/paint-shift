<script lang="ts">
	import Plus from '@lucide/svelte/icons/plus';
	import Shuffle from '@lucide/svelte/icons/shuffle';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import ActiveShiftSummary from '$lib/components/ActiveShiftSummary.svelte';
	import ColorField from '$lib/components/ColorField.svelte';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import Disclaimer from '$lib/components/Disclaimer.svelte';
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent } from '$lib/components/ui/card';
	import { activeShift } from '$lib/stores/activeShift';
	import { updateCandidateHex, previewState } from '$lib/stores/previewState';
	import { savedShifts } from '$lib/stores/savedShifts';
	import { applyDeltaToHex } from '$lib/utils/color';

	const shift = $derived(
		$activeShift.source === 'saved'
			? $savedShifts.find((savedShift) => savedShift.id === $activeShift.savedShiftId)
			: undefined
	);
	const previewHex = $derived(
		shift ? applyDeltaToHex($previewState.candidateHex, shift.deltaOklab) : $previewState.candidateHex
	);
</script>

{#if shift}
	<div class="page-stack">
		<div>
			<p class="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
				Preview a color
			</p>
			<h1 class="mt-1 text-2xl font-black tracking-normal">What it may become</h1>
		</div>

		<ActiveShiftSummary {shift} />

		<Card>
			<CardContent class="grid gap-5">
				<ColorField
					id="candidate"
					label="Color I want"
					value={$previewState.candidateHex}
					savedColorPicker
					onValueChange={updateCandidateHex}
				/>

				<div class="section-stack">
					<p class="text-sm font-semibold">What it may become</p>
					<ColorSwatch hex={previewHex} large />
				</div>
			</CardContent>
		</Card>

		<div class="grid grid-cols-2 gap-3">
			<Button variant="outline" onclick={() => goto(resolve('/shifts'))}>
				<Shuffle size={17} aria-hidden="true" />
				Change shift
			</Button>
			<Button variant="secondary" onclick={() => goto(resolve('/shifts/create'))}>
				<Plus size={17} aria-hidden="true" />
				Create new
			</Button>
		</div>

		<Disclaimer />
	</div>
{:else}
	<div class="page-stack">
		<Card>
			<CardContent class="grid gap-4 py-8 text-center">
				<div>
					<h1 class="text-2xl font-black tracking-normal">No shift selected.</h1>
					<p class="mt-2 leading-6 text-[var(--muted-foreground)]">
						Choose a saved shift first, or create a new one.
					</p>
				</div>
				<div class="grid gap-3">
					<Button onclick={() => goto(resolve('/shifts'))}>View shifts</Button>
					<Button variant="secondary" onclick={() => goto(resolve('/shifts/create'))}>Create shift</Button>
				</div>
			</CardContent>
		</Card>
	</div>
{/if}
