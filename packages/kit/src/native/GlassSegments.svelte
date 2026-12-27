<script>
	import { glass, motion } from './design.svelte.js';

	// Options side by side. What marks the chosen one is a drop that slides to the next.
	let { options, value, onChange, label, disabled = false } = $props();
	const look = $derived(glass());
	const at = $derived(options.findIndex((option) => option.value === value));
	let pressed = $state();
</script>

<view
	role="tablist"
	aria-label={label}
	style="position: relative; align-self: stretch; height: 44px; border-radius: 22px; background-color: {look.chosen}; display: flex; flex-direction: row; {disabled ? 'opacity: 0.5' : ''}"
>
	{#if at >= 0}
		<view
			style="position: absolute; top: 0; left: 0; width: {100 / options.length}%; height: 44px; padding: 3px; transform: translateX({at * 100}%) scale({pressed === value ? 1.06 : 1}); transition: transform 0.45s {motion.soft}"
		>
			<view style="flex: 1; height: 38px; border-radius: 19px; background-color: {look.raised}; box-shadow: 0 1px 5px rgba(0, 0, 0, 0.14)"></view>
		</view>
	{/if}
	{#each options as option (option.value)}
		<view
			role="tab"
			aria-label={option.label ?? option.value}
			aria-selected={option.value === value}
			style="flex: 1; height: 44px; display: flex; align-items: center; justify-content: center"
			ontouchstart={() => (pressed = option.value)}
			ontouchend={() => (pressed = undefined)}
			ontouchcancel={() => (pressed = undefined)}
			ontap={() => !disabled && onChange(option.value)}
		>
			<text text-maxline="1" style="font-size: 15px; font-weight: {option.value === value ? 600 : 500}; color: {look.text}">{option.label ?? option.value}</text>
		</view>
	{/each}
</view>
