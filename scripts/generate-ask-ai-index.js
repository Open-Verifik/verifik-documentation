#!/usr/bin/env node
/**
 * Generates `src/data/ask-ai-index.json` for the client-side "Ask Verifik AI" (Cmd+I) drawer.
 *
 * Scans canonical English documentation referenced by `sidebars.js` (plus key hub docs),
 * excludes legacy duplicates, drafts, and unlisted LSE integration pages,
 * and merges country/category coverage from `src/data/smartcheck-coverage.json`.
 *
 * Target output size: ~180–340 KB for instant (<10ms) client-side scoring and synthesis.
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DOCS_ROOT = path.join(ROOT, "docs");
const SIDEBAR_PATH = path.join(ROOT, "sidebars.js");
const COVERAGE_PATH = path.join(ROOT, "src", "data", "smartcheck-coverage.json");
const OUT_PATH = path.join(ROOT, "src", "data", "ask-ai-index.json");
const METHODS_OUT_PATH = path.join(ROOT, "src", "data", "endpoint-methods.json");

const LOCALE_TREES = [
	{ dir: "docs", prefix: "" },
	{ dir: "docs-es", prefix: "/verifik-es" },
	{ dir: "docs-fr", prefix: "/verifik-fr" },
	{ dir: "docs-pt", prefix: "/verifik-pt" },
	{ dir: "docs-ko", prefix: "/verifik-ko" },
	{ dir: "docs-ja", prefix: "/verifik-ja" },
	{ dir: "docs-zh", prefix: "/verifik-zh" },
];

const EXTS = [".mdx", ".md"];
const SKIP_PATH_SUBSTRINGS = [
	"london-stock-exchange-integration",
	"endpoint-doc-index",
];

const GENERIC_HEADINGS = new Set([
	"headers",
	"request",
	"response",
	"responses",
	"implementation",
	"api reference",
	"endpoint",
	"parameters",
	"query parameters",
	"body parameters",
	"path parameters",
	"common error responses",
	"error responses",
	"related endpoints",
	"related documentation",
]);

const HEADER_PARAM_NAMES = new Set([
	"authorization",
	"content-type",
	"accept",
	"x-cost-center",
	"name",
	"parameter",
	"field",
	"rule",
	"metric",
	"plan",
	"status",
	"code",
	"warning code",
	"http status",
	"column",
	"feature",
	"country",
	"client",
	"type",
]);

function parseFrontmatter(content) {
	const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return { meta: {}, body: content };
	const raw = match[1];
	const body = content.slice(match[0].length);
	const meta = {};
	const keywords = [];
	let inKeywords = false;

	for (const line of raw.split(/\r?\n/)) {
		if (inKeywords) {
			const kwMatch = line.match(/^\s*-\s+(.+)$/);
			if (kwMatch) {
				keywords.push(stripQuotes(kwMatch[1].trim()));
				continue;
			}
			inKeywords = false;
		}
		const sep = line.indexOf(":");
		if (sep < 1) continue;
		const key = line.slice(0, sep).trim();
		const val = line.slice(sep + 1).trim();
		if (key === "keywords") {
			if (val.startsWith("[") && val.endsWith("]")) {
				val
					.slice(1, -1)
					.split(",")
					.forEach((item) => {
						const cleaned = stripQuotes(item.trim());
						if (cleaned) keywords.push(cleaned);
					});
			} else {
				inKeywords = true;
			}
			continue;
		}
		meta[key] = stripQuotes(val);
	}
	meta.keywords = keywords;
	return { meta, body };
}

function stripQuotes(s) {
	if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
		return s.slice(1, -1);
	}
	return s;
}

function normalizeUrl(slug, docId) {
	let raw = slug || `/${docId}`;
	if (!raw.startsWith("/")) raw = `/${raw}`;
	raw = raw.replace(/\/+$/, "");
	if (!raw) return "/";
	return `${raw}/`;
}

function replaceUntilStable(input, regex, replacement) {
	let current = String(input);
	let previous;
	do {
		previous = current;
		regex.lastIndex = 0;
		current = current.replace(regex, replacement);
	} while (current !== previous);
	return current;
}

function stripMdxNoise(body) {
	let out = String(body);
	// Remove export const structuredData/faqData blocks
	out = out.replace(/^export\s+const\s+\w+\s*=\s*[\s\S]*?^\};\s*$/gm, "");
	// Remove import/export lines
	out = out.replace(/^\s*(?:import|export)\s+.*$/gm, "");
	// Remove script tags, including malformed close tags such as </script foo>
	out = replaceUntilStable(out, /<script\b[^>]*>[\s\S]*?<\/script(?:[\s/][^>]*)?>/gi, "");
	// Remove code fences
	out = replaceUntilStable(out, /```[\s\S]*?```/g, " ");
	// Remove markdown headings
	out = out.replace(/^#{1,6}\s+.*$/gm, "");
	// Remove markdown tables
	out = out.replace(/^\|.*\|$/gm, "");
	// Remove admonitions markers
	out = out.replace(/^:::\w*.*$/gm, "");
	// Remove HTML/JSX tags
	out = replaceUntilStable(out, /<[^>]+>/g, " ");
	// Markdown links -> label
	out = out.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
	// Inline formatting
	out = out.replace(/[*_`~]/g, "");
	return out.replace(/\s+/g, " ").trim();
}

function extractMethodAndEndpoint(body, keywords) {
	let method = "";
	let endpoint = "";

	// 1. Check ApiEndpointWorkbench props if present (supports path="...", url="...", endpoint="...")
	const wbStart = body.indexOf("<ApiEndpointWorkbench");
	if (wbStart !== -1) {
		const wbSlice = body.slice(wbStart, wbStart + 1200);
		const wbMethod = wbSlice.match(/\bmethod=["'](GET|POST|PUT|DELETE|PATCH)["']/i);
		const wbPath = wbSlice.match(/\b(?:path|url|endpoint)=["']([^"']+)["']/i);
		if (wbMethod) method = wbMethod[1].toUpperCase();
		if (wbPath) endpoint = normalizeEndpointPath(wbPath[1]);
	}

	// 2. Check explicit markdown endpoint patterns
	if (!endpoint) {
		const patterns = [
			/\b(GET|POST|PUT|DELETE|PATCH)\b\s*[-–—:]?\s*`?(https?:\/\/(?:api|async|ai|mcp)\.verifik\.co\/[^\s`"'<>)]+)`?/i,
			/\*\*(GET|POST|PUT|DELETE|PATCH)\*\*\s*`?(https?:\/\/(?:api|async|ai|mcp)\.verifik\.co\/[^\s`"'<>)]+)`?/i,
			/curl\s+(?:-\w+\s+)*-X\s+(GET|POST|PUT|DELETE|PATCH)\s+["']?(https?:\/\/(?:api|async|ai|mcp)\.verifik\.co\/[^\s"'<>)]+)/i,
			/`?(https?:\/\/(?:api|async|ai|mcp)\.verifik\.co\/v[23]\/[^\s`"'<>)]+)`?/i,
		];
		for (const re of patterns) {
			const m = body.match(re);
			if (m) {
				if (m.length >= 3) {
					if (!method) method = m[1].toUpperCase();
					endpoint = normalizeEndpointPath(m[2]);
				} else {
					endpoint = normalizeEndpointPath(m[1]);
				}
				break;
			}
		}
	}

	// 3. Fallback to keywords
	if (!endpoint && Array.isArray(keywords)) {
		for (const kw of keywords) {
			const m = kw.match(/^(?:(GET|POST|PUT|DELETE|PATCH)\s+)?\/?(v[23]\/[^\s]+)$/i);
			if (m) {
				if (m[1] && !method) method = m[1].toUpperCase();
				endpoint = `/${m[2]}`;
				break;
			}
		}
	}

	if (endpoint && !method) {
		if (/curl\s+[^#\n]*-X\s+(POST|PUT|DELETE|PATCH)/i.test(body)) {
			method = body.match(/curl\s+[^#\n]*-X\s+(POST|PUT|DELETE|PATCH)/i)[1].toUpperCase();
		} else if (/method:\s*["'](POST|PUT|DELETE|PATCH)["']/i.test(body)) {
			method = body.match(/method:\s*["'](POST|PUT|DELETE|PATCH)["']/i)[1].toUpperCase();
		} else {
			method = "GET";
		}
	}

	return { method, endpoint };
}

function normalizeEndpointPath(raw) {
	let cleaned = raw.trim().replace(/[.,;)]+$/, "");
	cleaned = cleaned.split("?")[0];
	cleaned = cleaned.replace(/^https?:\/\/api\.verifik\.co/i, "");
	cleaned = cleaned.replace(/^https?:\/\/verifik\.app/i, "");
	if (cleaned.startsWith("https://")) return cleaned;
	if (!cleaned.startsWith("/")) cleaned = `/${cleaned}`;
	return cleaned;
}

function extractParams(body) {
	const params = [];
	const seen = new Set();

	// Look inside Parameter sections first
	const paramSectionRegex =
		/^#{2,4}\s+(?:Query\s+|Body\s+|Path\s+|Request\s+)?Parameters[\s\S]*?(?=^#{2,3}\s+|\Z)/gim;
	let sections = body.match(paramSectionRegex) || [];
	if (!sections.length) {
		// Also inspect ApiEndpointWorkbench pathParams / queryParams / bodyParams arrays
		const paramPropsRegex = /\b(?:pathParams|queryParams|bodyParams)=\{\[([\s\S]*?)\]\}/g;
		const paramBlocks = [...body.matchAll(paramPropsRegex)].map((m) => m[1]);
		const searchTarget = paramBlocks.length ? paramBlocks.join("\n") : body;
		const nameMatches = searchTarget.matchAll(/["']?name["']?\s*:\s*["']([a-zA-Z0-9_.\-\[\]]{2,40})["']/g);
		for (const m of nameMatches) {
			const name = m[1];
			if (!HEADER_PARAM_NAMES.has(name.toLowerCase()) && !seen.has(name)) {
				seen.add(name);
				params.push(name);
				if (params.length >= 8) break;
			}
		}
		return params;
	}

	for (const sec of sections) {
		for (const line of sec.split(/\r?\n/)) {
			if (!line.trim().startsWith("|")) continue;
			if (/^\|\s*:?-{2,}/.test(line.trim())) continue;
			const cells = line
				.split("|")
				.map((c) => c.trim())
				.filter(Boolean);
			if (cells.length < 2) continue;
			const rawName = cells[0].replace(/[`*\\]/g, "").trim();
			if (!rawName || rawName.length > 42 || /\s/.test(rawName)) continue;
			if (HEADER_PARAM_NAMES.has(rawName.toLowerCase())) continue;
			if (!/^[a-zA-Z_][a-zA-Z0-9_.\-\[\]]*$/.test(rawName)) continue;
			if (!seen.has(rawName)) {
				seen.add(rawName);
				params.push(rawName);
				if (params.length >= 8) return params;
			}
		}
	}

	return params;
}

function extractHeadings(body) {
	const headings = [];
	const seen = new Set();
	for (const line of body.split(/\r?\n/)) {
		const m = line.match(/^#{2,3}\s+(.+)$/);
		if (!m) continue;
		const cleaned = m[1]
			.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
			.replace(/[`*_#]/g, "")
			.replace(/^\d+\.\s+/, "")
			.trim();
		if (!cleaned || cleaned.length > 72) continue;
		const key = cleaned.toLowerCase();
		if (GENERIC_HEADINGS.has(key) || seen.has(key)) continue;
		seen.add(key);
		headings.push(cleaned);
		if (headings.length >= 4) break;
	}
	return headings;
}

function extractSummary(meta, body) {
	const desc = (meta.description || "").replace(/\s+/g, " ").trim();
	// Also grab first meaningful non-heading sentence from body if description is very short
	let extra = "";
	if (desc.length < 105) {
		const clean = stripMdxNoise(body);
		const sentences = clean
			.split(/(?<=[.!?])\s+/)
			.map((s) => s.trim())
			.filter(
				(s) =>
					s.length > 35 &&
					!/^See the product page/i.test(s) &&
					!/^The API reference for this endpoint/i.test(s) &&
					!/^GET |^POST |^PUT |^DELETE /i.test(s)
			);
		for (const s of sentences) {
			if (!desc.toLowerCase().includes(s.slice(0, 35).toLowerCase())) {
				extra = s;
				break;
			}
		}
	}
	let combined = desc && extra ? `${desc} ${extra}` : desc || extra || meta.title || "";
	combined = combined.replace(/\s+/g, " ").trim();
	if (combined.length > 195) {
		combined = `${combined.slice(0, 192).replace(/\s+\S*$/, "")}...`;
	}
	return combined;
}

function extractKeywords(meta, category, endpoint, docId, title, headings) {
	const existing = `${title || ""} ${endpoint || ""}`.toLowerCase();
	const tokens = new Set();
	const add = (str) => {
		if (!str) return;
		const norm = str.toLowerCase().trim();
		if (norm.length < 2 || norm.length > 32) return;
		if (existing.includes(norm)) return;
		tokens.add(norm);
	};

	// Keep concise semantic frontmatter keywords (avoid noisy repeated endpoint URL permutations)
	for (const kw of meta.keywords || []) {
		if (/^https?:\/\//i.test(kw)) continue;
		if (/api\.verifik\.co/i.test(kw)) continue;
		if (/^(?:GET|POST|PUT|DELETE)\s+\/?v[23]\//i.test(kw)) continue;
		if (/^\/?(?:api|v[23])\//i.test(kw)) continue;
		if (/^(?:api|v[23])\s+/i.test(kw)) continue;
		if (/^\/?[a-z]{2}\/[a-z0-9/_-]+$/i.test(kw)) continue;
		add(kw);
		if (tokens.size >= 6) break;
	}

	// Add semantic domain aliases based on category / path
	const lowerId = docId.toLowerCase();
	const lowerCat = (category || "").toLowerCase();
	if (lowerId.includes("business-validation") || lowerCat.includes("business")) {
		add("kyb");
		add("company");
	}
	if (lowerId.includes("identity") || lowerCat.includes("identity")) {
		add("kyc");
	}
	if (lowerId.includes("document-liveness")) {
		add("pad");
		add("anti-spoofing");
		add("calibration");
		add("pricing");
		add("forensic");
	}
	if (lowerId.includes("ai/mcp") || lowerId.includes("ai/skills")) {
		add("mcp");
		add("cursor");
		add("claude");
		add("claude code");
		add("vs code");
		add("codex");
		add("agent");
	}
	if (lowerId.includes("biometrics")) {
		add("face");
		add("ibeta");
		add("liveness");
	}
	if (lowerId.includes("smart-reports") || lowerId.includes("smart-batch")) {
		add("batch");
		add("pdf");
		add("dossier");
	}
	if (lowerId.includes("colombia")) {
		add("cedula");
		add("registraduria");
	}

	return [...tokens].slice(0, 8).join(" ");
}

function scanAllDocs(dir, rel = "", byId = new Map()) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
		if (entry.isDirectory()) {
			scanAllDocs(full, nextRel, byId);
			continue;
		}
		const ext = EXTS.find((e) => entry.name.endsWith(e));
		if (!ext) continue;
		if (SKIP_PATH_SUBSTRINGS.some((s) => nextRel.includes(s))) continue;

		const raw = fs.readFileSync(full, "utf8");
		const { meta, body } = parseFrontmatter(raw);
		if (meta.draft === "true" || meta.unlisted === "true") continue;

		const idPart = meta.id || entry.name.slice(0, -ext.length);
		const docId = rel ? `${rel}/${idPart}` : idPart;
		// Prefer .mdx over .md if collision
		if (byId.has(docId) && ext === ".md") continue;

		byId.set(docId, {
			docId,
			rel: nextRel,
			meta,
			body,
		});
	}
	return byId;
}

function collectSidebarEntries(items, categoryTrail = [], out = []) {
	for (const item of items || []) {
		if (typeof item === "string") {
			out.push({ id: item, category: categoryTrail[0] || "Documentation", subCategory: categoryTrail.slice(1).join(" / ") });
			continue;
		}
		if (item.type === "doc") {
			out.push({
				id: item.id,
				label: item.label || "",
				category: categoryTrail[0] || item.label || "Documentation",
				subCategory: categoryTrail.slice(1).join(" / "),
			});
			continue;
		}
		if (item.type === "category") {
			const nextTrail = [...categoryTrail, item.label];
			if (item.link?.id) {
				out.push({
					id: item.link.id,
					label: item.label || "",
					category: nextTrail[0] || "Documentation",
					subCategory: nextTrail.slice(1).join(" / "),
				});
			}
			collectSidebarEntries(item.items, nextTrail, out);
		}
	}
	return out;
}

function main() {
	const sidebars = require(SIDEBAR_PATH).default;
	const docsById = scanAllDocs(DOCS_ROOT);
	const sidebarEntries = collectSidebarEntries(sidebars.tutorialSidebar);

	// Also ensure key standalone hub docs are included even before/if not in sidebar
	const extraHubIds = ["ai/skills", "demos/index", "sdks/index", "changelog/index"];
	const seenIds = new Set();
	const seenUrls = new Set();
	const orderedEntries = [...sidebarEntries];
	for (const id of extraHubIds) {
		if (docsById.has(id) && !orderedEntries.some((e) => e.id === id)) {
			orderedEntries.push({ id, category: "Developer Hub", subCategory: "" });
		}
	}

	const docs = [];
	for (const entry of orderedEntries) {
		if (seenIds.has(entry.id)) continue;
		const doc = docsById.get(entry.id);
		if (!doc) continue;
		seenIds.add(entry.id);

		const url = normalizeUrl(doc.meta.slug, doc.docId);
		if (seenUrls.has(url)) continue;
		seenUrls.add(url);

		const title = (doc.meta.title || entry.label || doc.docId).trim();
		const { method, endpoint } = extractMethodAndEndpoint(doc.body, doc.meta.keywords);
		const params = extractParams(doc.body);
		const headings = extractHeadings(doc.body);
		const summary = extractSummary(doc.meta, doc.body);
		const keywords = extractKeywords(doc.meta, entry.category, endpoint, doc.docId, title, headings);

		const record = {
			t: title,
			u: url,
			c: entry.category,
			s: summary,
		};
		if (method) record.m = method;
		if (endpoint) record.e = endpoint;
		if (params.length) record.p = params;
		if (headings.length) record.h = headings;
		if (keywords) record.k = keywords;

		docs.push(record);
	}

	// Merge compact country capabilities from smartcheck-coverage.json
	let countries = [];
	let coverageMeta = { countryCount: 0, documentedEndpointCount: 0 };
	if (fs.existsSync(COVERAGE_PATH)) {
		const coverage = JSON.parse(fs.readFileSync(COVERAGE_PATH, "utf8"));
		coverageMeta = {
			countryCount: coverage.countryCount || (coverage.countries || []).length,
			documentedEndpointCount: coverage.documentedEndpointCount || 0,
		};
		countries = (coverage.countries || []).map((c) => ({
			n: c.name,
			f: c.flag || "",
			cd: c.code || "",
			cnt: c.endpointCount || 0,
			cats: (c.categories || []).map((cat) => ({
				n: cat.name,
				cnt: cat.endpointCount || 0,
				u: cat.href || "",
			})),
		}));
	}

	const payload = {
		meta: {
			generatedAt: new Date().toISOString(),
			docCount: docs.length,
			countryCount: coverageMeta.countryCount,
			documentedEndpointCount: coverageMeta.documentedEndpointCount,
		},
		docs,
		countries,
	};

	fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
	const serialized = JSON.stringify(payload);
	fs.writeFileSync(OUT_PATH, serialized, "utf8");

	// Also build compact { "/normalized-path/": "GET"|"POST"|"PUT"|"DELETE"|"PATCH" } map.
	// Stores canonical EN paths + any localized paths whose slug differs from EN (e.g. ES localized slugs)
	// so DocSidebar stays lightweight (~40–60 KB) while resolving 100% of endpoints across all 7 locales
	// via `map[href] || map[stripLocalePrefix(href)]`.
	const NON_ENDPOINT_RE =
		/(?:^|\/)(?:intro|overview|index|access|smartcheck|smartenroll|smartaccess|smart-batch|smart-reports|smart-scan|check-list|business-verification|vehicle-verification|identity-verification|background-check|webhooks|document-liveness|biometric-validations|document-validations|email-validations|phone-validations|app-logins|app-registrations|app-features|persons|collections|credits|cost-centers|projects|project-flows|support-tickets|usage|data-retention|data-retention-overview|mcp|skills|scoring-and-forensics|capture-pricing-and-reliability|face-image-requirements|humanauthn-vs-ur-codes|headless-api-guide|mcp-and-ai-agents|webhook-integration|supported-events|sla-ans-policy|sms-and-whatsapp-prices|the-[^/]+-object|.*-(?:guide|overview|companion|flow|resume|review|policy|roles|visibility|reference|webhooks|prices))$/;

	const enMethods = {};
	const endpointMethods = {};
	for (const tree of LOCALE_TREES) {
		const absDir = path.join(ROOT, tree.dir);
		if (!fs.existsSync(absDir)) continue;
		const localeDocs = scanAllDocs(absDir);
		for (const doc of localeDocs.values()) {
			const hasWorkbench = doc.body.includes("<ApiEndpointWorkbench");
			if (!hasWorkbench && NON_ENDPOINT_RE.test(doc.docId)) continue;
			const { method, endpoint } = extractMethodAndEndpoint(doc.body, doc.meta.keywords);
			if (!method || !endpoint) continue;
			const localPath = normalizeUrl(doc.meta.slug, doc.docId);
			if (!tree.prefix) {
				enMethods[localPath] = method;
				endpointMethods[localPath] = method;
			} else if (enMethods[localPath] !== method) {
				// Only store locale-prefixed entry when slug/method differs from EN (e.g. /verifik-es/identidad/...)
				endpointMethods[`${tree.prefix}${localPath}`] = method;
			}
		}
	}
	const sortedMethods = Object.fromEntries(
		Object.entries(endpointMethods).sort(([a], [b]) => a.localeCompare(b))
	);
	const methodsSerialized = JSON.stringify(sortedMethods);
	fs.writeFileSync(METHODS_OUT_PATH, methodsSerialized, "utf8");

	const sizeKb = (Buffer.byteLength(serialized, "utf8") / 1024).toFixed(1);
	const methodsKb = (Buffer.byteLength(methodsSerialized, "utf8") / 1024).toFixed(1);
	console.log(
		`Generated ${path.relative(ROOT, OUT_PATH)} (${docs.length} docs, ${countries.length} countries, ${sizeKb} KB)`
	);
	console.log(
		`Generated ${path.relative(ROOT, METHODS_OUT_PATH)} (${Object.keys(sortedMethods).length} localized endpoint paths, ${methodsKb} KB)`
	);
}

main();
