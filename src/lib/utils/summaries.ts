import { hexToOklab } from '$lib/utils/color';
import type { OklabDelta } from '$lib/types/paint-shift';

function describeAmount(value: number, threshold: number) {
	return Math.abs(value) < threshold * 1.8 ? 'slightly ' : '';
}

export function getShiftSummary(knownHex: string, observedHex: string, delta: OklabDelta) {
	const known = hexToOklab(knownHex);
	const observed = hexToOklab(observedHex);
	const knownChroma = Math.hypot(known.a, known.b);
	const observedChroma = Math.hypot(observed.a, observed.b);
	const chromaDelta = observedChroma - knownChroma;
	const warmthDelta = delta.b + delta.a * 0.45;
	const parts: string[] = [];

	if (Math.abs(delta.L) > 0.018) {
		parts.push(`${describeAmount(delta.L, 0.018)}${delta.L > 0 ? 'lighter' : 'darker'}`);
	}

	if (Math.abs(warmthDelta) > 0.012) {
		parts.push(`${describeAmount(warmthDelta, 0.012)}${warmthDelta > 0 ? 'warmer' : 'cooler'}`);
	}

	if (Math.abs(chromaDelta) > 0.012) {
		parts.push(`${describeAmount(chromaDelta, 0.012)}${chromaDelta > 0 ? 'richer' : 'duller'}`);
	}

	return parts.length > 0 ? parts.join(', ') : 'nearly unchanged';
}
