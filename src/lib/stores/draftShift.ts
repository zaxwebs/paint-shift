import { browser } from '$app/environment';
import { writable } from 'svelte/store';
import type { DraftShift, SavedShift, ShiftSliders } from '$lib/types/paint-shift';
import { getDeltaOklab, getObservedFromSliders, normalizeHex } from '$lib/utils/color';
import { DRAFT_SHIFT_KEY, loadJson, saveJson } from '$lib/utils/storage';

const DEFAULT_KNOWN_HEX = '#D8C7A3';
const neutralSliders: ShiftSliders = { light: 0, warmth: 0, color: 0 };

function makeDraft(knownHex = DEFAULT_KNOWN_HEX, observedHex = knownHex): DraftShift {
	return {
		knownHex,
		observedHex,
		deltaOklab: getDeltaOklab(knownHex, observedHex),
		sliders: { ...neutralSliders },
		updatedAt: new Date().toISOString()
	};
}

export const draftShift = writable<DraftShift>(loadJson(DRAFT_SHIFT_KEY, makeDraft()));

if (browser) {
	draftShift.subscribe((value) => saveJson(DRAFT_SHIFT_KEY, value));
}

export function updateDraftKnown(hex: string) {
	const normalized = normalizeHex(hex);
	if (!normalized) return;

	draftShift.update((draft) => {
		const observedHex = getObservedFromSliders(normalized, draft.sliders);

		return {
			...draft,
			knownHex: normalized,
			observedHex,
			deltaOklab: getDeltaOklab(normalized, observedHex),
			updatedAt: new Date().toISOString()
		};
	});
}

export function updateDraftObserved(hex: string) {
	const normalized = normalizeHex(hex);
	if (!normalized) return;

	draftShift.update((draft) => ({
		...draft,
		observedHex: normalized,
		deltaOklab: getDeltaOklab(draft.knownHex, normalized),
		updatedAt: new Date().toISOString()
	}));
}

export function updateDraftSlider(key: keyof ShiftSliders, value: number) {
	draftShift.update((draft) => {
		const sliders = { ...draft.sliders, [key]: value };
		const observedHex = getObservedFromSliders(draft.knownHex, sliders);

		return {
			...draft,
			sliders,
			observedHex,
			deltaOklab: getDeltaOklab(draft.knownHex, observedHex),
			updatedAt: new Date().toISOString()
		};
	});
}

export function resetDraftAdjustment() {
	draftShift.update((draft) => ({
		...draft,
		observedHex: draft.knownHex,
		deltaOklab: getDeltaOklab(draft.knownHex, draft.knownHex),
		sliders: { ...neutralSliders },
		updatedAt: new Date().toISOString()
	}));
}

export function copyShiftToDraft(shift: SavedShift) {
	draftShift.set({
		knownHex: shift.knownHex,
		observedHex: shift.observedHex,
		deltaOklab: shift.deltaOklab,
		sliders: { ...neutralSliders },
		updatedAt: new Date().toISOString()
	});
}
