<script>
	import { device } from 'sveltynx/device';
	import BackHandler from './BackHandler.svelte';
	import Blur from './Blur.svelte';
	import { glass, motion } from './design.svelte.js';

	// A sheet that floats a little off the edges, as high as what is in it. A finger can pull it down.
	let { children, onClose } = $props();
	const look = $derived(glass());
	let shown = $state(false);
	let leaving = false;
	let from = 0;
	let pulled = $state(0);
	let held = $state(false);

	$effect(() => {
		const timer = setTimeout(() => (shown = true), 16);
		return () => clearTimeout(timer);
	});

	function leave() {
		if (leaving) return;
		leaving = true;
		shown = false;
		setTimeout(() => onClose(), 240);
	}
	const finger = (event) => (event.touches?.[0] ?? event.changedTouches?.[0])?.pageY ?? from;
	function release() {
		held = false;
		if (pulled > 90) leave();
		else pulled = 0;
	}
</script>

<BackHandler onback={leave} />
<view
	role="button"
	aria-label="Close"
	style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 60; background-color: rgba(0, 0, 0, 0.28); opacity: {shown ? 1 : 0}; transition: opacity 0.24s ease-out"
	ontap={leave}
></view>
<Blur
	radius={20}
	lens={look.isLiquid ? 24 : 0}
	fallback={look.fallback}
	role="dialog"
	style="position: fixed; z-index: 61; left: 8px; right: 8px; bottom: {Math.max(8, device.safeArea.bottom)}px; max-height: {Math.round(device.window.height * 0.85)}px; border-radius: 36px; padding: 0 20px 20px; display: flex; flex-direction: column; background-color: {look.sheet}; {look.line} box-shadow: {look.shadow}; transform: translateY({shown ? `${pulled}px` : '110%'}); transition: {held ? 'none' : shown ? `transform 0.5s ${motion.soft}` : `transform 0.24s ${motion.out}`}"
>
	<view
		style="align-self: stretch; height: 28px; display: flex; align-items: center; justify-content: center"
		ontouchstart={(event) => {
			held = true;
			from = finger(event);
		}}
		ontouchmove={(event) => (pulled = Math.max(0, finger(event) - from))}
		ontouchend={release}
		ontouchcancel={release}
	>
		<view style="width: 36px; height: 5px; border-radius: 3px; background-color: {look.muted}; opacity: 0.6"></view>
	</view>
	{@render children?.()}
</Blur>
