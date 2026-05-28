import { browser } from '$app/environment';
import { writable } from 'svelte/store';
import type { SavedColor } from '$lib/types/paint-shift';
import { normalizeHex } from '$lib/utils/color';
import { loadJson, SAVED_COLORS_KEY, saveJson } from '$lib/utils/storage';

function createId() {
	return globalThis.crypto?.randomUUID?.() ?? `color-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const initialColors = loadJson<SavedColor[]>(SAVED_COLORS_KEY, []);

export const savedColors = writable<SavedColor[]>(initialColors);

if (browser) {
	savedColors.subscribe((value) => saveJson(SAVED_COLORS_KEY, value));
}

export function addSavedColor(name: string, hex: string) {
	const normalized = normalizeHex(hex);
	const trimmedName = name.trim();
	if (!trimmedName || !normalized) return null;

	const now = new Date().toISOString();
	const color: SavedColor = {
		id: createId(),
		name: trimmedName,
		hex: normalized,
		createdAt: now,
		updatedAt: now
	};

	savedColors.update((colors) => [color, ...colors]);

	return color;
}

export function deleteSavedColor(id: string) {
	savedColors.update((colors) => colors.filter((color) => color.id !== id));
}

export function markSavedColorUsed(id: string) {
	const now = new Date().toISOString();

	savedColors.update((colors) =>
		colors.map((color) => (color.id === id ? { ...color, lastUsedAt: now, updatedAt: now } : color))
	);
}
