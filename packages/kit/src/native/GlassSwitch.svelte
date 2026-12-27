<script>
	import { glass, motion } from './design.svelte.js';

	let { value = false, onChange, label, disabled = false, class: className = '' } = $props();
	const look = $derived(glass());
	let held = $state(false);
</script>

<button
	type="button"
	role="switch"
	aria-checked={value}
	aria-label={label}
	{disabled}
	class={className}
	style="display: flex; flex-direction: row; align-self: stretch; align-items: center; gap: 12px; min-height: 48px; {disabled ? 'opacity: 0.5' : ''}"
	ontouchstart={() => (held = !disabled)}
	ontouchend={() => (held = false)}
	ontouchcancel={() => (held = false)}
	ontap={() => !disabled && onChange(!value)}
>
	{#if label}<text style="flex: 1; font-size: 17px; color: {look.text}">{label}</text>{/if}
	<!-- The thumb is a drop: it swells while it is held, and springs to the other side. -->
	<view style="width: 62px; height: 30px; border-radius: 15px; padding: 3px; background-color: {value ? look.accent : look.chosen}; transition: background-color 0.25s ease-out">
		<view
			style="width: 36px; height: 24px; border-radius: 12px; background-color: {value ? look.onAccent : '#ffffff'}; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18); opacity: {held ? 0.8 : 1}; transform: translateX({value ? 20 : 0}px) scale({held ? 1.3 : 1}); transition: transform 0.45s {motion.spring}, opacity 0.2s ease-out"
		></view>
	</view>
</button>
