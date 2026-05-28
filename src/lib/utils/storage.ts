import { browser } from '$app/environment';

export const DRAFT_SHIFT_KEY = 'paint-shift:draft-shift:v1';
export const SAVED_SHIFTS_KEY = 'paint-shift:saved-shifts:v1';
export const ACTIVE_SHIFT_KEY = 'paint-shift:active-shift:v1';
export const PREVIEW_STATE_KEY = 'paint-shift:preview-state:v1';
export const SAVED_COLORS_KEY = 'paint-shift:saved-colors:v1';

export function loadJson<T>(key: string, fallback: T): T {
	if (!browser) return fallback;

	try {
		const raw = localStorage.getItem(key);
		if (!raw) return fallback;

		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
}

export function saveJson<T>(key: string, value: T) {
	if (!browser) return;

	localStorage.setItem(key, JSON.stringify(value));
}
