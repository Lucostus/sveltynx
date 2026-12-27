<script>
	import ComposeHost from './ComposeHost.svelte';
	import GlassSwitch from './GlassSwitch.svelte';
	import ComposeSwitch from './ComposeSwitch.svelte';
	import Drawn from '../drawn/Switch.svelte';
	import HiddenField from './HiddenField.svelte';
	import { behindKnob } from './knob.js';
	import SwiftHost from './SwiftHost.svelte';
	import SwiftToggle from './SwiftToggle.svelte';
	import { colors, controlRoles, system } from './theme.js';
	import { disabled as off, labelsHidden, tint } from '../swift-ui-modifiers.js';

	let { checked = $bindable(false), label, name, disabled = false, onchange, native, class: className = '' } = $props();
	const whose = $derived(system(native));
</script>

{#if whose}
	<view class={className}>
		{#if whose === 'ios'}
			<SwiftHost>
				<SwiftToggle
					bind:isOn={checked}
					{label}
					onIsOnChange={onchange}
					modifiers={[tint(behindKnob(colors())), off(disabled), !label && labelsHidden()]}
				/>
			</SwiftHost>
		{:else if whose === 'glass'}
			<GlassSwitch
				value={checked}
				{label}
				{disabled}
				onChange={(next) => {
					checked = next;
					onchange?.(next);
				}}
			/>
		{:else}
			<ComposeHost colorOverrides={controlRoles()}>
				<ComposeSwitch bind:checked {label} enabled={!disabled} onCheckedChange={onchange} />
			</ComposeHost>
		{/if}
		<HiddenField {name} {checked} />
	</view>
{:else}
	<Drawn bind:checked {label} {name} {disabled} {onchange} class={className} />
{/if}
