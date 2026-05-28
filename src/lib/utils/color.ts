import type { OklabDelta, ShiftSliders } from '$lib/types/paint-shift';

type Rgb = {
	r: number;
	g: number;
	b: number;
};

type Oklab = {
	L: number;
	a: number;
	b: number;
};

const DEFAULT_HEX = '#D8C7A3';

function clamp(value: number, min = 0, max = 1) {
	return Math.min(max, Math.max(min, value));
}

function srgbToLinear(value: number) {
	return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(value: number) {
	return value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
}

export function normalizeHex(input: string) {
	const cleaned = input.trim().replace(/^#/, '');
	if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
		return `#${cleaned
			.split('')
			.map((char) => char + char)
			.join('')
			.toUpperCase()}`;
	}

	if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
		return `#${cleaned.toUpperCase()}`;
	}

	return null;
}

export function isValidHex(input: string) {
	return normalizeHex(input) !== null;
}

export function hexToRgb(hex: string): Rgb {
	const normalized = normalizeHex(hex) ?? DEFAULT_HEX;
	const value = normalized.slice(1);

	return {
		r: Number.parseInt(value.slice(0, 2), 16),
		g: Number.parseInt(value.slice(2, 4), 16),
		b: Number.parseInt(value.slice(4, 6), 16)
	};
}

export function rgbToHex({ r, g, b }: Rgb) {
	const toHex = (value: number) =>
		Math.round(clamp(value / 255) * 255)
			.toString(16)
			.padStart(2, '0')
			.toUpperCase();

	return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function hexToOklab(hex: string): Oklab {
	const { r, g, b } = hexToRgb(hex);
	const linearR = srgbToLinear(r / 255);
	const linearG = srgbToLinear(g / 255);
	const linearB = srgbToLinear(b / 255);

	const l = 0.4122214708 * linearR + 0.5363325363 * linearG + 0.0514459929 * linearB;
	const m = 0.2119034982 * linearR + 0.6806995451 * linearG + 0.1073969566 * linearB;
	const s = 0.0883024619 * linearR + 0.2817188376 * linearG + 0.6299787005 * linearB;

	const lRoot = Math.cbrt(l);
	const mRoot = Math.cbrt(m);
	const sRoot = Math.cbrt(s);

	return {
		L: 0.2104542553 * lRoot + 0.793617785 * mRoot - 0.0040720468 * sRoot,
		a: 1.9779984951 * lRoot - 2.428592205 * mRoot + 0.4505937099 * sRoot,
		b: 0.0259040371 * lRoot + 0.7827717662 * mRoot - 0.808675766 * sRoot
	};
}

export function oklabToHex({ L, a, b }: Oklab) {
	const lRoot = L + 0.3963377774 * a + 0.2158037573 * b;
	const mRoot = L - 0.1055613458 * a - 0.0638541728 * b;
	const sRoot = L - 0.0894841775 * a - 1.291485548 * b;

	const l = lRoot ** 3;
	const m = mRoot ** 3;
	const s = sRoot ** 3;

	const linearR = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
	const linearG = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
	const linearB = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

	return rgbToHex({
		r: clamp(linearToSrgb(linearR)) * 255,
		g: clamp(linearToSrgb(linearG)) * 255,
		b: clamp(linearToSrgb(linearB)) * 255
	});
}

export function getDeltaOklab(knownHex: string, observedHex: string): OklabDelta {
	const known = hexToOklab(knownHex);
	const observed = hexToOklab(observedHex);

	return {
		L: observed.L - known.L,
		a: observed.a - known.a,
		b: observed.b - known.b
	};
}

export function applyDeltaToHex(candidateHex: string, delta: OklabDelta) {
	const candidate = hexToOklab(candidateHex);

	return oklabToHex({
		L: clamp(candidate.L + delta.L),
		a: candidate.a + delta.a,
		b: candidate.b + delta.b
	});
}

export function getObservedFromSliders(knownHex: string, sliders: ShiftSliders) {
	const known = hexToOklab(knownHex);
	const warmth = sliders.warmth / 100;
	const chromaScale = 1 + (sliders.color / 100) * 0.55;

	return oklabToHex({
		L: clamp(known.L + (sliders.light / 100) * 0.18),
		a: known.a * chromaScale + warmth * 0.026,
		b: known.b * chromaScale + warmth * 0.052
	});
}

export function getReadableTextColor(hex: string) {
	const { r, g, b } = hexToRgb(hex);
	const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

	return luminance > 0.58 ? '#24221E' : '#FFFFFF';
}
