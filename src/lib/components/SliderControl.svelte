<script lang="ts">
	import { Slider } from '$lib/components/ui/slider';

	let {
		label,
		left,
		right,
		value,
		onValueChange
	}: {
		label: string;
		left: string;
		right: string;
		value: number;
		onValueChange: (value: number) => void;
	} = $props();
</script>

<div class="grid gap-2">
	<div class="flex items-center justify-between gap-3">
		<span class="text-sm font-semibold">{label}</span>
		<span class="font-mono text-xs text-[var(--muted-foreground)]">{value}</span>
	</div>
	<div class="flex items-center justify-between gap-4 text-xs font-semibold text-[var(--muted-foreground)]">
		<span>{left}</span>
		<span>{right}</span>
	</div>
	<Slider {value} min={-100} max={100} step={1} {onValueChange} aria-label={label} />
</div>
