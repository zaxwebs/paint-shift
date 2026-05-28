export type OklabDelta = {
	L: number;
	a: number;
	b: number;
};

export type ShiftSliders = {
	light: number;
	warmth: number;
	color: number;
};

export type ActiveShift = { source: 'saved'; savedShiftId: string } | { source: 'none' };

export type DraftShift = {
	knownHex: string;
	observedHex: string;
	deltaOklab: OklabDelta;
	sliders: ShiftSliders;
	updatedAt: string;
};

export type SavedShift = {
	id: string;
	knownHex: string;
	observedHex: string;
	deltaOklab: OklabDelta;
	summary: string;
	createdAt: string;
	updatedAt: string;
	lastUsedAt?: string;
};

export type PreviewState = {
	candidateHex: string;
	updatedAt: string;
};

export type SavedColor = {
	id: string;
	name: string;
	hex: string;
	createdAt: string;
	updatedAt: string;
	lastUsedAt?: string;
};
