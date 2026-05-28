<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Eye from '@lucide/svelte/icons/eye';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import { Badge } from '$lib/components/ui/badge';
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent } from '$lib/components/ui/card';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import type { SavedShift } from '$lib/types/paint-shift';

	let {
		shift,
		active = false,
		onPreview,
		onDetails,
		onDelete
	}: {
		shift: SavedShift;
		active?: boolean;
		onPreview: () => void;
		onDetails: () => void;
		onDelete: () => void;
	} = $props();
</script>

<Card>
	<CardContent class="grid gap-3">
		<div class="flex items-start justify-between gap-3">
			<div>
				<p class="font-mono text-base font-bold">{shift.knownHex} -&gt; {shift.observedHex}</p>
				<p class="mt-1 text-sm capitalize text-[var(--muted-foreground)]">{shift.summary}</p>
			</div>
			{#if active}
				<Badge>Active</Badge>
			{/if}
		</div>

		<div class="grid grid-cols-2 gap-2">
			<ColorSwatch hex={shift.knownHex} />
			<ColorSwatch hex={shift.observedHex} />
		</div>

		<div class="grid grid-cols-[1fr_1fr_44px] gap-2">
			<Button onclick={onPreview}>
				<Eye size={17} aria-hidden="true" />
				Preview
			</Button>
			<Button variant="outline" onclick={onDetails}>
				Details
				<ArrowRight size={17} aria-hidden="true" />
			</Button>
			<Button variant="ghost" size="icon" aria-label="Delete shift" onclick={onDelete}>
				<Trash2 size={18} aria-hidden="true" />
			</Button>
		</div>
	</CardContent>
</Card>
