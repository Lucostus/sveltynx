<!-- Every control as glass, over pictures and text. An app chooses one design in sveltynx.config.js. -->
<script lang="ts">
	import { Blur, Button, Checkbox, Header, Image, ScrollView, Segments, Select, Switch, Text, View, design } from '@sveltynx/kit/components';
	import { ui } from '@sveltynx/kit/ui';
	import { onDestroy } from 'svelte';

	design.set({ android: 'liquid-glass' });
	onDestroy(() => design.set({ android: 'material' }));

	// From the example Trails, which says who took them.
	const photos = ['coast-calella', 'beech-trunks', 'ratera-encantats', 'montserrat-cross'];
	const line = 'M4 6h16M4 12h16M4 18h16';
	const tabs = ['Listen', 'Browse', 'Library'].map((label) => ({ href: label, label, iconPath: line }));
	const designs = [
		{ value: 'material', label: 'Material' },
		{ value: 'glass', label: 'Glass' },
		{ value: 'liquid-glass', label: 'Liquid' }
	] as const;
	const sizes = ['Small', 'Medium', 'Large'].map((label) => ({ value: label, label }));
	let active = $state('Listen');
	let on = $state(true);
	let done = $state(true);
	let size = $state('Medium');
	let volume = $state(0.4);
	let name = $state('');
	let sheet = $state(false);
	const menu = ['Share', 'Rename', 'Delete'].map((label) => ({ label, destructive: label === 'Delete' }));
</script>

<View class="h-full bg-background">
	<ScrollView class="h-full">
		<Header title="Glass" back="/" items={[{ label: 'More', icon: line, menu }]} />
		<Image src="/photos/{photos[0]}.webp" alt="" class="h-80 w-full" />
		<View class="flex flex-col gap-4 p-4">
			{#if design.current !== 'system'}
				<Segments items={[...designs]} value={design.current as 'glass'} onchange={(android) => design.set({ android })} />
			{/if}
			<View class="flex flex-row flex-wrap gap-3">
				<Button ontap={() => (sheet = true)}>Sheet</Button>
				<Button variant="outline">Outline</Button>
				<Button variant="destructive">Delete</Button>
				<Button variant="ghost">Ghost</Button>
			</View>
			<Switch bind:checked={on} label="Switch" />
			<Checkbox bind:checked={done} label="Checkbox" />
			<Select items={sizes} bind:value={size} label="Size" />
			<ui.Host>
				<ui.Slider bind:value={volume} />
				<ui.TextInput bind:value={name} placeholder="Name" />
				<ui.Collapsible label="More"><ui.Text>What was hidden.</ui.Text></ui.Collapsible>
			</ui.Host>
		</View>
		{#each photos.slice(1) as photo (photo)}
			<Image src="/photos/{photo}.webp" alt="" class="h-80 w-full" />
			<Text class="p-4 text-lg">Glass bends what is behind its edge, and leaves the middle as it is. Scroll to see it move, and hold a button to see it light up.</Text>
		{/each}
		<View class="h-40" />
	</ScrollView>
	<Blur radius={2} lens={24} class="absolute left-6 top-60 flex h-32 w-72 items-center justify-center rounded-[40px] bg-black/10"><Text class="text-xl text-white">Clear</Text></Blur>
	<ui.TabBar items={tabs} {active} onSelect={(href) => (active = href)} />
	<ui.BottomSheet bind:isPresented={sheet}>
		<ui.Column spacing={12}>
			<ui.Text textStyle={{ fontSize: 20, fontWeight: 600 }}>A sheet</ui.Text>
			<ui.Text>Pull it down, tap next to it or go back.</ui.Text>
			<ui.Button label="Done" onPress={() => (sheet = false)} />
		</ui.Column>
	</ui.BottomSheet>
</View>
