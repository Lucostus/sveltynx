<script module>
	/** How much of the page the bar and the space under it cover, over what the system's bar does. */
	export const COVERS = 84;
</script>

<script>
	import { device } from 'sveltynx/device';
	import Blur from './Blur.svelte';
	import GlassEdge from './GlassEdge.svelte';
	import Icon from './Icon.svelte';
	import { fingerIn, glass, motion } from './design.svelte.js';

	// iOS's tab bar, drawn here: a capsule of glass that floats over the page, which fades out under
	// it. What marks the chosen tab is one drop that slides to the next, stretching as it goes.
	let { items = [], active, onSelect } = $props();
	const look = $derived(glass());
	const each = $derived(Math.min(92, Math.floor((device.window.width - 40) / Math.max(1, items.length))));
	const width = $derived(items.length * each + 8);
	const at = $derived(Math.max(0, items.findIndex((item) => item.href === active)));
	const under = $derived(device.safeArea.bottom);
	let pressed = $state();
	let touch = $state('');
	let moving = $state(false);

	let last;
	$effect(() => {
		const now = at;
		if (last === undefined || last === now) {
			last = now;
			return;
		}
		last = now;
		moving = true;
		const timer = setTimeout(() => (moving = false), 170);
		return () => clearTimeout(timer);
	});
	// Under a finger the drop swells. On its way it is longer and flatter.
	const shape = $derived(moving ? 'scale(1.22, 0.84)' : pressed === active ? 'scale(1.08)' : 'scale(1)');
</script>

<view style="height: {96 + under}px">
	<GlassEdge side="bottom" height={96 + under} />
	<Blur
		radius={look.isLiquid ? 8 : 16}
		lens={look.isLiquid ? 20 : 0}
		{touch}
		fallback={look.fallback}
		role="tablist"
		ontouchstart={(event) => (touch = fingerIn(event))}
		ontouchmove={(event) => (touch = fingerIn(event))}
		ontouchend={() => (touch = '')}
		ontouchcancel={() => (touch = '')}
		style="position: absolute; bottom: {under + 10}px; left: {(device.window.width - width) / 2}px; height: 64px; width: {width}px; border-radius: 32px; background-color: {look.tint}; {look.line} box-shadow: {look.shadow}; transform: scale({pressed ? 1.03 : 1}); transition: transform 0.5s {motion.spring}"
	>
		<view
			style="position: absolute; top: 4px; left: 4px; width: {each}px; height: 56px; border-radius: 28px; background-color: {look.chosen}; transform: translateX({at * each}px) {shape}; transition: transform 0.5s {motion.spring}"
		></view>
		<view style="position: absolute; top: 4px; left: 4px; height: 56px; display: flex; flex-direction: row">
			{#each items as item (item.href)}
				{@const chosen = item.href === active}
				<view
					role="tab"
					aria-label={item.label}
					aria-selected={chosen}
					style="height: 56px; width: {each}px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; transform: scale({pressed === item.href ? 1.16 : 1}); transition: transform {pressed === item.href ? `0.16s ${motion.out}` : `0.55s ${motion.spring}`}"
					ontouchstart={() => (pressed = item.href)}
					ontouchend={() => (pressed = undefined)}
					ontouchcancel={() => (pressed = undefined)}
					ontap={() => onSelect?.(item.href)}
				>
					{#if item.iconPath}<Icon path={item.iconPath} size={24} style="color: {chosen ? look.accent : look.text}" />{/if}
					<text text-maxline="1" style="font-size: 11px; font-weight: 600; color: {chosen ? look.accent : look.text}">{item.label}</text>
				</view>
			{/each}
		</view>
	</Blur>
</view>
