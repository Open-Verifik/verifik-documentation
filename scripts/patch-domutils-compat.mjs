/**
 * domutils 4.1.2 patches GHSA-67qx-9g9r-35qr and GHSA-42h4-gpjh-8xhf, but it
 * also dropped helpers that cheerio 1.x, cheerio-select, and css-select 5 still
 * import from "domutils" (isTag and related type guards). Restore those helpers
 * on every installed domutils copy after npm install.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MARKER = "/* verifik-domutils-compat */";
const PATCH = `
${MARKER}
export function isTag(node) {
	return Boolean(node && (node.type === "tag" || node.type === "script" || node.type === "style"));
}
export function isCDATA(node) {
	return Boolean(node && node.type === "cdata");
}
export function isText(node) {
	return Boolean(node && node.type === "text");
}
export function isComment(node) {
	return Boolean(node && node.type === "comment");
}
export function isDocument(node) {
	return Boolean(node && node.type === "root");
}
export function hasChildren(node) {
	return Boolean(node && Object.prototype.hasOwnProperty.call(node, "children"));
}
export function findOneChild(test, nodes) {
	return nodes.find(test);
}
`;

function walk(dir, found = []) {
	if (!fs.existsSync(dir)) return found;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			if (entry.name === "domutils") found.push(full);
			else if (entry.name !== ".bin") walk(full, found);
		}
	}
	return found;
}

let patched = 0;
for (const dir of walk(path.join(ROOT, "node_modules"))) {
	const pkgPath = path.join(dir, "package.json");
	const indexPath = path.join(dir, "dist", "index.js");
	if (!fs.existsSync(pkgPath) || !fs.existsSync(indexPath)) continue;
	const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
	if (pkg.name !== "domutils") continue;
	const src = fs.readFileSync(indexPath, "utf8");
	if (src.includes(MARKER) || /\bexport function isTag\b/.test(src) || /\bexports\.isTag\b/.test(src)) {
		continue;
	}
	fs.writeFileSync(indexPath, `${src.trimEnd()}\n${PATCH}`);
	patched += 1;
}

if (patched > 0) {
	console.log(`patched ${patched} domutils install(s) with cheerio compatibility helpers`);
}
