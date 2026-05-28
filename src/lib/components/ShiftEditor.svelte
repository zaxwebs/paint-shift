<script lang="ts">
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import Save from '@lucide/svelte/icons/save';
	import Eye from '@lucide/svelte/icons/eye';
	import X from '@lucide/svelte/icons/x';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import ColorField from '$lib/components/ColorField.svelte';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import SliderControl from '$lib/components/SliderControl.svelte';
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent } from '$lib/components/ui/card';
	import {
		draftShift,
		resetDraftAdjustment,
		updateDraftKnown,
		updateDraftObserved,
		updateDraftSlider
	} from '$lib/stores/draftShift';
	import { createSavedShiftFromDraft } from '$lib/stores/savedShifts';

	function saveAndPreview() {
		createSavedShiftFromDraft();
		goto(resolve('/preview'));
	}

	function saveShift() {
		const shift = createSavedShiftFromDraft();
		goto(resolve('/shifts/[id]', { id: shift.id }));
	}
</script>

<div class="page-stack">
	<div>
		<p class="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">Create shift</p>
		<h1 class="mt-1 text-2xl font-black tracking-normal">Match what changed on your wall</h1>
	</div>

	<Card>
		<CardContent class="grid gap-5">
			<ColorField
				id="known"
				label="Color I picked"
				value={$draftShift.knownHex}
				savedColorPicker
				onValueChange={updateDraftKnown}
			/>

			<div class="section-stack">
				<ColorField
					id="observed"
					label="Color it became"
					value={$draftShift.observedHex}
					onValueChange={updateDraftObserved}
				/>
				<div>
					<p class="mb-2 text-sm font-semibold">Quick comparison</p>
					<div class="grid grid-cols-2 gap-2">
						<ColorSwatch hex={$draftShift.knownHex} label="Picked" />
						<ColorSwatch hex={$draftShift.observedHex} label="Became" />
					</div>
				</div>
			</div>
		</CardContent>
	</Card>

	<Card>
		<CardContent class="grid gap-5">
			<div>
				<h2 class="text-lg font-bold">Adjust the result</h2>
				<p class="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">
					Move the sliders until the second swatch looks closer to the wall.
				</p>
			</div>
			<SliderControl
				label="Light"
				left="Darker"
				right="Lighter"
				value={$draftShift.sliders.light}
				onValueChange={(value) => updateDraftSlider('light', value)}
			/>
			<SliderControl
				label="Warmth"
				left="Cooler"
				right="Warmer"
				value={$draftShift.sliders.warmth}
				onValueChange={(value) => updateDraftSlider('warmth', value)}
			/>
			<SliderControl
				label="Color"
				left="Duller"
				right="Richer"
				value={$draftShift.sliders.color}
				onValueChange={(value) => updateDraftSlider('color', value)}
			/>
		</CardContent>
	</Card>

	<div class="grid gap-3">
		<Button class="w-full" onclick={saveAndPreview}>
			<Eye size={18} aria-hidden="true" />
			Save and preview
		</Button>
		<Button class="w-full" variant="secondary" onclick={saveShift}>
			<Save size={18} aria-hidden="true" />
			Save shift
		</Button>
		<Button class="w-full" variant="outline" onclick={resetDraftAdjustment}>
			<RotateCcw size={18} aria-hidden="true" />
			Reset adjustment
		</Button>
		<Button class="w-full" variant="ghost" onclick={() => goto(resolve('/shifts'))}>
			<X size={18} aria-hidden="true" />
			Cancel
		</Button>
	</div>
</div>
