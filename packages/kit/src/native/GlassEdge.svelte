<script>
	import Blur from './Blur.svelte';
	import { glass } from './design.svelte.js';

	// Where the page goes away under a bar, at the `top` or the `bottom`: it takes the page's color
	// little by little, and with liquid glass it also blurs. Taps go through to the page.
	let { side, height } = $props();
	const look = $derived(glass());
	const to = $derived(side === 'top' ? 'top' : 'bottom');
	const color = $derived(
		look.isLiquid
			? `linear-gradient(to ${to}, ${look.page(0)} 0%, ${look.page(0.62)} 50%, ${look.page(0.84)} 100%)`
			: `linear-gradient(to ${to}, ${look.page(0)} 0%, ${look.page(0.8)} 55%, ${look.page(0.97)} 100%)`
	);
	const box = $derived(`position: absolute; left: 0; right: 0; ${side}: 0; height: ${height}px`);
</script>

{#if look.isLiquid}
	<Blur radius={14} fade={side} user-interaction-enabled={false} style={box}></Blur>
{/if}
<view flatten={false} user-interaction-enabled={false} style="{box}; background-image: {color}"></view>
