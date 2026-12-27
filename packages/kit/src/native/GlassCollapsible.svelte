<script>
	import Icon from './Icon.svelte';
	import { glass, motion } from './design.svelte.js';

	let { children, label, isExpanded, onChange } = $props();
	const look = $derived(glass());
</script>

<view style="align-self: stretch; display: flex; flex-direction: column">
	<view
		role="button"
		aria-label={label}
		aria-expanded={isExpanded}
		style="min-height: 48px; display: flex; flex-direction: row; align-items: center"
		ontap={() => onChange(!isExpanded)}
	>
		<text style="flex: 1; font-size: 17px; color: {look.text}">{label}</text>
		<view style="transform: rotate({isExpanded ? 90 : 0}deg); transition: transform 0.4s {motion.soft}">
			<Icon path="M9 6l6 6-6 6" size={20} style="color: {look.muted}" />
		</view>
	</view>
	{#if isExpanded}{@render children?.()}{/if}
</view>
