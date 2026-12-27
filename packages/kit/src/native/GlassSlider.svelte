<script>
	import Slider from './Slider.svelte';
	import { glass } from './design.svelte.js';

	let { value, onChange, min, max, step, disabled } = $props();
	const look = $derived(glass());
</script>

<Slider
	bind:value={() => value, onChange}
	{min}
	{max}
	step={step > 0 ? step : (max - min) / 1000}
	{disabled}
	style="align-self: stretch; --slider-color: {look.accent}; --slider-track-color: {look.chosen}"
/>
