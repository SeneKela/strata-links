// Embeds the official IBM Carbon icons into main.js (no network at runtime).
// Usage, from the plugin folder:   npm i @carbon/icons   then   node tools/add-carbon-icons.mjs
import { readFileSync, writeFileSync } from "fs";
import { createRequire } from "module";

// 1) The Carbon way: static ES imports in carbon-icons.mjs (works when Node can resolve '@carbon/icons/es/…').
// 2) Fallback: the same icons through Carbon's CommonJS build ('@carbon/icons/lib/<name>/32').
let icons;
try {
	icons = (await import("./carbon-icons.mjs")).default;
} catch (e) {
	const require = createRequire(import.meta.url);
	const names = [...readFileSync(new URL("./carbon-icons.mjs", import.meta.url), "utf8").matchAll(/@carbon\/icons\/es\/([^/'"]+)\/32/g)].map((m) => m[1]);
	const key = (n) => n;
	icons = {};
	for (const n of names) {
		const m = require(`@carbon/icons/lib/${n}/32`);
		icons[key(n)] = m.default || m;
	}
}

const strip = (n) => ({ elem: n.elem, attrs: n.attrs, content: (n.content || []).map(strip) });
const data = {};
for (const [name, desc] of Object.entries(icons)) {
	if (!desc || desc.elem !== "svg") throw new Error(`Unexpected Carbon descriptor for ${name}`);
	data[name] = strip(desc);
}
const file = new URL("../main.js", import.meta.url);
const src = readFileSync(file, "utf8");
const re = /\/\*@carbon-icons:start\*\/[\s\S]*?\/\*@carbon-icons:end\*\//;
if (!re.test(src)) throw new Error("Marker not found in main.js");
writeFileSync(file, src.replace(re, `/*@carbon-icons:start*/${JSON.stringify(data)}/*@carbon-icons:end*/`));
console.log(`Embedded ${Object.keys(data).length} Carbon icons into main.js`);
