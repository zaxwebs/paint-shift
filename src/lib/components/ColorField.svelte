<script lang="ts">
	import SwatchBook from '@lucide/svelte/icons/swatch-book';
	import Tag from '@lucide/svelte/icons/tag';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import SavedColorChooser from '$lib/components/SavedColorChooser.svelte';
	import { savedColors } from '$lib/stores/savedColors';
	import { isValidHex, normalizeHex } from '$lib/utils/color';

	let {
		id,
		label,
		value,
		large = true,
		savedColorPicker = false,
		onValueChange
	}: {
		id: string;
		label: string;
		value: string;
		large?: boolean;
		savedColorPicker?: boolean;
		onValueChange: (value: string) => void;
	} = $props();

	let textValue = $state('');
	let lastValue = $state('');
	let chooserOpen = $state(false);
	const inputValue = $derived(textValue || value);
	const hasError = $derived(textValue.length > 0 && !isValidHex(textValue));
	const matchingColor = $derived(
		savedColorPicker ? $savedColors.find((color) => color.hex === normalizeHex(value)) : undefined
	);

	$effect(() => {
		if (value !== lastValue) {
			textValue = '';
			lastValue = value;
		}
	});

	function commitHex(hex: string) {
		const normalized = normalizeHex(hex);
		if (!normalized) return;

		lastValue = normalized;
		textValue = '';
		onValueChange(normalized);
	}

	function handleHexInput(event: Event) {
		const input = event.currentTarget as HTMLInputElement;

		textValue = input.value;
		commitHex(textValue);
	}
</script>

<div class="section-stack">
	<div class="flex min-h-6 items-center justify-between gap-3">
		<Label for={`${id}-hex`}>{label}</Label>
		{#if matchingColor}
			<Badge class="gap-1">
				<Tag size={13} aria-hidden="true" />
				{matchingColor.name}
			</Badge>
		{/if}
	</div>
	<ColorSwatch hex={value} {large} />
	<div class="grid grid-cols-[72px_1fr] gap-3">
		<label
			class="grid min-h-11 place-items-center rounded-[var(--radius)] border border-[var(--border)] bg-white"
			aria-label={`${label} color picker`}
		>
			<input
				id={`${id}-picker`}
				type="color"
				class="h-9 w-14 cursor-pointer border-0 bg-transparent p-0"
				value={value}
				oninput={(event) => commitHex(event.currentTarget.value)}
			/>
		</label>
		<Input
			id={`${id}-hex`}
			inputmode="text"
			autocomplete="off"
			spellcheck="false"
			aria-invalid={hasError}
			value={inputValue}
			oninput={handleHexInput}
		/>
	</div>
	{#if savedColorPicker}
		<Button class="w-full" variant="outline" onclick={() => (chooserOpen = true)}>
			<SwatchBook size={17} aria-hidden="true" />
			Choose saved color
		</Button>
	{/if}
	{#if hasError}
		<p class="text-sm font-medium text-[var(--destructive)]">Use a hex color like #D8C7A3.</p>
	{/if}
</div>

<SavedColorChooser
	open={chooserOpen}
	onClose={() => (chooserOpen = false)}
	onChoose={(hex) => commitHex(hex)}
/>
