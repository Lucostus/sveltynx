<script>
	import Icon from './Icon.svelte';
	import { glass, motion } from './design.svelte.js';

	let { value = false, onChange, label, disabled = false, class: className = '' } = $props();
	const look = $derived(glass());
</script>

<button
	type="button"
	role="checkbox"
	aria-checked={value}
	aria-label={label}
	{disabled}
	class={className}
	style="display: flex; flex-direction: row; align-self: stretch; align-items: center; gap: 12px; min-height: 48px; {disabled ? 'opacity: 0.5' : ''}"
	ontap={() => !disabled && onChange(!value)}
>
	<!-- Round, as iOS has it. The mark grows out of the middle. -->
	<view style="width: 24px; height: 24px; border-radius: 12px; display: flex; align-items: center; justify-content: center; border: 2px solid {value ? look.accent : look.muted}; background-color: {value ? look.accent : 'transparent'}; transition: background-color 0.2s ease-out">
		<view style="transform: scale({value ? 1 : 0}); transition: transform 0.35s {motion.spring}">
			<Icon path="M6 12.5l4 4 8-9" size={18} style="color: {look.onAccent}" />
		</view>
	</view>
	{#if label}<text style="flex: 1; font-size: 17px; color: {look.text}">{label}</text>{/if}
</button>
