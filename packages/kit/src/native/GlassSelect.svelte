<script>
	import GlassPopup from './GlassPopup.svelte';
	import Icon from './Icon.svelte';
	import { glass } from './design.svelte.js';

	// The field says what is chosen, and opens a menu of glass with the rest.
	let { options, value, onChange, label, disabled = false } = $props();
	const look = $derived(glass());
	const chosen = $derived(options.find((option) => option.value === value));
	let at = $state();
</script>

<view
	role="button"
	aria-label="{label ?? ''}: {chosen?.label ?? ''}"
	style="align-self: stretch; height: 48px; padding: 0 16px; border-radius: 24px; background-color: {look.chosen}; display: flex; flex-direction: row; align-items: center; gap: 8px; {disabled ? 'opacity: 0.5' : ''}"
	ontap={(event) => !disabled && (at = { x: event.detail?.x ?? 40, y: event.detail?.y ?? 200 })}
>
	{#if label}<text style="flex: 1; font-size: 17px; color: {chosen ? look.text : look.muted}">{label}</text>{/if}
	{#if chosen}<text style="{label ? '' : 'flex: 1;'} font-size: 17px; color: {label ? look.muted : look.text}">{chosen.label ?? chosen.value}</text>{/if}
	<Icon path={['M8 10l4-4 4 4', 'M8 14l4 4 4-4']} size={18} style="color: {look.muted}" />
</view>
{#if at}
	<GlassPopup
		items={options.map((option) => ({
			label: option.label ?? option.value,
			isChosen: option.value === value,
			onPress: () => onChange(option.value)
		}))}
		{at}
		onClose={() => (at = undefined)}
	/>
{/if}
