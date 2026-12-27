---
"@sveltynx/android": minor
"@sveltynx/build": minor
"@sveltynx/kit": minor
"@sveltynx/cli": minor
---

An app chooses how its controls look in `sveltynx.config.js`: `design: { android: 'liquid-glass' }`. Android has `material` (the default), `glass`, `liquid-glass` and `drawn`, and iOS has `system` (the default) and `drawn`.

- `glass` and `liquid-glass` now cover all controls: also `Tabs`, `Switch`, `Checkbox`, `Segments`, `Select`, `Slider` and the bottom sheet. Before it was the bars, buttons and menus.
- With `liquid-glass`, on Android 13 and later, glass bends what is behind its edge, has a line of light around it and lights up under the finger, and the page blurs away under the bars. `<Blur lens={16}>` makes glass of your own.
- `ScrollView` and `List` end above a tab bar that floats.
- What is `position: fixed` on a page stays with it until it is gone, when the user goes back.
- A `Slider` on Android with more than 100 steps starts at its value.

**`controls` is gone from `@sveltynx/kit/components`.** In its place:

| Before | Now |
| --- | --- |
| `controls.style = 'glass'` | `design: { android: 'glass' }` in `sveltynx.config.js`, or `design.set({ android: 'glass' })` while the app runs |
| `controls.native = false` | `design: { android: 'drawn', ios: 'drawn' }` |
| `controls.background`, `controls.accent` | `background` and `primary` in `src/theme.json` |
