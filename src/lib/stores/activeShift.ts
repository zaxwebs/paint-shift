import { writable } from 'svelte/store';
import type { ActiveShift } from '$lib/types/paint-shift';
import { ACTIVE_SHIFT_KEY, loadJson, saveJson } from '$lib/utils/storage';
import { browser } from '$app/environment';

export const NO_ACTIVE_SHIFT: ActiveShift = { source: 'none' };

export const activeShift = writable<ActiveShift>(loadJson(ACTIVE_SHIFT_KEY, NO_ACTIVE_SHIFT));

if (browser) {
	activeShift.subscribe((value) => saveJson(ACTIVE_SHIFT_KEY, value));
}
