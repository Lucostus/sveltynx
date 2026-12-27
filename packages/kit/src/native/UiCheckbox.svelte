<script>
	import { device } from 'sveltynx/device';
	import { isGlass } from './design.svelte.js';
	import GlassCheckbox from './GlassCheckbox.svelte';
	import ComposeCheckbox from './ComposeCheckbox.svelte';
	import SwiftToggle from './SwiftToggle.svelte';
	import SwiftLabel from './SwiftLabel.svelte';
	import AppKitCheckbox from './AppKitCheckbox.svelte';
	import { hasAppKit } from './appkit-context.js';
	import WinUICheckBox from './WinUICheckBox.svelte';
	import { hasWinUI } from './winui-context.js';
	import DesktopCheckbox from './DesktopCheckbox.svelte';
	import { isDesktop } from './desktop.js';
	import { buttonStyle, disabled as off, toggleStyle } from '../swift-ui-modifiers.js';

	let { value = $bindable(false), onValueChange, label, disabled = false, modifiers, class: className = '' } = $props();

	function set(next) {
		value = next;
		onValueChange?.(next);
	}
</script>

{#if device.platform === 'ios'}
	<SwiftToggle isOn={value} onIsOnChange={set} modifiers={[toggleStyle('button'), buttonStyle('plain'), off(disabled), modifiers]}>
		<SwiftLabel title={label ?? ''} systemImage={value ? 'checkmark.square.fill' : 'square'} />
	</SwiftToggle>
{:else if device.platform === 'android' && !isGlass()}
	<ComposeCheckbox checked={value} onCheckedChange={set} {label} enabled={!disabled} />
{:else if hasAppKit('Checkbox')}
	<AppKitCheckbox {value} {label} {disabled} onChange={set} class={className} />
{:else if hasWinUI('CheckBox')}
	<WinUICheckBox {value} {label} {disabled} onChange={set} class={className} />
{:else if isDesktop()}
	<DesktopCheckbox {value} {label} {disabled} onChange={set} class={className} />
{:else}
	<GlassCheckbox {value} {label} {disabled} onChange={set} class={className} />
{/if}
