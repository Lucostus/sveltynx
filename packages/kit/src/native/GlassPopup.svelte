<script>
	import { device } from 'sveltynx/device';
	import BackHandler from './BackHandler.svelte';
	import Blur from './Blur.svelte';
	import Icon from './Icon.svelte';
	import { glass, motion } from './design.svelte.js';

	// A menu of glass that grows out of the button that opened it, and goes back into it: `at` is
	// where that button was touched. `items` are { label, icon, onPress, destructive, disabled,
	// isChosen }.
	let { items = [], at, onClose } = $props();
	const look = $derived(glass());
	const width = 240;
	let shown = $state(false);
	let leaving = false;
	// It opens towards the middle of the screen from whichever side it is nearer to.
	const right = $derived(at.x > device.window.width / 2);
	// And downwards, unless there is no space for it. A long one scrolls.
	const rows = $derived(Math.min(items.length * 46, Math.round(device.window.height * 0.5)));
	const up = $derived(at.y - 24 + rows + 16 > device.window.height - device.safeArea.bottom - 8);
	const hasMark = $derived(items.some((item) => item.isChosen));

	$effect(() => {
		const timer = setTimeout(() => (shown = true), 16);
		return () => clearTimeout(timer);
	});

	/** Shrinks back first, and only then is gone. */
	function leave(then) {
		if (leaving) return;
		leaving = true;
		shown = false;
		setTimeout(() => {
			onClose?.();
			then?.();
		}, 190);
	}
</script>

<BackHandler onback={() => leave()} />
<view style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 60" ontap={() => leave()}></view>
<!-- It starts the size of the button, over the button, so the button seems to become the menu. -->
<Blur
	radius={14}
	lens={look.isLiquid ? 22 : 0}
	fallback={look.fallback}
	role="menu"
	style="position: fixed; z-index: 61; {up ? `bottom: ${Math.max(8, device.window.height - at.y - 24)}px` : `top: ${Math.max(8, at.y - 24)}px`}; {right ? `right: 16px` : `left: ${Math.max(16, Math.min(at.x - 22, device.window.width - width - 16))}px`}; width: {width}px; padding: 8px 0; border-radius: 26px; display: flex; flex-direction: column; background-color: {look.tint}; {look.line} box-shadow: {look.shadow}; transform-origin: {right ? 'right' : 'left'} {up ? 'bottom' : 'top'}; transform: scale({shown ? 1 : 0.2}); opacity: {shown ? 1 : 0}; transition: {shown ? `transform 0.5s ${motion.spring}, opacity 0.16s ease-out` : `transform 0.2s ${motion.out}, opacity 0.18s ease-in`}"
>
	<scroll-view scroll-orientation="vertical" scroll-bar-enable={false} style="height: {rows}px">
	{#each items as item, index (item.label)}
		<view
			role="menuitem"
			aria-label={item.label}
			style="height: 46px; padding: 0 20px; display: flex; flex-direction: row; align-items: center; opacity: {shown ? (item.disabled ? 0.45 : 1) : 0}; transform: translateY({shown ? 0 : -10}px); transition: opacity 0.22s ease-out {shown ? 60 + index * 40 : 0}ms, transform 0.45s {motion.soft} {shown ? 60 + index * 40 : 0}ms"
			ontap={() => {
				if (item.disabled) return;
				leave(item.onPress);
			}}
		>
			{#if hasMark}
				<view style="width: 28px">{#if item.isChosen}<Icon path="M5 12.5l5 5 9-11" size={18} style="color: {look.text}" />{/if}</view>
			{/if}
			<text style="flex: 1; font-size: 17px; color: {item.destructive ? look.destructive : look.text}">{item.label}</text>
		</view>
	{/each}
	</scroll-view>
</Blur>
