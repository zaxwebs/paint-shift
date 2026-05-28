<script lang="ts">
	import { cn } from '$lib/utils/cn';

	let {
		value = 0,
		min = -100,
		max = 100,
		step = 1,
		class: className = '',
		onValueChange,
		...rest
	}: {
		value?: number;
		min?: number;
		max?: number;
		step?: number;
		class?: string;
		onValueChange?: (value: number) => void;
		[key: string]: unknown;
	} = $props();
</script>

<input
	type="range"
	class={cn('paint-slider w-full', className)}
	{value}
	{min}
	{max}
	{step}
	oninput={(event) => onValueChange?.(Number(event.currentTarget.value))}
	{...rest}
/>

<style>
	.paint-slider {
		height: 44px;
		accent-color: var(--primary);
	}

	.paint-slider::-webkit-slider-runnable-track {
		height: 8px;
		border-radius: 999px;
		background: linear-gradient(90deg, #cbd5e1, #94a3b8, #475569);
	}

	.paint-slider::-webkit-slider-thumb {
		width: 28px;
		height: 28px;
		margin-top: -10px;
		border: 3px solid #fff;
		border-radius: 999px;
		background: var(--primary);
		box-shadow: 0 2px 8px rgb(0 0 0 / 0.22);
	}

	.paint-slider::-moz-range-track {
		height: 8px;
		border-radius: 999px;
		background: linear-gradient(90deg, #cbd5e1, #94a3b8, #475569);
	}

	.paint-slider::-moz-range-thumb {
		width: 28px;
		height: 28px;
		border: 3px solid #fff;
		border-radius: 999px;
		background: var(--primary);
		box-shadow: 0 2px 8px rgb(0 0 0 / 0.22);
	}
</style>
