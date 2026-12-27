<script>
	import GlassPressable from './GlassPressable.svelte';
	import { glass } from './design.svelte.js';

	// `filled` and `destructive` are glass of a color, `outlined` is clear, and `text` is only its words.
	let { children, icon, label, variant = 'filled', height = 48, square = false, disabled = false, onPress, style = '', class: className = '' } = $props();
	const look = $derived(glass());
	const color = $derived({ filled: look.accent, destructive: look.destructive }[variant]);
	const ink = $derived({ filled: look.onAccent, destructive: look.onDestructive, text: look.accent }[variant] ?? look.text);
	const size = $derived(
		`height: ${height}px; border-radius: ${height / 2}px; ${square ? `width: ${height}px` : `padding: 0 ${variant === 'text' ? 12 : 20}px`};`
	);
</script>

{#snippet content()}
	{@render icon?.()}
	{#if label !== undefined || children}
		<text style="font-size: 17px; font-weight: {variant === 'text' ? 400 : 500}; color: {ink}">{#if children}{@render children()}{:else}{label}{/if}</text>
	{/if}
{/snippet}

{#if variant === 'text'}
	<view
		role="button"
		aria-label={label}
		class={className}
		style="{size} display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 8px; {disabled ? 'opacity: 0.45;' : ''} {style}"
		ontap={(event) => !disabled && onPress?.(event)}
	>
		{@render content()}
	</view>
{:else}
	<GlassPressable {label} {disabled} {onPress} {color} class={className} style="{size} gap: 8px; {style}">
		{@render content()}
	</GlassPressable>
{/if}
