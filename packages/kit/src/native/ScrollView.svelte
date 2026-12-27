<script>
	import { getContext, setContext } from 'svelte';
	import { device } from 'sveltynx/device';
	import { SCROLL, TAB } from './tab.js';

	let {
		children, orientation = 'vertical', scrollEnabled, showsScrollBar, upperThreshold, lowerThreshold, style, ...rest
	} = $props();

	// Under tabs that float, the end of the page has to come out from under them. One in another one ends
	// where that says.
	const isInner = getContext(SCROLL);
	setContext(SCROLL, true);
	const tab = getContext(TAB);
	const covers = $derived(isInner || orientation !== 'vertical' ? 0 : (tab?.covers ?? 0));
</script>

<scroll-view
	scroll-orientation={orientation}
	enable-scroll={scrollEnabled}
	scroll-bar-enable={showsScrollBar ?? (device.platform === 'desktop' ? true : undefined)}
	scroll-bar-auto-hide={device.scrollbarAutoHide}
	upper-threshold={upperThreshold}
	lower-threshold={lowerThreshold}
	{...rest}
	style={covers ? `${style ?? ''}; --safe-bottom: 0px` : style}
>{@render children?.()}{#if covers}<view style="height: {covers}px; flex-shrink: 0"></view>{/if}</scroll-view>
