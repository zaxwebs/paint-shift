import { browser } from '$app/environment';
import { writable } from 'svelte/store';
import type { PreviewState } from '$lib/types/paint-shift';
import { normalizeHex } from '$lib/utils/color';
import { loadJson, PREVIEW_STATE_KEY, saveJson } from '$lib/utils/storage';

const DEFAULT_PREVIEW_STATE: PreviewState = {
	candidateHex: '#E4DED1',
	updatedAt: new Date().toISOString()
};

export const previewState = writable<PreviewState>(loadJson(PREVIEW_STATE_KEY, DEFAULT_PREVIEW_STATE));

if (browser) {
	previewState.subscribe((value) => saveJson(PREVIEW_STATE_KEY, value));
}

export function updateCandidateHex(hex: string) {
	const normalized = normalizeHex(hex);
	if (!normalized) return;

	previewState.set({
		candidateHex: normalized,
		updatedAt: new Date().toISOString()
	});
}
