import tokens from "@sveltynx/kit/theme";
import { device, theme } from "sveltynx/device";

/* global __SVELTYNX_DESIGN__ */
/** What `design` in sveltynx.config.js says. The build puts it here. */
const chosen = typeof __SVELTYNX_DESIGN__ === "undefined" ? {} : __SVELTYNX_DESIGN__;

let all = $state.raw({ android: "material", ios: "system", ...chosen });

const DESIGNS = {
	android: ["material", "glass", "liquid-glass", "drawn"],
	ios: ["system", "drawn"],
};

/** How the controls look. See components.ts. */
export const design = {
	get current() {
		return all[device.platform] ?? "drawn";
	},
	set(next) {
		for (const [platform, name] of Object.entries(next)) {
			if (!DESIGNS[platform]?.includes(name))
				throw new Error(
					`There is no design "${name}" for ${platform}. Choose one of ${DESIGNS[platform]?.join(", ") ?? "android and ios"}`,
				);
		}
		all = { ...all, ...next };
	},
};

/** Whether to draw glass in place of Material. */
export function isGlass() {
	return design.current === "glass" || design.current === "liquid-glass";
}

/** Red, green and blue of a color as `src/theme.json` has them. */
function channels(color) {
	const hex = /^#([0-9a-f]{6})/i.exec(color)?.[1];
	if (hex) return [0, 2, 4].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
	return color
		.match(/[\d.]+/g)
		.slice(0, 3)
		.map(Number);
}

/** How glass moves: it overshoots where it is going and comes back, as something soft would. */
export const motion = {
	spring: "cubic-bezier(0.3, 1.6, 0.5, 1)",
	soft: "cubic-bezier(0.25, 1.25, 0.45, 1)",
	out: "cubic-bezier(0.2, 0.8, 0.2, 1)",
};

/** Where the finger is on the page, as `<Blur>` wants it to light up there. */
export function fingerIn(event) {
	const touch = event.touches?.[0] ?? event.changedTouches?.[0];
	return touch ? `${touch.pageX} ${touch.pageY}` : "";
}

/** The looks of glass, light or dark, in the colors of the app's `src/theme.json`. */
export function glass() {
	const dark = theme.current === "dark";
	const isLiquid = design.current === "liquid-glass";
	const c = tokens[theme.current];
	const [red, green, blue] = channels(c.background);
	return {
		/** Whether its edge bends what is behind it, and the page blurs away under the bars. */
		isLiquid,
		tint: dark ? "rgba(44, 44, 48, 0.42)" : "rgba(255, 255, 255, 0.46)",
		/** Goes under the tint on a phone that cannot blur, as text would not be readable. */
		fallback: dark ? "#b3101012" : "#b3f4f4f6",
		/** Without a lens, a plain line is what tells glass from the page. */
		line: isLiquid
			? ""
			: `border: 1px solid ${dark ? "rgba(255, 255, 255, 0.14)" : "rgba(255, 255, 255, 0.6)"};`,
		shadow: dark ? "0 8px 24px rgba(0, 0, 0, 0.4)" : "0 8px 24px rgba(0, 0, 0, 0.12)",
		/** Glass under a finger catches more light. */
		lit: dark ? "rgba(84, 84, 90, 0.42)" : "rgba(255, 255, 255, 0.56)",
		/** A sheet has a lot to read on it, so less shows through. */
		sheet: dark ? "rgba(36, 36, 40, 0.72)" : "rgba(255, 255, 255, 0.74)",
		text: c.foreground,
		muted: c["muted-foreground"],
		chosen: dark ? "rgba(255, 255, 255, 0.14)" : "rgba(0, 0, 0, 0.07)",
		/** What slides over `chosen`, such as the picked one of a few. */
		raised: dark ? "rgba(255, 255, 255, 0.22)" : "#ffffff",
		accent: c.primary,
		onAccent: c["primary-foreground"],
		destructive: c.destructive,
		onDestructive: c["destructive-foreground"],
		/** Glass of a color. */
		filled(color, isLit) {
			const [r, g, b] = channels(color).map((part) => (isLit ? Math.min(255, part + 40) : part));
			return `rgba(${r}, ${g}, ${b}, ${isLit ? 1 : 0.86})`;
		},
		/** The page's color, as see-through as `alpha` says. */
		page: (alpha) => `rgba(${red}, ${green}, ${blue}, ${alpha})`,
	};
}
