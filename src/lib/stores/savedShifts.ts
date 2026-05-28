import { browser } from '$app/environment';
import { get, writable } from 'svelte/store';
import { activeShift, NO_ACTIVE_SHIFT } from '$lib/stores/activeShift';
import { draftShift } from '$lib/stores/draftShift';
import type { SavedShift } from '$lib/types/paint-shift';
import { getShiftSummary } from '$lib/utils/summaries';
import { loadJson, SAVED_SHIFTS_KEY, saveJson } from '$lib/utils/storage';

function createId() {
	return globalThis.crypto?.randomUUID?.() ?? `shift-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function mostRecentShift(shifts: SavedShift[]) {
	return [...shifts].sort((a, b) => {
		const aDate = a.lastUsedAt ?? a.updatedAt;
		const bDate = b.lastUsedAt ?? b.updatedAt;

		return bDate.localeCompare(aDate);
	})[0];
}

const initialShifts = loadJson<SavedShift[]>(SAVED_SHIFTS_KEY, []);
const loadedActive = get(activeShift);

if (
	browser &&
	initialShifts.length > 0 &&
	(loadedActive.source === 'none' ||
		!initialShifts.some((shift) => shift.id === loadedActive.savedShiftId))
) {
	const recent = mostRecentShift(initialShifts);
	activeShift.set({ source: 'saved', savedShiftId: recent.id });
}

export const savedShifts = writable<SavedShift[]>(initialShifts);

if (browser) {
	savedShifts.subscribe((value) => saveJson(SAVED_SHIFTS_KEY, value));
}

export function createSavedShiftFromDraft() {
	const draft = get(draftShift);
	const now = new Date().toISOString();
	const shift: SavedShift = {
		id: createId(),
		knownHex: draft.knownHex,
		observedHex: draft.observedHex,
		deltaOklab: draft.deltaOklab,
		summary: getShiftSummary(draft.knownHex, draft.observedHex, draft.deltaOklab),
		createdAt: now,
		updatedAt: now,
		lastUsedAt: now
	};

	savedShifts.update((shifts) => [shift, ...shifts]);
	activeShift.set({ source: 'saved', savedShiftId: shift.id });

	return shift;
}

export function useSavedShift(id: string) {
	const now = new Date().toISOString();

	savedShifts.update((shifts) =>
		shifts.map((shift) =>
			shift.id === id ? { ...shift, lastUsedAt: now, updatedAt: now } : shift
		)
	);
	activeShift.set({ source: 'saved', savedShiftId: id });
}

export function deleteSavedShift(id: string) {
	const currentActive = get(activeShift);

	if (currentActive.source === 'saved' && currentActive.savedShiftId === id) {
		activeShift.set(NO_ACTIVE_SHIFT);
	}

	savedShifts.update((shifts) => shifts.filter((shift) => shift.id !== id));
}
