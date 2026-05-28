<script lang="ts">
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import ColorSwatch from '$lib/components/ColorSwatch.svelte';
	import { isValidHex, normalizeHex } from '$lib/utils/color';

	let {
		id,
		label,
		value,
		large = false,
		onValueChange
	}: {
		id: string;
		label: string;
		value: string;
		large?: boolean;
		onValueChange: (value: string) => void;
	} = $props();

	let textValue = $state('');
	let lastValue = $state('');
	const inputValue = $derived(textValue || value);
	const hasError = $derived(textValue.length > 0 && !isValidHex(textValue));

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
	<Label for={`${id}-hex`}>{label}</Label>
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
	{#if hasError}
		<p class="text-sm font-medium text-[var(--destructive)]">Use a hex color like #D8C7A3.</p>
	{/if}
</div>
