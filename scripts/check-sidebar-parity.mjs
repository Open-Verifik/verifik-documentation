/**
 * Checks that every language menu has the same structure as the English one:
 * same order of categories and pages, same collapse settings, no missing pages.
 *
 * Usage: npm run check-sidebar-parity
 */
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LOCALES = ["es", "fr", "pt", "ko", "ja", "zh"];

/** Every id a sidebar may use for the docs in a folder, with its front matter. */
function readDocs(folder) {
	const docs = new Map();
	const root = path.join(ROOT, folder);
	for (const entry of fs.readdirSync(root, { recursive: true })) {
		const rel = entry.split(path.sep).join("/");
		if (!/\.mdx?$/.test(rel)) continue;
		const text = fs.readFileSync(path.join(root, rel), "utf8");
		const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? "";
		const relNoExt = rel.replace(/\.mdx?$/, "");
		const id = /^id:\s*["']?([^"'\r\n]+)/m.exec(front)?.[1].trim();
		const dir = path.posix.dirname(relNoExt);
		const base = id ?? path.posix.basename(relNoExt);
		docs.set(dir === "." ? base : `${dir}/${base}`, {
			unlisted: /^unlisted:\s*true/m.test(front),
		});
	}
	return docs;
}

async function readSidebar(file) {
	const module = await import(pathToFileURL(path.join(ROOT, file)).href);
	return Object.values(module.default)[0];
}

const idOf = (item) => (typeof item === "string" ? item : item.id);

function compare(en, other, context, trail = []) {
	const { enDocs, docs, problems } = context;
	// Unlisted drafts are not shown in the published menu
	const enItems = en.filter((item) => !enDocs.get(idOf(item))?.unlisted);
	const items = other.filter((item) => !docs.get(idOf(item))?.unlisted);
	const where = trail.join(" > ") || "top level";
	if (enItems.length !== items.length) {
		problems.push(`${where}: English has ${enItems.length} entries, this menu has ${items.length}`);
		return;
	}
	enItems.forEach((enItem, index) => {
		const item = items[index];
		const enType = typeof enItem === "string" ? "doc" : enItem.type;
		const type = typeof item === "string" ? "doc" : item.type;
		const name = enItem.label ?? idOf(enItem);
		if (enType !== type) {
			problems.push(`${where}: "${name}" is a ${enType} in English and a ${type} here`);
			return;
		}
		if (item.label === "") {
			problems.push(`${where}: "${name}" has an empty label`);
		}
		if (type === "doc" && !docs.has(idOf(item))) {
			problems.push(`${where}: page "${idOf(item)}" does not exist`);
		}
		if (type !== "category") return;
		for (const key of ["collapsible", "collapsed", "className"]) {
			if (enItem[key] !== item[key]) {
				problems.push(`${where}: "${name}" has ${key} ${enItem[key]} in English, ${item[key]} here`);
			}
		}
		if (Boolean(enItem.link) !== Boolean(item.link)) {
			problems.push(`${where}: "${name}" has a category page in only one language`);
		}
		if (item.link?.type === "doc" && !docs.has(item.link.id)) {
			problems.push(`${where}: page "${item.link.id}" does not exist`);
		}
		compare(enItem.items, item.items, context, [...trail, name]);
	});
}

const enDocs = readDocs("docs");
const enSidebar = await readSidebar("sidebars.js");
let failed = false;

for (const locale of LOCALES) {
	const problems = [];
	const sidebar = await readSidebar(`sidebars-${locale}.js`);
	compare(enSidebar, sidebar, { enDocs, docs: readDocs(`docs-${locale}`), problems });
	console.log(`${locale}: ${problems.length ? `${problems.length} differences` : "same menu as English"}`);
	for (const problem of problems) console.log(`  - ${problem}`);
	failed ||= problems.length > 0;
}

process.exit(failed ? 1 : 0);
