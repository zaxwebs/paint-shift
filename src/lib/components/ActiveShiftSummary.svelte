<script lang="ts">
	import { Card, CardContent } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import type { SavedShift } from '$lib/types/paint-shift';

	let { shift }: { shift: SavedShift } = $props();
</script>

<Card>
	<CardContent class="grid gap-3">
		<div class="flex items-center justify-between gap-3">
			<p class="text-sm font-semibold text-[var(--muted-foreground)]">Using shift</p>
			<Badge>Active</Badge>
		</div>
		<div>
			<p class="font-mono text-base font-bold">{shift.knownHex} -&gt; {shift.observedHex}</p>
			<p class="mt-1 text-sm capitalize text-[var(--muted-foreground)]">{shift.summary}</p>
		</div>
		<div class="grid grid-cols-2 gap-2">
			<ColorSwatch hex={shift.knownHex} label="Picked" />
			<ColorSwatch hex={shift.observedHex} label="Became" />
		</div>
	</CardContent>
</Card>
