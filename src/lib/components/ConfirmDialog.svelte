<script lang="ts">
	import { Button } from '$lib/components/ui/button';

	let {
		open = false,
		title,
		body = '',
		confirmLabel = 'Delete',
		onCancel,
		onConfirm
	}: {
		open: boolean;
		title: string;
		body?: string;
		confirmLabel?: string;
		onCancel: () => void;
		onConfirm: () => void;
	} = $props();
</script>

{#if open}
	<div class="fixed inset-0 z-50 grid place-items-center p-4">
		<button
			type="button"
			class="absolute inset-0 bg-black/45"
			aria-label="Cancel delete"
			onclick={onCancel}
		></button>
		<div
			class="relative w-full max-w-sm rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 shadow-xl"
			role="alertdialog"
			aria-modal="true"
			aria-labelledby="confirm-title"
			tabindex="-1"
		>
			<h2 id="confirm-title" class="text-lg font-semibold">{title}</h2>
			{#if body}
				<p class="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">{body}</p>
			{/if}
			<div class="mt-5 grid grid-cols-2 gap-3">
				<Button variant="outline" onclick={onCancel}>Cancel</Button>
				<Button variant="destructive" onclick={onConfirm}>{confirmLabel}</Button>
			</div>
		</div>
	</div>
{/if}
