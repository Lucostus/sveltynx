<script>
	import { device } from 'sveltynx/device';
	import { isGlass } from './design.svelte.js';
	import GlassSwitch from './GlassSwitch.svelte';
	import ComposeSwitch from './ComposeSwitch.svelte';
	import SwiftToggle from './SwiftToggle.svelte';
	import AppKitSwitch from './AppKitSwitch.svelte';
	import { hasAppKit } from './appkit-context.js';
	import WinUIToggleSwitch from './WinUIToggleSwitch.svelte';
	import { hasWinUI } from './winui-context.js';
	import DesktopSwitch from './DesktopSwitch.svelte';
	import { isDesktop } from './desktop.js';
	import { disabled as off, labelsHidden } from '../swift-ui-modifiers.js';

	let { value = $bindable(false), onValueChange, label, disabled = false, modifiers, class: className = '' } = $props();

	function set(next) {
		value = next;
		onValueChange?.(next);
	}
</script>

{#if device.platform === 'ios'}
	<SwiftToggle {label} isOn={value} onIsOnChange={set} modifiers={[off(disabled), !label && labelsHidden(), modifiers]} />
{:else if device.platform === 'android' && !isGlass()}
	<ComposeSwitch checked={value} onCheckedChange={set} {label} enabled={!disabled} />
{:else if hasAppKit('Switch')}
	<!-- System Settings puts the words on the left and the switch on the trailing edge. -->
	<view class={className} style="display: flex; flex-direction: row; align-items: center; gap: 12px; min-height: 28px">
		{#if label}<text style="flex: 1; font-size: 13px">{label}</text>{/if}
		<AppKitSwitch {value} {label} {disabled} onChange={set} />
	</view>
{:else if hasWinUI('ToggleSwitch')}
	<!-- Windows Settings puts the words on the left and the switch on the trailing edge. -->
	<view class={className} style="display: flex; flex-direction: row; align-items: center; gap: 12px; min-height: 32px">
		{#if label}<text style="flex: 1; font-size: 14px">{label}</text>{/if}
		<WinUIToggleSwitch {value} {label} {disabled} onChange={set} />
	</view>
{:else if isDesktop()}
	<view class={className} style="display: flex; flex-direction: row; align-items: center; gap: 12px; min-height: var(--sx-control-height)">
		{#if label}<text style="flex: 1; font-size: var(--sx-font-size); color: var(--sx-text)">{label}</text>{/if}
		<DesktopSwitch {value} {label} {disabled} onChange={set} />
	</view>
{:else}
	<GlassSwitch {value} {label} {disabled} onChange={set} class={className} />
{/if}
