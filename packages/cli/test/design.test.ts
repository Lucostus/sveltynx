import { afterAll, expect, test } from "bun:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { readConfig } from "../src/config.js";

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "sveltynx-cli-design-")));
afterAll(() => fs.rmSync(root, { recursive: true }));

async function design(written: string) {
	const app = fs.mkdtempSync(path.join(root, "app-"));
	fs.writeFileSync(
		path.join(app, "sveltynx.config.js"),
		`export default { name: "Design", id: "com.example.design"${written} }`,
	);
	return (await readConfig(app)).design;
}

test("an app has each platform's own controls unless it chooses others", async () => {
	expect(await design("")).toEqual({ android: "material", ios: "system" });
	expect(await design(", design: { android: 'liquid-glass' }")).toEqual({
		android: "liquid-glass",
		ios: "system",
	});
});

test("a design that the platform does not have says which ones it has", async () => {
	await expect(design(", design: { android: 'glas' }")).rejects.toThrow(
		"Choose one of material, glass, liquid-glass, drawn",
	);
	await expect(design(", design: { ios: 'glass' }")).rejects.toThrow("Choose one of system, drawn");
});
