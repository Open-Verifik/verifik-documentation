#!/usr/bin/env node
/**
 * Generates Verifik's Agent-Native Documentation Layer.
 *
 * Modes:
 *   --prebuild  Generates static/llms.txt, static/llms-full.txt, static/llms-api.txt,
 *               static/skill.md, static/skills/*.md, static/openapi.json, and static/_headers.
 *   --postbuild Emits clean raw .md mirrors into build/ for every canonical doc route
 *               (both /route.md and /route/index.md) and verifies build/_headers.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const DOCS_ROOT = path.join(ROOT, "docs");
const STATIC_ROOT = path.join(ROOT, "static");
const BUILD_ROOT = path.join(ROOT, "build");
const COVERAGE_PATH = path.join(ROOT, "src", "data", "smartcheck-coverage.json");
const INVENTORY_PATH = path.join(ROOT, "internal", "docs-i18n-inventory.json");

const SITE = "https://docs.verifik.co";
const EXTS = [".mdx", ".md"];

const DOC_TREES = [
	{ dir: "docs", basePath: "", sidebarFile: "sidebars.js", isPrimary: true },
	{ dir: "docs-es", basePath: "verifik-es", sidebarFile: "sidebars-es.js", isPrimary: false },
	{ dir: "docs-fr", basePath: "verifik-fr", sidebarFile: "sidebars-fr.js", isPrimary: false },
	{ dir: "docs-pt", basePath: "verifik-pt", sidebarFile: "sidebars-pt.js", isPrimary: false },
	{ dir: "docs-ko", basePath: "verifik-ko", sidebarFile: "sidebars-ko.js", isPrimary: false },
	{ dir: "docs-ja", basePath: "verifik-ja", sidebarFile: "sidebars-ja.js", isPrimary: false },
	{ dir: "docs-zh", basePath: "verifik-zh", sidebarFile: "sidebars-zh.js", isPrimary: false },
];

const COUNTRY_SEGMENTS = new Map([
	["co", "Colombia"],
	["mx", "Mexico"],
	["br", "Brazil"],
	["ar", "Argentina"],
	["cl", "Chile"],
	["pe", "Peru"],
	["ec", "Ecuador"],
	["ve", "Venezuela"],
	["pa", "Panama"],
	["gt", "Guatemala"],
	["cr", "Costa Rica"],
	["do", "Dominican Republic"],
	["hn", "Honduras"],
	["ni", "Nicaragua"],
	["sv", "El Salvador"],
	["bo", "Bolivia"],
	["uy", "Uruguay"],
	["py", "Paraguay"],
	["us", "United States"],
	["es", "Spain"],
	["in", "India"],
	["au", "Australia"],
	["be", "Belgium"],
	["cz", "Czechia"],
	["dk", "Denmark"],
	["ee", "Estonia"],
	["fi", "Finland"],
	["fr", "France"],
	["gb", "United Kingdom"],
	["il", "Israel"],
	["jp", "Japan"],
	["lv", "Latvia"],
	["nz", "New Zealand"],
	["no", "Norway"],
	["pl", "Poland"],
	["pt", "Portugal"],
	["pr", "Puerto Rico"],
	["ro", "Romania"],
	["sg", "Singapore"],
	["sk", "Slovakia"],
	["ch", "Switzerland"],
	["tw", "Taiwan"],
	["tt", "Trinidad and Tobago"],
	["ca", "Canada"],
	["de", "Germany"],
	["it", "Italy"],
	["nl", "Netherlands"],
	["se", "Sweden"],
	["eu", "European Union"],
]);

const MODULAR_SKILLS = [
	{
		file: "verifik-kyc-smartenroll.md",
		name: "verifik-kyc-smartenroll",
		title: "Verifik KYC & SmartEnroll",
		description: "Hosted and self-hosted KYC onboarding, App Registrations, resumable links, document + face verification, webhooks, and admin KYC review.",
	},
	{
		file: "verifik-kyb-business.md",
		name: "verifik-kyb-business",
		title: "Verifik KYB & Business Verification",
		description: "Company registry lookups across Colombia (RUES v3, DIAN), Mexico (SAT/RFC), Brazil (CNPJ), Peru (SUNAT), Chile (SII), UK Companies House, EU VIES VAT, and GLEIF LEI.",
	},
	{
		file: "verifik-document-liveness.md",
		name: "verifik-document-liveness",
		title: "Verifik Document Liveness (Anti-Spoofing)",
		description: "Real-time document presentation attack detection (Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation), calibrations, and AI forensic analysis.",
	},
	{
		file: "verifik-biometrics-liveness.md",
		name: "verifik-biometrics-liveness",
		title: "Verifik Biometrics & Face Recognition",
		description: "iBeta Level 2 passive face liveness, 1:1 compare, combined compare-with-liveness, 1:N face search, collections, persons, and ZK HumanAuthn proofs.",
	},
	{
		file: "verifik-smartaccess-auth.md",
		name: "verifik-smartaccess-auth",
		title: "Verifik SmartAccess & Step-Up Auth",
		description: "Passwordless OTP, passkeys, magic links, TOTP MFA, OIDC, JWKS, and action-bound fail-closed AAL2 Step-Up Authentication.",
	},
	{
		file: "verifik-smartreports-batch.md",
		name: "verifik-smartreports-batch",
		title: "Verifik SmartReports & SmartBatch",
		description: "Chained multi-source verification recipes, async queue gateway (async.verifik.co), scored HTML/PDF compliance dossiers, and SmartReports MCP.",
	},
	{
		file: "verifik-mcp.md",
		name: "verifik-mcp",
		title: "Verifik MCP Integration & Safety",
		description: "Connect Claude Code, Cursor, VS Code, Codex, Windsurf, and ChatGPT to Hosted MCP (mcp.verifik.co/mcp) or Local stdio (@verifik/mcp) with safe catalog discovery.",
	},
];

function loadCoverage() {
	if (!fs.existsSync(COVERAGE_PATH)) {
		return { countryCount: 51, documentedEndpointCount: 240, categoryCount: 8, countries: [] };
	}
	try {
		const data = JSON.parse(fs.readFileSync(COVERAGE_PATH, "utf8"));
		return {
			...data,
			countryCount: data.countryCount ?? data.summary?.countries ?? 51,
			documentedEndpointCount: data.documentedEndpointCount ?? data.summary?.endpoints ?? 240,
			categoryCount: data.categoryCount ?? 8,
		};
	} catch {
		return { countryCount: 51, documentedEndpointCount: 240, categoryCount: 8, countries: [] };
	}
}

function loadSidebar(sidebarFile) {
	const abs = path.join(ROOT, sidebarFile);
	if (!fs.existsSync(abs)) return [];
	try {
		delete require.cache[require.resolve(abs)];
		const mod = require(abs);
		const obj = mod.default || mod;
		return obj.tutorialSidebar || Object.values(obj)[0] || [];
	} catch {
		return [];
	}
}

function parseFrontmatter(content) {
	const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return {};
	const out = {};
	for (const line of match[1].split(/\r?\n/)) {
		const sep = line.indexOf(":");
		if (sep < 1) continue;
		const key = line.slice(0, sep).trim();
		if (!/^[A-Za-z0-9_-]+$/.test(key)) continue;
		let val = line.slice(sep + 1).trim();
		if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
			const isDouble = val.startsWith('"');
			val = val.slice(1, -1);
			if (isDouble) {
				val = val
					.replace(/\\U([0-9A-Fa-f]{8})/g, (_m, hex) => String.fromCodePoint(parseInt(hex, 16)))
					.replace(/\\u([0-9A-Fa-f]{4})/g, (_m, hex) => String.fromCharCode(parseInt(hex, 16)))
					.replace(/\\"/g, '"');
			}
		}
		out[key] = val;
	}
	return out;
}

function normalizeRouteSlug(slug, basePath = "") {
	let clean = String(slug || "").trim();
	if (!clean.startsWith("/")) clean = `/${clean}`;
	clean = clean.replace(/\/+/g, "/");
	if (clean.length > 1 && clean.endsWith("/")) clean = clean.slice(0, -1);
	if (basePath) {
		const prefix = `/${basePath.replace(/^\/+|\/+$/g, "")}`;
		if (clean === "/") return prefix;
		if (!clean.startsWith(`${prefix}/`) && clean !== prefix) {
			return `${prefix}${clean}`;
		}
	}
	return clean;
}

function routeToHtmlUrl(route) {
	if (!route || route === "/") return `${SITE}/`;
	const normalized = route.startsWith("/") ? route : `/${route}`;
	return `${SITE}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}

function routeToMdUrl(route) {
	if (!route || route === "/") return `${SITE}/index.md`;
	const trimmed = route.replace(/^\/+|\/+$/g, "");
	return `${SITE}/${trimmed}.md`;
}

function collectSidebarDocIds(items, set = new Set()) {
	for (const raw of items || []) {
		if (typeof raw === "string") {
			set.add(raw);
			continue;
		}
		if (raw && raw.type === "doc" && raw.id) {
			set.add(raw.id);
			continue;
		}
		if (raw && raw.type === "category") {
			if (raw.link?.id) set.add(raw.link.id);
			collectSidebarDocIds(raw.items, set);
		}
	}
	return set;
}

function indexDocTree(treeDir, basePath = "", sidebarIds = new Set()) {
	const byId = new Map();
	const byRoute = new Map();
	if (!fs.existsSync(treeDir)) return { byId, byRoute };

	function walk(dir, rel = "") {
		for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
			const full = path.join(dir, entry.name);
			if (entry.isDirectory()) {
				walk(full, rel ? `${rel}/${entry.name}` : entry.name);
				continue;
			}
			const ext = EXTS.find((candidate) => entry.name.endsWith(candidate));
			if (!ext) continue;
			const raw = fs.readFileSync(full, "utf8");
			const meta = parseFrontmatter(raw);
			if (meta.draft === "true") continue;

			const baseName = entry.name.slice(0, -ext.length);
			const idPart = meta.id || baseName;
			const docId = rel ? `${rel}/${idPart}` : idPart;
			const defaultSlug = baseName === "index" && rel ? `/${rel}` : `/${docId}`;
			const route = normalizeRouteSlug(meta.slug || defaultSlug, basePath);
			const inSidebar = sidebarIds.has(docId);

			const record = {
				id: docId,
				relPath: rel ? `${rel}/${entry.name}` : entry.name,
				absPath: full,
				title: meta.title || meta.sidebar_label || idPart,
				sidebarLabel: meta.sidebar_label || meta.title || idPart,
				description: meta.description || "",
				unlisted: meta.unlisted === "true",
				route,
				htmlUrl: routeToHtmlUrl(route),
				mdUrl: routeToMdUrl(route),
				inSidebar,
			};

			// Prefer sidebar-referenced doc, then .mdx over .md
			const existingById = byId.get(docId);
			if (!existingById || (inSidebar && !existingById.inSidebar) || (ext === ".mdx" && !existingById.absPath.endsWith(".mdx"))) {
				byId.set(docId, record);
			}

			const existingByRoute = byRoute.get(route);
			if (
				!existingByRoute ||
				(inSidebar && !existingByRoute.inSidebar) ||
				(inSidebar === existingByRoute.inSidebar && ext === ".mdx" && !existingByRoute.absPath.endsWith(".mdx"))
			) {
				byRoute.set(route, record);
			}
		}
	}

	walk(treeDir);
	return { byId, byRoute };
}

function extractBalancedExpr(source, startIdx) {
	let depth = 0;
	let inSingle = false;
	let inDouble = false;
	let inTemplate = false;
	let escaped = false;
	for (let i = startIdx; i < source.length; i += 1) {
		const ch = source[i];
		if (escaped) {
			escaped = false;
			continue;
		}
		if (ch === "\\" && (inSingle || inDouble || inTemplate)) {
			escaped = true;
			continue;
		}
		if (!inDouble && !inTemplate && ch === "'") {
			inSingle = !inSingle;
			continue;
		}
		if (!inSingle && !inTemplate && ch === '"') {
			inDouble = !inDouble;
			continue;
		}
		if (!inSingle && !inDouble && ch === "`") {
			inTemplate = !inTemplate;
			continue;
		}
		if (inSingle || inDouble || inTemplate) continue;
		if (ch === "{") depth += 1;
		else if (ch === "}") {
			depth -= 1;
			if (depth === 0) return source.slice(startIdx + 1, i);
		}
	}
	return null;
}

function evalJsxPropValue(attrs, propName) {
	const strMatch = attrs.match(new RegExp(`\\b${propName}\\s*=\\s*"([^"]*)"`));
	if (strMatch) return strMatch[1];
	const exprMatch = new RegExp(`\\b${propName}\\s*=\\s*\\{`).exec(attrs);
	if (!exprMatch) return undefined;
	const braceStart = exprMatch.index + exprMatch[0].length - 1;
	const expr = extractBalancedExpr(attrs, braceStart);
	if (!expr) return undefined;
	try {
		return vm.runInNewContext(`(${expr})`, Object.create(null), { timeout: 250 });
	} catch {
		return undefined;
	}
}

function renderParamsTable(title, params) {
	if (!Array.isArray(params) || !params.length) return [];
	const out = [
		`### ${title}`,
		"",
		"| Parameter | Type | Required | Default | Description |",
		"| :--- | :--- | :--- | :--- | :--- |",
	];
	for (const p of params) {
		if (!p || !p.name) continue;
		const req = p.required === true ? "Yes" : p.required === "conditional" ? "Conditional" : "No";
		const def = p.default !== undefined ? `\`${String(p.default)}\`` : "—";
		const enumStr = Array.isArray(p.enum) && p.enum.length ? ` Values: ${p.enum.map((v) => `\`${v}\``).join(", ")}.` : "";
		const desc = `${String(p.description || "").replace(/\s+/g, " ").replace(/\|/g, "\\|")}${enumStr}`.trim();
		out.push(`| \`${p.name}\` | \`${p.type || "string"}\` | ${req} | ${def} | ${desc} |`);
	}
	out.push("");
	return out;
}

function renderWorkbenchMarkdown(attrs) {
	const method = (evalJsxPropValue(attrs, "method") || "").toUpperCase();
	const apiPath = evalJsxPropValue(attrs, "path") || evalJsxPropValue(attrs, "endpoint") || "";
	const baseUrl = evalJsxPropValue(attrs, "baseUrl") || "https://api.verifik.co";
	const summary = evalJsxPropValue(attrs, "summary");
	const headers = evalJsxPropValue(attrs, "headers");
	const pathParams = evalJsxPropValue(attrs, "pathParams");
	const queryParams = evalJsxPropValue(attrs, "queryParams");
	const bodyParams = evalJsxPropValue(attrs, "bodyParams");
	const paramFootnote = evalJsxPropValue(attrs, "paramFootnote");
	const sampleQuery = evalJsxPropValue(attrs, "sampleQuery");
	const sampleBody = evalJsxPropValue(attrs, "sampleBody");
	const responses = evalJsxPropValue(attrs, "responses");

	if (!method || !apiPath) return "";
	const fullUrl = apiPath.startsWith("http") ? apiPath : `${baseUrl}${apiPath.startsWith("/") ? apiPath : `/${apiPath}`}`;
	const lines = ["", "### Endpoint", "", `**${method}** \`${fullUrl}\``, ""];
	if (summary) lines.push(summary, "");

	if (Array.isArray(headers) && headers.length) {
		lines.push("### Headers", "", "| Name | Value | Required |", "| :--- | :--- | :--- |");
		for (const h of headers) {
			if (!h || !h.name) continue;
			lines.push(`| \`${h.name}\` | \`${h.value || ""}\` | ${h.required ? "Yes" : "No"} |`);
		}
		lines.push("");
	}

	lines.push(...renderParamsTable("Path Parameters", pathParams));
	lines.push(...renderParamsTable("Query Parameters", queryParams));
	lines.push(...renderParamsTable("Body Parameters", bodyParams));
	if (paramFootnote) lines.push(paramFootnote, "");

	if (sampleQuery && typeof sampleQuery === "object") {
		lines.push("### Example Query", "", "```json", JSON.stringify(sampleQuery, null, 2), "```", "");
	}
	if (sampleBody && typeof sampleBody === "object") {
		lines.push("### Example Request Body", "", "```json", JSON.stringify(sampleBody, null, 2), "```", "");
	}

	if (Array.isArray(responses) && responses.length) {
		lines.push("### Sample Responses", "");
		for (const resp of responses.slice(0, 3)) {
			if (!resp || resp.body === undefined) continue;
			lines.push(`#### ${resp.label || resp.status}`, "");
			if (resp.description) lines.push(resp.description, "");
			lines.push("```json", JSON.stringify(resp.body, null, 2), "```", "");
		}
	}

	return lines.join("\n");
}

/**
 * Strips MDX imports/exports, JSON-LD scripts, and JSX component boilerplate
 * while preserving fenced code blocks, headings, endpoint URLs, tables, and prose.
 */
function stripJsxSegment(segment) {
	let out = segment;

	// Remove multi-line and single-line ES imports
	out = out.replace(/^[ \t]*import\s+(?:[\s\S]*?\s+from\s+)?["'][^"']+["'];?[ \t]*$/gm, "");

	// Remove export const/let/var blocks (e.g., structuredData objects)
	out = out.replace(/^[ \t]*export\s+(?:const|let|var)\s+[A-Za-z0-9_$]+\s*=\s*\{[\s\S]*?\n\};?[ \t]*$/gm, "");
	out = out.replace(/^[ \t]*export\s+(?:default|const|let|var|function)\b[^\n]*$/gm, "");

	// Remove JSON-LD <script .../> and <script>...</script>
	out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
	out = out.replace(/<script\b[^>]*\/>/gi, "");

	// Remove HTML comments
	out = out.replace(/<!--[\s\S]*?-->/g, "");

	// Convert <ApiEndpointWorkbench ... /> into full Markdown endpoint docs (method, URL, headers, params, samples)
	out = out.replace(/<ApiEndpointWorkbench\b([\s\S]*?)\/>/g, (_match, attrs) => renderWorkbenchMarkdown(attrs));

	// Convert <Card ... /> into clean markdown list items
	out = out.replace(/<Card\b([\s\S]*?)\/>/g, (_match, attrs) => {
		const title = (attrs.match(/\btitle\s*=\s*["']([^"']+)["']/) || [])[1];
		const desc = (attrs.match(/\bdescription\s*=\s*["']([^"']+)["']/) || [])[1];
		const link = (attrs.match(/\blink\s*=\s*["']([^"']+)["']/) || [])[1];
		if (!title) return "";
		const target = link ? `[${title}](${link})` : `**${title}**`;
		return desc ? `- ${target}: ${desc}` : `- ${target}`;
	});

	// Convert <TabItem ... label="Node.js"> into readable headings
	out = out.replace(/<TabItem\b[^>]*\blabel\s*=\s*["']([^"']+)["'][^>]*>/g, "\n#### $1\n");
	out = out.replace(/<\/?TabItem\b[^>]*>/g, "");
	out = out.replace(/<\/?Tabs\b[^>]*>/g, "");

	// Strip self-closing custom JSX components (PascalCase)
	out = out.replace(/<[A-Z][A-Za-z0-9_]*\b[\s\S]*?\/>/g, "");
	// Strip opening/closing custom JSX component tags while keeping inner markdown text
	out = out.replace(/<\/?[A-Z][A-Za-z0-9_]*\b[^>]*>/g, "");

	// Convert <br>, <br/>, <br /> to newlines (keep pipe tables intact if inline)
	out = out.replace(/<br\s*\/?>/gi, " ");

	// Convert <a href="...">text</a> into markdown links
	out = out.replace(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_m, href, text) => {
		const cleanText = text.replace(/<[^>]+>/g, "").trim();
		return cleanText ? `[${cleanText}](${href})` : href;
	});

	// Convert Docusaurus admonitions :::type Title ... ::: to clean blockquotes
	out = out.replace(/^:::(note|tip|info|warning|caution|danger)(?:[ \t]+([^\n]+))?\r?$/gm, (_m, kind, title) => {
		const label = title ? `${kind.toUpperCase()}: ${title.trim()}` : kind.toUpperCase();
		return `> **${label}**`;
	});
	out = out.replace(/^:::[ \t]*$/gm, "");

	// Strip structural HTML wrapper tags while keeping inner text
	out = out.replace(/<\/?(?:div|span|section|article|header|footer|aside|main|nav|figure|figcaption|details|summary|p|small|strong|em|sup|sub|img)\b[^>]*>/gi, (tag) => {
		if (/^<strong\b/i.test(tag) || /^<\/strong>/i.test(tag)) return "**";
		if (/^<em\b/i.test(tag) || /^<\/em>/i.test(tag)) return "*";
		if (/^<img\b/i.test(tag)) {
			const alt = (tag.match(/\balt\s*=\s*["']([^"']*)["']/i) || [])[1] || "";
			const src = (tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i) || [])[1] || "";
			return src ? `![${alt}](${src})` : "";
		}
		return "";
	});

	// Remove pathname:/// prefix used by Docusaurus static links
	out = out.replace(/pathname:\/\/\//g, `${SITE}/`);

	return out;
}

function cleanMdxToMarkdown(rawContent, { title = "", description = "", canonicalUrl = "" } = {}) {
	// Strip frontmatter
	let body = rawContent.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");

	// Split by fenced code blocks so code examples remain 100% untouched
	const parts = body.split(/(^```[\s\S]*?^```|^~~~[\s\S]*?^~~~)/gm);
	const cleanedParts = parts.map((part, idx) => {
		if (idx % 2 === 1) return part; // inside fenced code block
		return stripJsxSegment(part);
	});

	let cleaned = cleanedParts
		.join("")
		.replace(/\r\n/g, "\n")
		.replace(/[ \t]+\n/g, "\n")
		.replace(/\n{3,}/g, "\n\n")
		.trim();

	const headerLines = [];
	if (title && !/^#\s+/.test(cleaned)) {
		headerLines.push(`# ${title}`, "");
	}
	if (description && !cleaned.includes(description.slice(0, 40))) {
		headerLines.push(`> ${description}`, "");
	}
	if (canonicalUrl) {
		headerLines.push(`> Canonical docs: ${canonicalUrl}`, "");
	}

	if (headerLines.length > 0) {
		if (/^#\s+/.test(cleaned)) {
			const firstNl = cleaned.indexOf("\n");
			const h1 = firstNl === -1 ? cleaned : cleaned.slice(0, firstNl);
			const rest = firstNl === -1 ? "" : cleaned.slice(firstNl + 1).trim();
			const metaBlock = [];
			if (description) metaBlock.push(`> ${description}`);
			if (canonicalUrl) metaBlock.push(`> Canonical docs: ${canonicalUrl}`);
			cleaned = `${h1}\n\n${metaBlock.join("\n")}\n\n${rest}`.trim();
		} else {
			cleaned = `${headerLines.join("\n")}${cleaned}`.trim();
		}
	}

	return `${cleaned}\n`;
}

function detectHttpMethod(rawContent, endpointPath) {
	const ep = String(endpointPath || "").toLowerCase();
	const snippet = rawContent.slice(0, 6000);

	// 1. Explicit "**POST** `https://api.verifik.co/..." or "POST https://api.verifik.co/..."
	const explicit =
		snippet.match(/\*\*(GET|POST|PUT|PATCH|DELETE)\*\*\s+`?https?:\/\/api\.verifik\.co/i) ||
		snippet.match(/###\s+Endpoint[\s\S]{0,200}?\b(GET|POST|PUT|PATCH|DELETE)\s+https?:\/\//i) ||
		snippet.match(/\bmethod\s*:\s*["'](GET|POST|PUT|PATCH|DELETE)["']/i) ||
		snippet.match(/\bcurl\s+-X\s+(GET|POST|PUT|PATCH|DELETE)\b/i) ||
		snippet.match(/\baxios\.(get|post|put|patch|delete)\s*\(/i) ||
		snippet.match(/\brequests\.(get|post|put|patch|delete)\s*\(/i);
	if (explicit) return explicit[1].toUpperCase();

	// 2. Semantic path fallback
	if (
		ep.includes("document-liveness") ||
		ep.includes("face-recognition/") ||
		ep.includes("ocr/") ||
		ep.includes("smart-reports/run") ||
		ep.includes("resend-link") ||
		ep.includes("step-up") ||
		ep.includes("erase") ||
		ep.includes("communication/")
	) {
		return "POST";
	}
	if (ep.includes("/sync")) return "PUT";
	if (ep.includes("/data")) return "DELETE";
	return "GET";
}

function detectCountryLabel(endpointPath, relPath) {
	const parts = String(endpointPath || "")
		.replace(/^\/+/, "")
		.split("/")
		.filter(Boolean);
	if ((parts[0] === "v2" || parts[0] === "v3") && parts[1]) {
		const seg = parts[1].toLowerCase();
		if (COUNTRY_SEGMENTS.has(seg)) return COUNTRY_SEGMENTS.get(seg);
	}
	const lowerRel = String(relPath || "").toLowerCase();
	if (lowerRel.includes("colombia")) return "Colombia";
	if (lowerRel.includes("mexico")) return "Mexico";
	if (lowerRel.includes("brazil")) return "Brazil";
	if (lowerRel.includes("peru")) return "Peru";
	if (lowerRel.includes("chile")) return "Chile";
	if (lowerRel.includes("argentina")) return "Argentina";
	if (lowerRel.includes("usa") || lowerRel.includes("united-states")) return "United States";
	if (lowerRel.includes("spain")) return "Spain";
	return "Global";
}

function collectSidebarDocs(items, docsById, out = []) {
	for (const raw of items || []) {
		if (typeof raw === "string") {
			const doc = docsById.get(raw);
			if (doc && !doc.unlisted) out.push({ ...doc, label: doc.title });
			continue;
		}
		if (raw && raw.type === "doc") {
			const doc = docsById.get(raw.id);
			if (doc && !doc.unlisted) out.push({ ...doc, label: raw.label || doc.title });
			continue;
		}
		if (raw && raw.type === "category") {
			if (raw.link?.id) {
				const doc = docsById.get(raw.link.id);
				if (doc && !doc.unlisted) out.push({ ...doc, label: raw.label || doc.title });
			}
			collectSidebarDocs(raw.items, docsById, out);
		}
	}
	return out;
}

function generateLlmsTxt(enIndex, sidebar, coverage) {
	const countryCount = coverage.countryCount;
	const endpointCount = coverage.documentedEndpointCount;

	const lines = [
		"# Verifik — Identity, Business, Vehicle, Biometrics & Background Verification",
		"",
		`> Verifik unifies ${endpointCount}+ official government and compliance verification sources across ${countryCount} countries/regions with hosted KYC (SmartEnroll), passwordless & OIDC authentication (SmartAccess), anti-spoofing (Document Liveness & iBeta Level 2 Biometrics), OCR (SmartScan), chained bulk orchestration (SmartBatch), scored HTML/PDF dossiers (SmartReports), and live account-scoped AI tooling (Verifik MCP).`,
		"",
		"## Machine-Readable Documentation & Agent Entrypoints",
		"",
		`- [Complete Platform Markdown Bundle (llms-full.txt)](${SITE}/llms-full.txt): Single-file clean Markdown covering Verifik's core platform, auth, KYC, biometrics, OCR, SmartReports, webhooks, MCP, and top country APIs.`,
		`- [Compact API Endpoint Index (llms-api.txt)](${SITE}/llms-api.txt): Pipe-delimited machine-readable cheat-sheet (\`METHOD | PATH | TITLE | COUNTRY | MD_URL\`) across all documented REST endpoints.`,
		`- [Root Agent Skill (skill.md)](${SITE}/skill.md): Canonical onboarding skill for Claude Code, Cursor, Codex, Antigravity, and autonomous agents (includes MCP free-discovery safety rules and modular skill links).`,
		`- [OpenAPI 3.1 Specification (openapi.json)](${SITE}/openapi.json): Valid OpenAPI 3.1.0 spec for Verifik's flagship REST endpoints with \`BearerAuth\` security scheme and server URLs.`,
		`- **Raw Markdown Mirrors**: Every documentation page is mirrored as clean raw Markdown by appending \`.md\` to its route (for example \`${SITE}/intro.md\`, \`${SITE}/api-reference/overview.md\`, \`${SITE}/identity/colombia.md\`, \`${SITE}/resources/create-a-document-liveness.md\`).`,
		"",
		"## Modular Domain Skills",
		"",
		...MODULAR_SKILLS.map((s) => `- [${s.title}](${SITE}/skills/${s.file}): ${s.description}`),
		"",
		"## MCP Servers (Live Account-Scoped Discovery)",
		"",
		"- **Hosted Public Catalog MCP (Streamable HTTP)**: `https://mcp.verifik.co/mcp` — send `Authorization: Bearer <VERIFIK_API_TOKEN>` per request.",
		"- **Local Stdio MCP Package**: `npx -y @verifik/mcp` — configure `VERIFIK_API_TOKEN` and `VERIFIK_API_BASE=https://api.verifik.co`.",
		"- **SmartReports MCP**: `https://ai.verifik.co/mcp` — dedicated to SmartReports & Smart-Agent workflows (do not substitute for `mcp.verifik.co/mcp`).",
		`- **Setup & Interactive Config Builder**: [AI & MCP Guide](${SITE}/ai/mcp.md) · [Agent Skills Guide](${SITE}/ai/skills.md)`,
		"",
		"## Start Here: What Are You Trying to Do?",
		"",
		`- Choose your REST integration path (Hosted Flows, Standalone APIs, SmartBatch & SmartReports, Management API): [API Reference Overview](${SITE}/api-reference/overview.md)`,
		`- Connect Claude, Cursor, VS Code, Windsurf, or Codex to your account catalog: [AI & MCP Guide](${SITE}/ai/mcp.md)`,
		`- Install Verifik Agent Skills in Claude Code, Cursor, Codex, or Antigravity: [Agent Skills](${SITE}/ai/skills.md)`,
		`- Search and test ${countryCount} country verification sources: [SmartCheck Coverage](${SITE}/smartcheck.md)`,
		`- Launch hosted KYC onboarding: [SmartEnroll](${SITE}/smartenroll.md) and [SmartEnroll API Companion](${SITE}/smartenroll/api-companion.md)`,
		`- Implement passwordless login, OIDC, passkeys, TOTP MFA, or step-up auth: [SmartAccess](${SITE}/smartaccess.md) and [Step-Up Auth](${SITE}/access/step-up-authentication.md)`,
		`- Detect document screen replays, printouts, swapped portraits, or digital edits: [Document Liveness](${SITE}/resources/create-a-document-liveness.md)`,
		`- Run iBeta Level 2 face liveness, 1:1 compare, 1:N search, or ZK HumanAuthn proofs: [Face Liveness](${SITE}/biometrics/liveness.md)`,
		`- Run async queues or chained multi-source PDF reports: [SmartBatch](${SITE}/smart-batch.md) and [SmartReports](${SITE}/smart-reports.md)`,
		`- Look up any raw API path by URL: [Endpoint URL -> Doc Index](${SITE}/reference/endpoint-doc-index.md)`,
		"",
		"## Base URLs, Authentication & Agent Safety Rules",
		"",
		"- Primary REST API: `https://api.verifik.co` (`/v2/...`, `/v3/...`)",
		"- Async Queue Gateway: `https://async.verifik.co` (append `type=queue` on catalog endpoints for HTTP `202` queued processing)",
		"- Smart-Agent & SmartReports Proxy: `https://ai.verifik.co` (accepts per-client `Authorization: Bearer <VERIFIK_TOKEN>`)",
		"- Authentication header: `Authorization: Bearer <VERIFIK_TOKEN>` (server-side only; never expose tokens in browser bundles)",
		"- Optional cost allocation header: `x-cost-center: <CODE_OR_ID>`",
		"- AI agent safety rule: call `verifik_list_catalog` and `verifik_get_feature` (both free) before calling paid country endpoints. No general public sandbox key is published — never invent `vk_test_` keys; ask for explicit human confirmation (`AWAITING_HUMAN`) before executing credit-consuming live registry lookups.",
		"",
		"## Core Documentation Map by Product (Markdown Mirrors)",
		"",
	];

	for (const top of sidebar) {
		if (typeof top === "string" || top.type === "doc") {
			const id = typeof top === "string" ? top : top.id;
			const doc = enIndex.byId.get(id);
			if (doc && !doc.unlisted) {
				lines.push(`- [${top.label || doc.title}](${doc.mdUrl})${doc.description ? `: ${doc.description}` : ""}`);
			}
			continue;
		}
		if (top.type === "category") {
			const docs = collectSidebarDocs([top], enIndex.byId);
			if (!docs.length) continue;
			lines.push("", `### ${top.label}`, "");
			const seen = new Set();
			for (const item of docs) {
				if (seen.has(item.mdUrl)) continue;
				seen.add(item.mdUrl);
				const desc = item.description ? `: ${item.description}` : "";
				lines.push(`- [${item.label}](${item.mdUrl})${desc}`);
			}
		}
	}

	// Ensure ai/skills is listed even if sidebar hasn't been updated yet
	if (enIndex.byId.has("ai/skills") && !lines.some((l) => l.includes("/ai/skills.md"))) {
		const skillsDoc = enIndex.byId.get("ai/skills");
		lines.push(`- [${skillsDoc.title}](${skillsDoc.mdUrl}): ${skillsDoc.description}`);
	}

	lines.push(
		"",
		"## Available Documentation Languages",
		"",
		`- English: ${SITE}/intro/ (${SITE}/intro.md)`,
		`- Español: ${SITE}/verifik-es/intro/ (${SITE}/verifik-es/intro.md)`,
		`- Français: ${SITE}/verifik-fr/intro/ (${SITE}/verifik-fr/intro.md)`,
		`- Português: ${SITE}/verifik-pt/intro/ (${SITE}/verifik-pt/intro.md)`,
		`- 한국어: ${SITE}/verifik-ko/intro/ (${SITE}/verifik-ko/intro.md)`,
		`- 日本語: ${SITE}/verifik-ja/intro/ (${SITE}/verifik-ja/intro.md)`,
		`- 中文: ${SITE}/verifik-zh/intro/ (${SITE}/verifik-zh/intro.md)`,
		""
	);

	const outPath = path.join(STATIC_ROOT, "llms.txt");
	fs.writeFileSync(outPath, lines.join("\n"), "utf8");
	return { outPath, count: enIndex.byId.size };
}

function generateLlmsFullTxt(enIndex, coverage) {
	const coreDocPaths = [
		"intro.md",
		"api-reference/overview.mdx",
		"authentication/authentication.md",
		"authentication/api-key-access-via-email.mdx",
		"authentication/renew-your-token-jwt.mdx",
		"ai/mcp.mdx",
		"ai/skills.mdx",
		"smartenroll/smartenroll.md",
		"smartenroll/smartenroll-api-companion.md",
		"smartaccess/smartaccess.md",
		"access/step-up-authentication.md",
		"resources/document-liveness/create-a-document-liveness.mdx",
		"biometrics/liveness.mdx",
		"biometrics/compare.mdx",
		"biometrics/compare-with-liveness.mdx",
		"smart-scan/smart-scan.md",
		"ocr-engines/scan-studio.mdx",
		"smart-batch/smart-batch.md",
		"smart-batch/async-queue.md",
		"smart-reports/smart-reports.mdx",
		"smart-reports/run-a-smart-report.mdx",
		"resources/webhooks/webhooks.mdx",
		"resources/webhooks/supported-events.mdx",
		"identity/colombia.mdx",
		"identity/mexico.mdx",
		"identity/mexico-ine.mdx",
		"identity/peru.mdx",
		"identity/chile.mdx",
		"identity/brazil.mdx",
		"business-validation/colombia-rues-business-information.mdx",
		"background-check/ofac-background-check.mdx",
	];

	const byRelPath = new Map();
	for (const doc of enIndex.byId.values()) {
		byRelPath.set(doc.relPath, doc);
	}

	const sections = [
		"# Verifik — Complete Core Platform Documentation (llms-full.txt)",
		"",
		`> Auto-generated single-file Markdown bundle of Verifik's core platform documentation (${coverage.documentedEndpointCount}+ documented endpoints across ${coverage.countryCount} countries/regions).`,
		`> Index: ${SITE}/llms.txt | Endpoint cheat-sheet: ${SITE}/llms-api.txt | Root Skill: ${SITE}/skill.md | OpenAPI: ${SITE}/openapi.json`,
		"",
		"---",
		"",
	];

	let included = 0;
	for (const rel of coreDocPaths) {
		const abs = path.join(DOCS_ROOT, rel);
		if (!fs.existsSync(abs)) continue;
		const raw = fs.readFileSync(abs, "utf8");
		const doc = byRelPath.get(rel);
		const meta = parseFrontmatter(raw);
		const title = doc?.title || meta.title || rel;
		const description = doc?.description || meta.description || "";
		const canonicalUrl = doc?.htmlUrl || `${SITE}/${rel.replace(/\.(mdx|md)$/, "")}/`;
		const mdUrl = doc?.mdUrl || `${SITE}/${rel.replace(/\.(mdx|md)$/, "")}.md`;

		const cleaned = cleanMdxToMarkdown(raw, { title, description, canonicalUrl });
		sections.push(`<!-- DOC: ${rel} | ${mdUrl} -->`, "", cleaned.trim(), "", "---", "");
		included += 1;
	}

	const outPath = path.join(STATIC_ROOT, "llms-full.txt");
	fs.writeFileSync(outPath, sections.join("\n"), "utf8");
	return { outPath, included };
}

function generateLlmsApiTxt(enIndex, coverage) {
	const lines = [
		"# Verifik API Endpoint Cheat-Sheet (llms-api.txt)",
		`# ${coverage.documentedEndpointCount}+ documented endpoints across ${coverage.countryCount} countries/regions`,
		"# Format: METHOD | PATH | TITLE | COUNTRY | MD_URL",
		"# Base URL: https://api.verifik.co (Async Queue: https://async.verifik.co with ?type=queue)",
		"# Auth: Authorization: Bearer <VERIFIK_TOKEN>",
		"",
	];

	const rows = [];
	const seenPaths = new Set();

	// Load canonical overrides so preferred sidebar routes are linked
	let canonicalOverrides = {};
	try {
		const canonicals = require(path.join(ROOT, "src", "seo", "endpoint-canonicals.js"));
		canonicalOverrides = canonicals.CANONICAL_BY_PATH || {};
	} catch {
		canonicalOverrides = {};
	}

	const byRelPath = new Map();
	for (const doc of enIndex.byId.values()) {
		byRelPath.set(doc.relPath, doc);
	}

	if (fs.existsSync(INVENTORY_PATH)) {
		const inventory = JSON.parse(fs.readFileSync(INVENTORY_PATH, "utf8"));
		for (const item of inventory.canonical || []) {
			const allCandidates = [item.primaryPath, ...(item.duplicatePaths || [])];
			let chosenDoc = null;
			for (const rel of allCandidates) {
				const doc = byRelPath.get(rel);
				if (doc && doc.inSidebar && !doc.unlisted) {
					chosenDoc = doc;
					break;
				}
			}
			if (!chosenDoc) {
				for (const rel of allCandidates) {
					const doc = byRelPath.get(rel);
					if (doc && !doc.unlisted) {
						chosenDoc = doc;
						break;
					}
				}
			}
			const primaryAbs = chosenDoc ? chosenDoc.absPath : path.join(DOCS_ROOT, item.primaryPath);
			if (!fs.existsSync(primaryAbs)) continue;

			const raw = fs.readFileSync(primaryAbs, "utf8");
			const meta = parseFrontmatter(raw);
			const apiPath = item.endpointUrl.startsWith("/") ? item.endpointUrl : `/${item.endpointUrl}`;
			const method = detectHttpMethod(raw, apiPath);
			const title = (chosenDoc?.title || meta.title || path.basename(item.primaryPath)).replace(/\|/g, "/").trim();
			const country = detectCountryLabel(apiPath, chosenDoc?.relPath || item.primaryPath);

			let route = chosenDoc?.route || normalizeRouteSlug(meta.slug || `/${item.primaryPath.replace(/\.(mdx|md)$/, "")}`);
			const overrideUrl = canonicalOverrides[`${route}/`];
			if (overrideUrl) {
				const parsed = new URL(overrideUrl);
				route = normalizeRouteSlug(parsed.pathname);
			}

			const key = `${method} ${apiPath}`;
			if (seenPaths.has(key)) continue;
			seenPaths.add(key);

			rows.push({
				method,
				apiPath,
				title,
				country,
				mdUrl: routeToMdUrl(route),
			});
		}
	}

	// Ensure flagship endpoints that may not use fenced ### Endpoint blocks are always included
	const flagshipFallbacks = [
		{ method: "POST", apiPath: "/v2/document-liveness", title: "Create a Document Liveness Validation", country: "Global", route: "/resources/create-a-document-liveness" },
		{ method: "POST", apiPath: "/v3/auth/step-up", title: "Create Action-Bound Step-Up Challenge", country: "Global", route: "/access/step-up-authentication" },
		{ method: "POST", apiPath: "/v3/auth/step-up/verify", title: "Verify Step-Up Proof Token", country: "Global", route: "/access/step-up-authentication" },
		{ method: "GET", apiPath: "/v2/clients/me", title: "Retrieve Account Information", country: "Global", route: "/clients/account-information" },
		{ method: "GET", apiPath: "/v2/credits", title: "List Credit Records", country: "Global", route: "/resources/list-all-credit-records" },
		{ method: "GET", apiPath: "/v2/smart-batch-presets", title: "List SmartBatch & SmartReports Presets", country: "Global", route: "/smart-reports/list-report-presets" },
		{ method: "POST", apiPath: "/v2/webhooks", title: "Create a Webhook", country: "Global", route: "/resources/create-a-webhook" },
	];

	for (const fb of flagshipFallbacks) {
		const key = `${fb.method} ${fb.apiPath}`;
		if (seenPaths.has(key)) continue;
		seenPaths.add(key);
		rows.push({
			method: fb.method,
			apiPath: fb.apiPath,
			title: fb.title,
			country: fb.country,
			mdUrl: routeToMdUrl(fb.route),
		});
	}

	rows.sort((a, b) => a.apiPath.localeCompare(b.apiPath) || a.method.localeCompare(b.method));
	for (const r of rows) {
		lines.push(`${r.method} | ${r.apiPath} | ${r.title} | ${r.country} | ${r.mdUrl}`);
	}
	lines.push("");

	const outPath = path.join(STATIC_ROOT, "llms-api.txt");
	fs.writeFileSync(outPath, lines.join("\n"), "utf8");
	return { outPath, count: rows.length };
}

function generateSkills(coverage) {
	const countryCount = coverage.countryCount;
	const endpointCount = coverage.documentedEndpointCount;

	const rootSkill = `---
name: verifik
version: "2.0.0"
description: Canonical Verifik Agent Skill for integrating identity (KYC), business (KYB), vehicle, document liveness, iBeta Level 2 biometrics, SmartAccess auth, SmartBatch, SmartReports, and Verifik MCP across ${countryCount} countries/regions (${endpointCount}+ sources).
homepage: https://docs.verifik.co
docs: https://docs.verifik.co/llms.txt
---

# Verifik — Canonical Agent Skill

Verifik is a unified identity, business, vehicle, biometric, and compliance verification platform covering **${endpointCount}+ official government and compliance sources across ${countryCount} countries/regions**.

Every successful verification response returns a signed envelope (\`{ id, data, signature }\`), and MCP calls return \`creditsCharged\` when \`includeCost\` is enabled. Invalid inputs are rejected before hitting paid upstream registries.

## 1. Where You Stand (Agent Decision Tree)

1. **Verifik MCP tools are available in your session** (names start with \`verifik_\` or a country prefix such as \`colombia_\`):
   - Call \`verifik_list_catalog\` (**free**) to inspect the account's live enabled features (filter by \`country\`, \`baseCategory\`, \`code\`, or \`smartCheckOnly\`).
   - Call \`verifik_get_feature\` (**free**) on each candidate feature code to inspect its exact HTTP method, JSON Schema, and credit cost.
   - Ask for explicit human confirmation (\`AWAITING_HUMAN\`) before executing any credit-consuming live registry lookup. Never invent a tool name or credit cost.
2. **You are writing backend application code**:
   - Store the token in server-side env \`VERIFIK_TOKEN\` (or \`VERIFIK_API_KEY\` for REST / \`VERIFIK_API_TOKEN\` for MCP).
   - Call \`https://api.verifik.co\` from the server only with \`Authorization: Bearer <token>\`.
   - Optionally pass \`x-cost-center: <CODE_OR_ID>\` to allocate spend by team or customer.
   - There is **no general public sandbox key**. Never fabricate \`vk_test_\` or \`sk_test_\` tokens. Use recorded fixtures/mocks in automated tests and require \`AWAITING_HUMAN\` approval before any live credit-consuming call.
3. **The user wants to connect their AI coding assistant**:
   - **Hosted MCP (recommended — Claude Code, Cursor, VS Code, Windsurf)**: Streamable HTTP at \`https://mcp.verifik.co/mcp\` with \`Authorization: Bearer <VERIFIK_API_TOKEN>\`.
   - **Local stdio MCP**: \`npx -y @verifik/mcp\` with \`VERIFIK_API_TOKEN\` and \`VERIFIK_API_BASE=https://api.verifik.co\`.
   - **SmartReports MCP** (SmartReports workflows only): \`https://ai.verifik.co/mcp\`.
   - Guide & interactive config generator: \`${SITE}/ai/mcp.md\`

## 2. Base URLs & Surfaces

| Surface | URL | Purpose |
| :--- | :--- | :--- |
| Primary REST API | \`https://api.verifik.co\` | Hosted flows, standalone lookups, biometrics, document liveness, OCR, management |
| Async Queue Gateway | \`https://async.verifik.co\` | Append \`?type=queue\` on any catalog endpoint for HTTP \`202\` queued execution |
| Smart-Agent & SmartReports Proxy | \`https://ai.verifik.co\` | SmartReports / SmartBatch API proxy & SmartReports MCP (\`/mcp\`) |
| Hosted Catalog MCP | \`https://mcp.verifik.co/mcp\` | Account-scoped live schema discovery & verification tool execution |

## 3. Core Platform Capabilities

### Hosted Flows (SmartEnroll KYC & SmartAccess Auth)
- **Start KYC onboarding**: \`POST /v2/app-registrations\` with \`{ project, projectFlow, email | phone + countryCode, fullName, language }\` -> returns hosted \`link\` (120m TTL) and enrollment \`token\`.
- **Resume incomplete enrollment**: \`POST /v2/app-registrations/{id}/resend-link\` (30m continuation URL; never re-POST the same email/phone or you will get \`409 Conflict\`).
- **Fetch scores & results**: \`GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation,informationValidation\`.
- **Action-bound Step-Up Auth (AAL2)**: \`POST /v3/auth/step-up\` -> user completes Passkey/TOTP -> verify ES256 JWKS proof via \`POST /v3/auth/step-up/verify\` or offline at \`https://api.verifik.co/.well-known/jwks.json\`.

### Document Liveness (Anti-Spoofing)
- **Endpoint**: \`POST /v2/document-liveness\`
- **Pipelines** (at least one \`true\` required): \`validateScreenReplay\`, \`validatePrintedCopy\`, \`validatePortraitSubstitution\`, \`validateDigitalManipulation\`.
- **Calibrations**: \`SOFT\` (>=0.35), \`REGULAR\` (>=0.50, default), \`HARD\` (>=0.70) per pipeline.
- **AI Forensic Report**: \`includeForensicReport: true\` is **$0.00 extra cost** (latency ~1s -> ~6s). Zero charge on \`4xx\`, \`503\`, timeouts, or disconnects.

### Biometrics (iBeta Level 2) & SmartScan OCR
- **Face Liveness**: \`POST /v2/face-recognition/liveness\` (\`image\`, \`os\`: \`DESKTOP\`|\`IOS\`|\`ANDROID\`, \`liveness_min_score\`)
- **1:1 Face Compare**: \`POST /v2/face-recognition/compare\` (\`probe\`, \`gallery\`, \`search_mode\`: \`FAST\`|\`ACCURATE\`)
- **Compare + Liveness**: \`POST /v2/face-recognition/compare-with-liveness\`
- **1:N Face Search**: \`POST /v2/face-recognition/search\` (\`images\`, \`collection_id\`, \`min_score\`)
- **SmartScan OCR**: \`POST /v3/ocr/scan-studio\`, \`POST /v2/ocr/scan-gpt\`, \`POST /v2/ocr/scan-prompt\`

### SmartBatch & SmartReports
- **Inspect presets (free)**: \`GET /v2/smart-batch-presets\` (returns schema + \`estimatedCreditsPerRow\`)
- **Run chained dossier**: \`POST /v2/smart-reports/run\` (\`systemKey\` or \`batchConfigurationId\`, \`inputs\`/\`rows\`, \`mode\`: \`sync\`|\`async\`, \`generatePdf\`)

### Common Country & Compliance Checks
Confirm exact fields and credit costs via \`verifik_get_feature\` or the endpoint's \`.md\` mirror before calling:

| Need | MCP Tool | REST Endpoint | Required Params |
| :--- | :--- | :--- | :--- |
| Colombia Cédula | \`colombia_api_identity_lookup\` | \`GET /v2/co/cedula\` | \`documentType\` (\`CC\`,\`CE\`,\`PPT\`,\`NIT\`,\`PEP\`), \`documentNumber\` |
| Colombia Business (RUES v3) | \`colombia_rues_complete_v3\` | \`GET /v3/co/rues-complete\` | \`documentType\` (\`NIT\`/\`CC\`), \`documentNumber\` |
| Mexico CURP | \`mexico_identity_lookup\` | \`GET /v2/mx/curp\` | \`documentType\` (\`CURP\`), \`documentNumber\` |
| Mexico INE | \`mexico_ine_lookup\` | \`GET /v2/mx/ine\` | \`documentType\` (\`INE\`), \`documentNumber\` (CIC/OCR/clave; timeout >=60s) |
| Peru DNI | \`peru_identity_lookup_v3\` | \`GET /v3/pe/cedula\` | \`documentType\` (\`DNI\`), \`documentNumber\` |
| Chile RUN | \`chile_api_identity_lookup\` | \`GET /v2/cl/cedula\` | \`documentType\` (\`RUN\`), \`documentNumber\` |
| Brazil CPF | \`brazil_api_identity_lookup\` | \`GET /v2/br/cedula\` | \`documentType\` (\`CPF\`), \`documentNumber\`, \`dateOfBirth\` (\`DD/MM/YYYY\`) |
| Colombia Vehicle (RUNT) | \`colombia_api_vehicle\` | \`GET /v2/co/runt/vehiculo\` | \`plate\` |
| Global OFAC | \`world_api_ofac\` | \`GET /v2/ofac\` | \`query\` (full name or entity) |

## 4. Mandatory Safety & Operational Rules

- **Never call Verifik from browser JS.** Never log, print, or commit \`VERIFIK_TOKEN\`, \`VERIFIK_API_KEY\`, or \`VERIFIK_API_TOKEN\`. Never log raw PII or ID images.
- **Free discovery first:** Always call \`verifik_list_catalog\` and \`verifik_get_feature\` before running a paid lookup. Read credit cost from live metadata; never guess prices.
- **Human approval:** Require explicit human confirmation (\`AWAITING_HUMAN\`) before executing credit-consuming production lookups or destructive operations.
- **Destructive ops:** Tools like \`face_recognition_persons_delete\` require \`confirm: true\` and explicit user intent. Respect \`VERIFIK_MCP_READ_ONLY=true\`.
- **Image URLs:** Must be \`https://\` (for Document Liveness: raw Base64, data URI, or allowlisted Verifik HTTPS URLs). Never pass \`http://\` or private network URLs.
- **Error handling:**
  - \`401\`: Missing/expired token (call \`verifik_get_started\` if available in MCP).
  - \`402\`: Insufficient credits — stop immediately.
  - \`404\`: Record not found in registry (not a transport error).
  - \`409\`: Missing parameter (\`MissingParameter\`), duplicate enrollment, or validation conflict — fix input.
  - \`429\`: Rate limit / OTP cooldown — respect \`Retry-After\` and back off.
  - \`5xx\` / \`504\`: Upstream registry timeout — retry with exponential backoff or enqueue via \`https://async.verifik.co/...?type=queue\`.

## 5. Modular Domain Skills

Load only the domain skill you need to keep context focused:

${MODULAR_SKILLS.map((s) => `- **${s.title}**: \`${SITE}/skills/${s.file}\` — ${s.description}`).join("\n")}

## 6. Machine-Readable Indexes

- Full doc map: \`${SITE}/llms.txt\`
- Single-file core docs: \`${SITE}/llms-full.txt\`
- Compact API endpoint cheat-sheet: \`${SITE}/llms-api.txt\`
- OpenAPI 3.1.0 spec: \`${SITE}/openapi.json\`
- Raw Markdown mirror for any page: append \`.md\` to any \`docs.verifik.co\` route
`;

	const domainSkillContents = {
		"verifik-kyc-smartenroll.md": `---
name: verifik-kyc-smartenroll
description: Integrate Verifik SmartEnroll hosted & self-hosted KYC onboarding, resumable App Registrations, webhooks, and GDPR/Habeas Data retention.
docs: ${SITE}/smartenroll.md
---

# Verifik KYC & SmartEnroll Skill

Use this skill when building user onboarding with document capture, OCR, Document Liveness, iBeta Level 2 face biometrics, national registry validation, and webhook-driven review.

## Key Endpoints (\`https://api.verifik.co\`)

| Operation | Method & Path | Notes |
| :--- | :--- | :--- |
| Create App Registration | \`POST /v2/app-registrations\` | Body: \`{ project, projectFlow, email | phone + countryCode, fullName, language }\`. Returns hosted \`link\` (120m TTL) & \`token\`. |
| Resume Incomplete Flow | \`POST /v2/app-registrations/{id}/resend-link\` | Mints a fresh 30m continuation URL. **Never re-POST** \`/v2/app-registrations\` for the same email/phone (\`409\`). |
| Retrieve Enrollment + Scores | \`GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation,informationValidation\` | Fetch full verification results and scores. |
| List Enrollments | \`GET /v2/app-registrations\` | Filter enrollments by project, status, or date. |
| Sync Enrollment State | \`PUT /v2/app-registrations/{id}/sync\` | Force state sync across sub-validations. |
| Create Webhook | \`POST /v2/webhooks\` | Subscribe to real-time KYC completion and status events. |
| Erase Registration PII | \`DELETE /v2/app-registrations/{id}/data\` | GDPR / Habeas Data right-to-erasure purge. |

## Implementation Rules

1. Always create enrollments from your backend with \`Authorization: Bearer $VERIFIK_TOKEN\`.
2. Store \`data._id\` in your database immediately so you can call \`resend-link\` if the user drops off.
3. Verify webhook payloads asynchronously and treat \`GET /v2/app-registrations/{id}\` as the source of truth for onboarding state transitions.
4. Configure media retention (\`store\`, \`ephemeral\`, \`none\`) in your Project Flow or via \`GET /v2/data-retention/policy\`.

## Reference Docs (Markdown Mirrors)

- SmartEnroll Guide: \`${SITE}/smartenroll.md\`
- SmartEnroll API Companion: \`${SITE}/smartenroll/api-companion.md\`
- Create App Registration: \`${SITE}/resources/app-registrations/create-an-app-registration.md\`
- Resend Link: \`${SITE}/resources/app-registrations/resend-an-app-registration-link.md\`
- SmartEnroll Webhooks: \`${SITE}/resources/webhooks/smart-enroll-kyc-webhooks.md\`
- Data Retention Overview: \`${SITE}/resources/data-retention/data-retention-overview.md\`
`,

		"verifik-kyb-business.md": `---
name: verifik-kyb-business
description: Verify businesses, tax IDs (NIT, RFC, CNPJ, RUC, RUT, VAT, LEI), legal representatives, and beneficial owners across LATAM, US, UK, and EU with Verifik KYB APIs.
docs: ${SITE}/business-validation/kyb-business-verification-guide.md
---

# Verifik KYB & Business Verification Skill

Use this skill when verifying legal entities, company registration status, tax registries, legal representatives, and corporate sanctions/AML screening.

## Flagship KYB Endpoints (\`https://api.verifik.co\`)

| Country / Scope | Endpoint | Required Params | Highlights |
| :--- | :--- | :--- | :--- |
| Colombia (RUES Complete v3) | \`GET /v3/co/rues-complete\` | \`documentType\` (\`NIT\`|\`CC\`), \`documentNumber\` | Official Confecámaras RUES v3 registry, legal reps, CIIU activities, renewal status |
| Colombia (RUES Basic v3) | \`GET /v3/co/rues\` | \`documentType\`, \`documentNumber\` | Lightweight RUES v3 lookup |
| Mexico (SAT / Companies) | \`GET /v2/mx/company\` | \`documentType\`, \`documentNumber\` | Mexican corporate / RFC registry check |
| Brazil (CNPJ) | \`GET /v2/br/company\` | \`documentType\` (\`CNPJ\`), \`documentNumber\` | Receita Federal CNPJ lookup, QSA partners, status |
| Peru (SUNAT v3) | \`GET /v3/pe/company\` | \`documentType\` (\`RUC\`), \`documentNumber\` | SUNAT RUC status, address, tax condition |
| Chile (SII) | \`GET /v2/cl/company\` | \`documentType\` (\`RUT\`), \`documentNumber\` | Chilean company tax registry |
| Global Sanctions (OFAC) | \`GET /v2/ofac\` | \`query\` | Screen entity names and beneficial owners against OFAC SDN |

## Recommended KYB Pipeline

1. **Discover exact schema first** via MCP (\`verifik_list_catalog\` with \`baseCategory: "business"\`, then \`verifik_get_feature\`) or read the country's \`.md\` mirror.
2. **Validate the legal entity** (e.g., \`GET /v3/co/rues-complete\` or \`GET /v2/br/company\`) and confirm active status.
3. **Screen entity + legal representatives** against sanctions/PEP (\`GET /v2/ofac\`, country PEP endpoints).
4. **Automate multi-step due diligence**: Use \`POST /v2/smart-reports/run\` to chain company registry + legal rep ID + AML into a scored PDF dossier.
5. **Slow registries**: For bulk vendor onboarding, send to \`https://async.verifik.co/...?type=queue\` or \`POST /v2/smart-batches\`.

## Reference Docs (Markdown Mirrors)

- KYB Guide: \`${SITE}/business-validation/kyb-business-verification-guide.md\`
- Colombia RUES Complete v3: \`${SITE}/business-validation/rues-complete-v3.md\`
- Endpoint Index: \`${SITE}/llms-api.txt\`
`,

		"verifik-document-liveness.md": `---
name: verifik-document-liveness
description: Run real-time document anti-spoofing (Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation) and AI forensic analysis via POST /v2/document-liveness.
docs: ${SITE}/resources/create-a-document-liveness.md
---

# Verifik Document Liveness Skill

Use this skill when detecting fraudulent, replayed, photocopied, portrait-swapped, or digitally edited identity documents before OCR or registry checks.

## Endpoint

\`POST https://api.verifik.co/v2/document-liveness\`

Headers:
- \`Authorization: Bearer <VERIFIK_TOKEN>\`
- \`Content-Type: application/json\`

## Request Body Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| \`image\` | \`string\` | required | Raw Base64, \`data:image/...;base64,...\` URI, or allowlisted Verifik HTTPS URL (\`cdn.verifik.co\`, \`storage.verifik.co\`). Max 8 MB (\`JPEG\`, \`PNG\`, \`WebP\`, \`HEIC\`). |
| \`validateScreenReplay\` | \`boolean\` | \`false\` | Detect photos of phone/monitor/tablet screens. |
| \`validatePrintedCopy\` | \`boolean\` | \`false\` | Detect photocopies and printed reproductions. |
| \`validatePortraitSubstitution\` | \`boolean\` | \`false\` | Detect pasted or digitally swapped face portraits. |
| \`validateDigitalManipulation\` | \`boolean\` | \`false\` | Detect tampered text fields, cloned backgrounds, or synthetic IDs. |
| \`screenReplayCalibration\` | \`"SOFT" \\| "REGULAR" \\| "HARD"\` | \`"REGULAR"\` | Threshold: \`SOFT >= 0.35\`, \`REGULAR >= 0.50\`, \`HARD >= 0.70\`. |
| \`printedCopyCalibration\` | \`"SOFT" \\| "REGULAR" \\| "HARD"\` | \`"REGULAR"\` | Threshold for printed copy detection. |
| \`portraitSubstitutionCalibration\` | \`"SOFT" \\| "REGULAR" \\| "HARD"\` | \`"REGULAR"\` | Threshold for portrait substitution detection. |
| \`digitalManipulationCalibration\` | \`"SOFT" \\| "REGULAR" \\| "HARD"\` | \`"REGULAR"\` | Threshold for digital manipulation detection. |
| \`includeForensicReport\` | \`boolean\` | \`false\` | Adds structured AI \`forensicAnalysis\` (\`summary\`, \`suspiciousRegions\`, \`visualIndicators\`, \`recommendation\`) at **$0.00 extra cost** (~1s -> ~6s latency). |
| \`saveImage\` | \`boolean\` | \`false\` | Persist submitted image in private storage (governed by Data Retention policy). |

**Important:** At least one \`validate*\` boolean must be \`true\`, or the API returns \`409 Conflict\`.

## Billing & Reliability Guarantees

- Billed per enabled pipeline. \`includeForensicReport: true\` is **$0.00 extra**.
- **Zero charge on failure:** \`4xx\`, \`503\`, timeouts (25s ceiling), and client disconnects are never billed.
- Set HTTP client timeouts to at least \`30_000 ms\` when \`includeForensicReport: true\`.

## Reference Docs (Markdown Mirrors)

- Document Liveness Endpoint: \`${SITE}/resources/create-a-document-liveness.md\`
- Document Liveness Overview: \`${SITE}/resources/document-liveness.md\`
`,

		"verifik-biometrics-liveness.md": `---
name: verifik-biometrics-liveness
description: Implement iBeta Level 2 passive face liveness, 1:1 face comparison, combined compare-with-liveness, 1:N face search, and ZK HumanAuthn proofs.
docs: ${SITE}/biometrics/liveness.md
---

# Verifik Biometrics & Face Recognition Skill

Use this skill when verifying live human presence, matching selfies against ID document portraits, deduplicating users with 1:N search, or issuing privacy-preserving ZK proofs.

## Primary Endpoints (\`https://api.verifik.co\`)

| Capability | Endpoint | Key Body Fields |
| :--- | :--- | :--- |
| Passive Face Liveness (iBeta Level 2) | \`POST /v2/face-recognition/liveness\` | \`image\` (base64 or \`https://\`), \`os\` (\`DESKTOP\` \\| \`IOS\` \\| \`ANDROID\`), \`liveness_min_score\` (e.g. \`0.65\`) |
| 1:1 Face Compare | \`POST /v2/face-recognition/compare\` | \`probe\` (\`string[]\`), \`gallery\` (\`string[]\`), \`search_mode\` (\`FAST\` \\| \`ACCURATE\`), \`compare_min_score\` (e.g. \`0.85\`) |
| Combined Compare + Liveness | \`POST /v2/face-recognition/compare-with-liveness\` | \`probe\` (\`string\`), \`gallery\` (\`string[]\`), \`search_mode\`, \`liveness_min_score\`, \`compare_min_score\` |
| 1:N Face Search | \`POST /v2/face-recognition/search\` | \`images\` (\`string[]\`), \`collection_id\`, \`min_score\`, \`search_mode\`, \`max_results\` |
| Create Collection | \`POST /v2/face-recognition/collections\` | \`name\`, \`description\` |
| Create Person | \`POST /v2/face-recognition/persons\` | \`name\`, \`images\`, \`collection_id\` |
| Delete Person (Destructive) | \`DELETE /v2/face-recognition/persons/{id}\` | Requires \`confirm: true\` in MCP and explicit user confirmation |

## Best Practices

1. Prefer \`POST /v2/face-recognition/compare-with-liveness\` in KYC flows so selfie liveness and ID portrait matching happen atomically in one call.
2. Image URLs must be \`https://\` (no \`http://\` or private/localhost IPs). Prefer Base64 from your backend if images live in private buckets.
3. Never log Base64 face images or biometric templates.
4. For privacy-preserving proof-of-humanity without storing biometrics, inspect ZK **HumanAuthn**: \`${SITE}/biometrics/humanauthn.md\`.

## Reference Docs (Markdown Mirrors)

- Face Liveness: \`${SITE}/biometrics/liveness.md\`
- 1:1 Compare: \`${SITE}/biometrics/compare.md\`
- Compare with Liveness: \`${SITE}/biometrics/compare-with-liveness.md\`
- 1:N Search: \`${SITE}/biometrics/search.md\`
`,

		"verifik-smartaccess-auth.md": `---
name: verifik-smartaccess-auth
description: Implement passwordless login (OTP, Passkeys, Magic Links, TOTP MFA), OIDC/JWKS, and action-bound fail-closed AAL2 Step-Up Authentication.
docs: ${SITE}/smartaccess.md
---

# Verifik SmartAccess & Step-Up Authentication Skill

Use this skill when adding passwordless authentication, OIDC SSO, or cryptographic Step-Up Auth for high-risk actions (wire transfers, payouts, bank edits, role escalations).

## Action-Bound Step-Up Endpoints (\`https://api.verifik.co\`)

| Operation | Method & Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| Create Challenge | \`POST /v3/auth/step-up\` | Operator JWT | Binds challenge to SHA-256 \`actionHash\` of \`{ actionType, actionMetadata }\`. Returns \`challengeId\` and hosted \`challengeUrl\`. |
| Check Status | \`GET /v3/auth/step-up/{id}\` | Operator JWT | Returns \`pending\`, \`completed\`, \`expired\`, or \`failed\`. |
| Verify Proof (Server) | \`POST /v3/auth/step-up/verify\` | Operator JWT | Verifies \`proofToken\`, \`expectedActionType\`, \`expectedActionMetadata\`, and \`expectedSub\`. Fails closed with \`403\` (\`step_up_action_hash_mismatch\`) on any tampering. |
| Offline JWKS | \`GET /.well-known/jwks.json\` | Public | Rotating ES256 public keys for offline verification of \`typ: "verifik.step_up+jwt"\` tokens (5m TTL). |

## Communication OTP Endpoints

- \`POST /v2/communication/email\` — \`{ project, validationMethod: "verificationCode"|"manual", email, type }\`
- \`POST /v2/communication/sms\` — \`{ phone, countryCode, language }\`
- \`POST /v2/communication/whatsapp\` — \`{ phone, countryCode, whatsappTemplate }\`

## Security Rules

1. Always verify \`expectedActionType\` and \`expectedActionMetadata\` (exact amount, currency, beneficiary) before executing a gated transaction.
2. When verifying JWTs offline, pin \`algorithms: ["ES256"]\`, \`issuer: "https://api.verifik.co"\`, \`audience: projectId\`, and \`payload.typ === "verifik.step_up+jwt"\`.

## Reference Docs (Markdown Mirrors)

- SmartAccess Overview: \`${SITE}/smartaccess.md\`
- Step-Up Authentication API: \`${SITE}/access/step-up-authentication.md\`
- OIDC & JWKS: \`${SITE}/access/oidc-and-jwks.md\`
- Passkeys, Magic Links & MFA: \`${SITE}/access/passkeys-magic-links-mfa.md\`
`,

		"verifik-smartreports-batch.md": `---
name: verifik-smartreports-batch
description: Run chained multi-source verification recipes, async queues (async.verifik.co), bulk SmartBatches (up to 20,000 rows), and scored HTML/PDF SmartReports.
docs: ${SITE}/smart-reports.md
---

# Verifik SmartReports & SmartBatch Skill

Use this skill when chaining multiple country/compliance checks into one workflow, queueing slow upstream registries asynchronously, or generating scored PDF/HTML compliance dossiers.

## Primary Endpoints

| Capability | Method & Path | Notes |
| :--- | :--- | :--- |
| Discover Presets (Free) | \`GET /v2/smart-batch-presets\` | Inspect built-in recipes, required input fields, and \`estimatedCreditsPerRow\`. |
| Headless All-in-One Report | \`POST /v2/smart-reports/run\` | Provide \`systemKey\` or \`batchConfigurationId\`, \`inputs\`/\`rows\`, \`mode\` (\`sync\` for <=5 rows, \`async\` for >5), and \`generatePdf: true\`. |
| Async Single-Call Queue | \`https://async.verifik.co/v2/...?type=queue\` | Enqueues any catalog check, returns \`202 Accepted\`, delivers via webhook or \`GET /v2/smart-batches/{id}\`. |
| Create Bulk Batch | \`POST /v2/smart-batches\` / \`POST /v2/smart-batches/from-file\` | Process up to 20,000 rows asynchronously with chained variables (\`{{results.N.*}}\`). |
| Retrieve PDF / HTML | \`GET /v2/smart-reports/{id}/pdf\` / \`GET /v2/smart-reports/{id}/html\` | Download rendered compliance dossier. |
| SmartReports MCP | \`https://ai.verifik.co/mcp\` | Dedicated MCP endpoint for SmartReports workflows only. |

## Implementation Rules

1. Always inspect \`GET /v2/smart-batch-presets\` or \`GET /v2/batch-configurations/{id}/input-schema\` first so you never guess step variable names.
2. Use \`mode: "async"\` + webhooks for batches > 5 rows or pipelines containing slow government registries (e.g., Mexico INE ~50s).
3. Do not confuse \`https://ai.verifik.co/mcp\` (SmartReports MCP) with \`https://mcp.verifik.co/mcp\` (Public API Catalog MCP).

## Reference Docs (Markdown Mirrors)

- SmartReports Guide: \`${SITE}/smart-reports.md\`
- Run a SmartReport: \`${SITE}/smart-reports/run-a-smart-report.md\`
- Headless API Guide: \`${SITE}/smart-reports/headless-api-guide.md\`
- SmartBatch Guide: \`${SITE}/smart-batch.md\`
- Async Queue Gateway: \`${SITE}/smart-batch/async-queue.md\`
`,

		"verifik-mcp.md": `---
name: verifik-mcp
description: Connect Claude Code, Cursor, VS Code, Windsurf, Codex, or ChatGPT to Verifik's Hosted MCP (mcp.verifik.co/mcp) or Local stdio package (@verifik/mcp) with safe discovery rules.
docs: ${SITE}/ai/mcp.md
---

# Verifik MCP Integration Skill

Use this skill when connecting an AI coding assistant or autonomous agent to Verifik's live account-scoped verification catalog.

## Connection Options

1. **Hosted Streamable HTTP (Recommended)**
   - URL: \`https://mcp.verifik.co/mcp\`
   - Header: \`Authorization: Bearer <VERIFIK_API_TOKEN>\`
   - Per-request query/header filters: \`?read_only=1\` or \`x-verifik-read-only: true\`
   - Claude Code CLI:
     \`\`\`bash
     claude mcp add --transport http verifik https://mcp.verifik.co/mcp \\
       --header "Authorization: Bearer $VERIFIK_API_TOKEN"
     \`\`\`
2. **Local Stdio Package**
   - Command: \`npx -y @verifik/mcp\`
   - Env: \`VERIFIK_API_TOKEN\`, \`VERIFIK_API_BASE=https://api.verifik.co\`
3. **SmartReports MCP** (SmartReports workflows only): \`https://ai.verifik.co/mcp\`

## Filter Environment Variables (Scope Tool Surface)

- \`VERIFIK_MCP_READ_ONLY=true\` — Disables POST and DELETE tools.
- \`VERIFIK_MCP_COUNTRY=Colombia,Mexico\` — Restricts exposed tools to selected countries.
- \`VERIFIK_MCP_BASE_CATEGORY=identity,business,vehicle,background\` — Restricts by domain.
- \`VERIFIK_MCP_CODES=feature_code_1,feature_code_2\` — Explicit feature allowlist.
- \`VERIFIK_MCP_SMARTCHECK_ONLY=true\` — Only SmartCheck-enabled endpoints.

## Safe Discovery Sequence

1. Call \`verifik_list_catalog\` (**free**).
2. Call \`verifik_get_feature\` (**free**) for the candidate feature code to inspect exact schema & credit cost.
3. Ask the human for explicit approval (\`AWAITING_HUMAN\`) before executing any credit-consuming call.
4. Destructive tools require \`confirm: true\` and explicit intent. Never log or commit \`VERIFIK_API_TOKEN\`.

## Reference Docs (Markdown Mirrors)

- AI & MCP Guide + Interactive Config Builder: \`${SITE}/ai/mcp.md\`
- Agent Skills Hub: \`${SITE}/ai/skills.md\`
`,
	};

	const rootSkillPath = path.join(STATIC_ROOT, "skill.md");
	fs.writeFileSync(rootSkillPath, rootSkill, "utf8");

	const skillsDir = path.join(STATIC_ROOT, "skills");
	fs.mkdirSync(skillsDir, { recursive: true });
	for (const [file, content] of Object.entries(domainSkillContents)) {
		fs.writeFileSync(path.join(skillsDir, file), content, "utf8");
	}

	return { rootSkillPath, skillsCount: Object.keys(domainSkillContents).length };
}

function generateOpenApiSpec(coverage) {
	const signedEnvelopeRef = { $ref: "#/components/schemas/SignedEnvelope" };
	const errorRef = { $ref: "#/components/schemas/ErrorResponse" };
	const costCenterParam = { $ref: "#/components/parameters/CostCenterHeader" };

	const standardErrors = {
		"401": { description: "Unauthorized — missing, expired, or invalid Bearer token", content: { "application/json": { schema: errorRef } } },
		"403": { description: "Forbidden — missing permission, policy restriction, or OTP mismatch", content: { "application/json": { schema: errorRef } } },
		"404": { description: "Not Found — no matching record or resource", content: { "application/json": { schema: errorRef } } },
		"409": { description: "Conflict — missing required parameter or duplicate resource", content: { "application/json": { schema: errorRef } } },
		"429": { description: "Too Many Requests — rate limit or cooldown reached", content: { "application/json": { schema: errorRef } } },
	};

	const spec = {
		openapi: "3.1.0",
		info: {
			title: "Verifik Platform API",
			version: "3.0.0",
			summary: `Flagship REST API specification for Verifik (${coverage.documentedEndpointCount}+ sources across ${coverage.countryCount} countries/regions)`,
			description:
				"Verifik unifies hosted KYC onboarding (SmartEnroll), passwordless & action-bound step-up authentication (SmartAccess), Document Liveness anti-spoofing, iBeta Level 2 Biometrics, SmartScan OCR, SmartReports/SmartBatch orchestration, and 240+ government identity, business, vehicle, and compliance APIs. Use `https://mcp.verifik.co/mcp` or `/llms-api.txt` to inspect the full live account catalog.",
			contact: {
				name: "Verifik Developer Support",
				url: "https://docs.verifik.co",
				email: "support@verifik.co",
			},
		},
		servers: [
			{
				url: "https://api.verifik.co",
				description: "Primary Synchronous REST API",
			},
			{
				url: "https://async.verifik.co",
				description: "Async Queue Gateway (append ?type=queue on catalog endpoints for HTTP 202 queued execution)",
			},
		],
		security: [{ BearerAuth: [] }],
		tags: [
			{ name: "SmartEnroll", description: "Hosted KYC App Registrations and resumable enrollment links" },
			{ name: "Document Liveness", description: "Real-time document presentation attack detection & AI forensic analysis" },
			{ name: "Biometrics", description: "iBeta Level 2 passive face liveness, 1:1 compare, and 1:N search" },
			{ name: "SmartScan OCR", description: "Structured ID and document OCR extraction" },
			{ name: "SmartReports", description: "Chained multi-source compliance dossiers and presets" },
			{ name: "SmartAccess", description: "Action-bound AAL2 Step-Up Authentication and ES256 JWKS verification" },
			{ name: "Identity", description: "Official national citizen identity verification registries" },
			{ name: "Business (KYB)", description: "Official corporate and tax registry lookups" },
			{ name: "Compliance", description: "Global sanctions, PEP, and AML screening" },
			{ name: "Management & Privacy", description: "Account, credits, usage analytics, webhooks, and GDPR/Habeas Data retention" },
		],
		paths: {
			"/v2/app-registrations": {
				post: {
					tags: ["SmartEnroll"],
					operationId: "createAppRegistration",
					summary: "Create a SmartEnroll App Registration",
					description: "Creates a new hosted KYC enrollment and returns a 120-minute hosted `link` and enrollment `token`.",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["project", "projectFlow"],
									properties: {
										project: { type: "string", description: "24-hex Verifik Project ID" },
										projectFlow: { type: "string", description: "24-hex Project Flow ID" },
										email: { type: "string", format: "email", description: "End-user email address" },
										phone: { type: "string", description: "End-user phone number without country prefix" },
										countryCode: { type: "string", example: "+57", description: "E.164 country dialing prefix" },
										fullName: { type: "string", description: "Optional user full name" },
										language: { type: "string", enum: ["en", "es", "fr", "pt"], default: "en" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Enrollment created with hosted link and token", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				get: {
					tags: ["SmartEnroll"],
					operationId: "listAppRegistrations",
					summary: "List SmartEnroll App Registrations",
					parameters: [
						{ name: "project", in: "query", schema: { type: "string" } },
						{ name: "status", in: "query", schema: { type: "string" } },
						{ name: "page", in: "query", schema: { type: "integer", minimum: 1 } },
					],
					responses: {
						"200": { description: "Paginated App Registration list", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/app-registrations/{id}": {
				get: {
					tags: ["SmartEnroll"],
					operationId: "retrieveAppRegistration",
					summary: "Retrieve a SmartEnroll App Registration",
					parameters: [
						{ name: "id", in: "path", required: true, schema: { type: "string" }, description: "App Registration ID" },
						{
							name: "populates[]",
							in: "query",
							schema: { type: "string" },
							description: "Comma-separated relations such as compareFaceVerification,documentValidation,informationValidation",
						},
					],
					responses: {
						"200": { description: "App Registration record with populated validation scores", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/app-registrations/{id}/resend-link": {
				post: {
					tags: ["SmartEnroll"],
					operationId: "resendAppRegistrationLink",
					summary: "Mint a 30-minute continuation link for an incomplete enrollment",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Fresh continuation URL generated", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/app-registrations/{id}/sync": {
				put: {
					tags: ["SmartEnroll"],
					operationId: "syncAppRegistration",
					summary: "Synchronize App Registration status",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Synchronized App Registration", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/document-liveness": {
				post: {
					tags: ["Document Liveness"],
					operationId: "createDocumentLiveness",
					summary: "Run Document Liveness anti-spoofing & optional AI forensic analysis",
					description:
						"Detects Screen Replay, Printed Copy, Portrait Substitution, and Digital Manipulation with independent SOFT/REGULAR/HARD thresholds. At least one validate* boolean must be true. includeForensicReport is $0.00 extra.",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image"],
									properties: {
										image: { type: "string", description: "Base64 string, data URI, or allowlisted Verifik HTTPS URL (max 8 MB)" },
										validateScreenReplay: { type: "boolean", default: false },
										validatePrintedCopy: { type: "boolean", default: false },
										validatePortraitSubstitution: { type: "boolean", default: false },
										validateDigitalManipulation: { type: "boolean", default: false },
										screenReplayCalibration: { type: "string", enum: ["SOFT", "REGULAR", "HARD"], default: "REGULAR" },
										printedCopyCalibration: { type: "string", enum: ["SOFT", "REGULAR", "HARD"], default: "REGULAR" },
										portraitSubstitutionCalibration: { type: "string", enum: ["SOFT", "REGULAR", "HARD"], default: "REGULAR" },
										digitalManipulationCalibration: { type: "string", enum: ["SOFT", "REGULAR", "HARD"], default: "REGULAR" },
										ignoreDocumentCroppedValidation: { type: "boolean", default: false },
										ignoreColourLessValidation: { type: "boolean", default: false },
										includeForensicReport: { type: "boolean", default: false },
										saveImage: { type: "boolean", default: false },
										documentValidationId: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Document liveness verdict, pipeline scores, and optional forensicAnalysis", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/liveness": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceLiveness",
					summary: "iBeta Level 2 Passive Face Liveness",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image", "os"],
									properties: {
										image: { type: "string", description: "Selfie as Base64 or HTTPS URL" },
										os: { type: "string", enum: ["DESKTOP", "IOS", "ANDROID"] },
										liveness_min_score: { type: "number", minimum: 0.5, maximum: 1, default: 0.65 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Liveness score and pass/fail decision", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/compare": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceCompare",
					summary: "1:1 Face Comparison",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["probe", "gallery"],
									properties: {
										probe: { type: "array", items: { type: "string" }, description: "Probe face image(s) as Base64 or HTTPS URLs" },
										gallery: { type: "array", items: { type: "string" }, description: "Reference face image(s) as Base64 or HTTPS URLs" },
										search_mode: { type: "string", enum: ["FAST", "ACCURATE"], default: "FAST" },
										compare_min_score: { type: "number", minimum: 0, maximum: 1, default: 0.85 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "1:1 similarity score and match verdict", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/compare-with-liveness": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceCompareWithLiveness",
					summary: "Combined Face Liveness + 1:1 Comparison",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["probe", "gallery"],
									properties: {
										probe: { type: "string", description: "Live selfie Base64 or HTTPS URL" },
										gallery: { type: "array", items: { type: "string" }, description: "Reference image(s)" },
										os: { type: "string", enum: ["DESKTOP", "IOS", "ANDROID"], default: "DESKTOP" },
										search_mode: { type: "string", enum: ["FAST", "ACCURATE"], default: "FAST" },
										liveness_min_score: { type: "number", default: 0.65 },
										compare_min_score: { type: "number", default: 0.85 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Combined liveness and comparison scores", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/search": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceSearch",
					summary: "1:N Face Search across a Collection",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["images", "collection_id"],
									properties: {
										images: { type: "array", items: { type: "string" } },
										collection_id: { type: "string" },
										min_score: { type: "number", default: 0.85 },
										search_mode: { type: "string", enum: ["FAST", "ACCURATE"], default: "FAST" },
										max_results: { type: "integer", default: 5 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Matched person candidates sorted by similarity", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v3/ocr/scan-studio": {
				post: {
					tags: ["SmartScan OCR"],
					operationId: "scanStudioOcr",
					summary: "SmartScan Studio Structured Document OCR",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image"],
									properties: {
										image: { type: "string", description: "Front document image (Base64 or HTTPS URL)" },
										backImage: { type: "string", description: "Optional back document image" },
										documentType: { type: "string", description: "Optional document type hint (e.g., CC, INE, PASSPORT)" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Extracted structured fields and confidence scores", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/smart-batch-presets": {
				get: {
					tags: ["SmartReports"],
					operationId: "listSmartBatchPresets",
					summary: "List built-in SmartBatch & SmartReports presets (Free)",
					responses: {
						"200": { description: "Available presets with required schemas and estimatedCreditsPerRow", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/smart-reports/run": {
				post: {
					tags: ["SmartReports"],
					operationId: "runSmartReport",
					summary: "Execute a chained SmartReport and generate a scored PDF/HTML dossier",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										systemKey: { type: "string", description: "Built-in preset key from GET /v2/smart-batch-presets" },
										batchConfigurationId: { type: "string", description: "Custom saved BatchConfiguration ID" },
										inputs: { type: "object", additionalProperties: true, description: "Single-subject input payload" },
										rows: { type: "array", items: { type: "object", additionalProperties: true }, description: "Multi-row batch inputs" },
										mode: { type: "string", enum: ["sync", "async"], default: "sync" },
										generatePdf: { type: "boolean", default: true },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Synchronous completed report with verificationScore and PDF URL", content: { "application/json": { schema: signedEnvelopeRef } } },
						"202": { description: "Async SmartReport batch accepted", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v3/auth/step-up": {
				post: {
					tags: ["SmartAccess"],
					operationId: "createStepUpChallenge",
					summary: "Create an action-bound AAL2 Step-Up challenge",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["projectId", "authUserId", "actionType", "actionMetadata"],
									properties: {
										projectId: { type: "string" },
										authUserId: { type: "string" },
										actionType: { type: "string", example: "wire_transfer" },
										actionMetadata: { type: "object", additionalProperties: true },
										allowedMethods: { type: "array", items: { type: "string", enum: ["passkey", "totp"] } },
										ttlSeconds: { type: "integer", default: 300 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Challenge created with challengeId, actionHash, and challengeUrl", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v3/auth/step-up/verify": {
				post: {
					tags: ["SmartAccess"],
					operationId: "verifyStepUpProof",
					summary: "Verify an ES256 Step-Up proof JWT against expected action payload",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["proofToken", "expectedActionType", "expectedActionMetadata", "expectedSub"],
									properties: {
										proofToken: { type: "string" },
										expectedActionType: { type: "string" },
										expectedActionMetadata: { type: "object", additionalProperties: true },
										expectedSub: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Step-up proof verified", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/co/cedula": {
				get: {
					tags: ["Identity"],
					operationId: "lookupColombiaCedula",
					summary: "Colombia National ID (Cédula) Verification",
					parameters: [
						costCenterParam,
						{ name: "documentType", in: "query", required: true, schema: { type: "string", enum: ["CC", "CE", "PPT", "NIT", "PEP"] } },
						{ name: "documentNumber", in: "query", required: true, schema: { type: "string" }, example: "123456789" },
					],
					responses: {
						"200": { description: "Verified Colombian citizen identity record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/mx/curp": {
				get: {
					tags: ["Identity"],
					operationId: "lookupMexicoCurp",
					summary: "Mexico Citizen Verification (CURP)",
					parameters: [
						costCenterParam,
						{ name: "documentType", in: "query", required: true, schema: { type: "string", enum: ["CURP"] } },
						{ name: "documentNumber", in: "query", required: true, schema: { type: "string" } },
					],
					responses: {
						"200": { description: "Verified Mexican citizen CURP record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/mx/ine": {
				get: {
					tags: ["Identity"],
					operationId: "lookupMexicoIne",
					summary: "Mexico INE Electoral Roll (Lista Nominal) Verification",
					description: "Validates CIC (9 digits), OCR (13 digits), or clave de elector (18 chars). Set HTTP client timeout >= 60s.",
					parameters: [
						costCenterParam,
						{ name: "documentType", in: "query", required: true, schema: { type: "string", enum: ["INE"] } },
						{ name: "documentNumber", in: "query", required: true, schema: { type: "string" } },
						{ name: "citizenIdentifier", in: "query", schema: { type: "string" } },
						{ name: "emissionNumber", in: "query", schema: { type: "string" } },
						{ name: "model", in: "query", schema: { type: "string", enum: ["C", "D", "E", "F", "G", "H"] } },
					],
					responses: {
						"200": { description: "Verified INE lista nominal status", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v3/pe/cedula": {
				get: {
					tags: ["Identity"],
					operationId: "lookupPeruDni",
					summary: "Peru Citizen DNI Verification (v3)",
					parameters: [
						costCenterParam,
						{ name: "documentType", in: "query", required: true, schema: { type: "string", enum: ["DNI"] } },
						{ name: "documentNumber", in: "query", required: true, schema: { type: "string" } },
					],
					responses: {
						"200": { description: "Verified Peruvian citizen DNI record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/cl/cedula": {
				get: {
					tags: ["Identity"],
					operationId: "lookupChileRun",
					summary: "Chile Citizen RUN Verification",
					parameters: [
						costCenterParam,
						{ name: "documentType", in: "query", required: true, schema: { type: "string", enum: ["RUN"] } },
						{ name: "documentNumber", in: "query", required: true, schema: { type: "string" } },
					],
					responses: {
						"200": { description: "Verified Chilean citizen RUN record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/br/cedula": {
				get: {
					tags: ["Identity"],
					operationId: "lookupBrazilCpf",
					summary: "Brazil Citizen CPF Verification",
					parameters: [
						costCenterParam,
						{ name: "documentType", in: "query", required: true, schema: { type: "string", enum: ["CPF"] } },
						{ name: "documentNumber", in: "query", required: true, schema: { type: "string" } },
						{ name: "dateOfBirth", in: "query", required: true, schema: { type: "string", example: "17/02/2002" }, description: "DD/MM/YYYY" },
					],
					responses: {
						"200": { description: "Verified Brazilian citizen CPF record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v3/co/rues-complete": {
				get: {
					tags: ["Business (KYB)"],
					operationId: "lookupColombiaRuesCompleteV3",
					summary: "Colombia RUES Complete Business Information (v3)",
					parameters: [
						costCenterParam,
						{ name: "documentType", in: "query", required: true, schema: { type: "string", enum: ["NIT", "CC"] } },
						{ name: "documentNumber", in: "query", required: true, schema: { type: "string" } },
					],
					responses: {
						"200": { description: "Complete Confecámaras RUES v3 corporate record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/ofac": {
				get: {
					tags: ["Compliance"],
					operationId: "screenOfac",
					summary: "OFAC Global Sanctions Screening",
					parameters: [
						costCenterParam,
						{ name: "query", in: "query", required: true, schema: { type: "string" }, description: "Person or company name to screen" },
					],
					responses: {
						"200": { description: "OFAC screening results", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/clients/me": {
				get: {
					tags: ["Management & Privacy"],
					operationId: "getAccountInfo",
					summary: "Retrieve authenticated Verifik account details (Free)",
					responses: {
						"200": { description: "Client account metadata", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/credits": {
				get: {
					tags: ["Management & Privacy"],
					operationId: "listCredits",
					summary: "List credit balance & credit records (Free)",
					responses: {
						"200": { description: "Account credit records", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/usage": {
				get: {
					tags: ["Management & Privacy"],
					operationId: "getUsageAnalytics",
					summary: "Query API usage and spend analytics (Free, 60 req/min)",
					parameters: [
						{ name: "groupBy", in: "query", schema: { type: "string", enum: ["country", "endpoint", "costCenter", "day"] } },
						{ name: "from", in: "query", schema: { type: "string", format: "date" } },
						{ name: "to", in: "query", schema: { type: "string", format: "date" } },
						{ name: "format", in: "query", schema: { type: "string", enum: ["json", "csv"] } },
					],
					responses: {
						"200": { description: "Aggregated usage breakdown", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/webhooks": {
				get: {
					tags: ["Management & Privacy"],
					operationId: "listWebhooks",
					summary: "List configured webhooks",
					responses: {
						"200": { description: "Configured webhooks", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				post: {
					tags: ["Management & Privacy"],
					operationId: "createWebhook",
					summary: "Create a webhook endpoint",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["name", "url", "events"],
									properties: {
										name: { type: "string" },
										url: { type: "string", format: "uri" },
										events: { type: "array", items: { type: "string" } },
										isActive: { type: "boolean", default: true },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Webhook created", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/data-retention/policy": {
				get: {
					tags: ["Management & Privacy"],
					operationId: "getDataRetentionPolicy",
					summary: "Retrieve account data retention policy",
					responses: {
						"200": { description: "Active retention policy settings", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/app-registrations/{id}/data": {
				delete: {
					tags: ["Management & Privacy"],
					operationId: "deleteAppRegistrationData",
					summary: "Erase PII & biometric artifacts for an App Registration (GDPR / Habeas Data)",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Registration PII erased", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/data-retention/erase": {
				post: {
					tags: ["Management & Privacy"],
					operationId: "bulkEraseData",
					summary: "Bulk erase PII records by subject identifier or registration IDs",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										appRegistrationIds: { type: "array", items: { type: "string" } },
										email: { type: "string", format: "email" },
										documentNumber: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Bulk erasure completed", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
		},
		components: {
			securitySchemes: {
				BearerAuth: {
					type: "http",
					scheme: "bearer",
					bearerFormat: "JWT",
					description: "Server-side Verifik Bearer token from Smart-Agent (https://ai.verifik.co -> Settings -> API Tokens).",
				},
			},
			parameters: {
				CostCenterHeader: {
					name: "x-cost-center",
					in: "header",
					required: false,
					schema: { type: "string" },
					description: "Optional cost center code or ID for spend allocation.",
				},
			},
			schemas: {
				SignedEnvelope: {
					type: "object",
					properties: {
						id: { type: "string", description: "Unique request identifier" },
						data: { type: "object", additionalProperties: true, description: "Endpoint-specific verified payload" },
						signature: {
							type: "object",
							properties: {
								dateTime: { type: "string" },
								message: { type: "string", example: "Certified by Verifik.co" },
							},
						},
					},
				},
				ErrorResponse: {
					type: "object",
					properties: {
						code: { type: "string" },
						message: { type: "string" },
					},
				},
			},
		},
	};

	const outPath = path.join(STATIC_ROOT, "openapi.json");
	fs.writeFileSync(outPath, `${JSON.stringify(spec, null, 2)}\n`, "utf8");
	return { outPath, pathCount: Object.keys(spec.paths).length };
}

function ensureCloudflareHeaders(targetDir = STATIC_ROOT) {
	const headersContent = `# Cloudflare Pages / Assets headers for Verifik Agent-Native Documentation Layer
/*.md
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: public, max-age=300, s-maxage=3600
  X-Content-Type-Options: nosniff
  Access-Control-Allow-Origin: *

/llms*.txt
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: public, max-age=300, s-maxage=3600
  X-Content-Type-Options: nosniff
  Access-Control-Allow-Origin: *

/skill.md
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: public, max-age=300, s-maxage=3600
  X-Content-Type-Options: nosniff
  Access-Control-Allow-Origin: *

/skills/*.md
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: public, max-age=300, s-maxage=3600
  X-Content-Type-Options: nosniff
  Access-Control-Allow-Origin: *

/openapi.json
  Content-Type: application/json; charset=utf-8
  Cache-Control: public, max-age=300, s-maxage=3600
  X-Content-Type-Options: nosniff
  Access-Control-Allow-Origin: *
`;
	const outPath = path.join(targetDir, "_headers");
	fs.writeFileSync(outPath, headersContent, "utf8");
	return outPath;
}

function runPrebuild() {
	const coverage = loadCoverage();
	const sidebar = loadSidebar("sidebars.js");
	const sidebarIds = collectSidebarDocIds(sidebar);
	const enIndex = indexDocTree(DOCS_ROOT, "", sidebarIds);

	const llmsRes = generateLlmsTxt(enIndex, sidebar, coverage);
	const fullRes = generateLlmsFullTxt(enIndex, coverage);
	const apiRes = generateLlmsApiTxt(enIndex, coverage);
	const skillsRes = generateSkills(coverage);
	const openApiRes = generateOpenApiSpec(coverage);
	const headersPath = ensureCloudflareHeaders(STATIC_ROOT);

	console.log(`[agent-docs --prebuild] static/llms.txt (${llmsRes.count} English docs indexed)`);
	console.log(`[agent-docs --prebuild] static/llms-full.txt (${fullRes.included} core platform guides bundled)`);
	console.log(`[agent-docs --prebuild] static/llms-api.txt (${apiRes.count} endpoints indexed)`);
	console.log(`[agent-docs --prebuild] static/skill.md + ${skillsRes.skillsCount} modular domain skills in static/skills/`);
	console.log(`[agent-docs --prebuild] static/openapi.json (OpenAPI 3.1.0, ${openApiRes.pathCount} flagship paths)`);
	console.log(`[agent-docs --prebuild] ${path.relative(ROOT, headersPath)}`);
}

function resolveBuildRoot(outDirArg) {
	const raw = outDirArg || process.env.VERIFIK_BUILD_DIR;
	if (!raw) return BUILD_ROOT;
	return path.isAbsolute(raw) ? raw : path.resolve(ROOT, raw);
}

function runPostbuild(outDirArg) {
	const buildRoot = resolveBuildRoot(outDirArg);
	if (!fs.existsSync(buildRoot)) {
		console.error(`[agent-docs --postbuild] build directory not found at ${buildRoot}. Run docusaurus build first.`);
		process.exit(1);
	}

	const RESERVED_STATIC_ROUTES = new Set(["/skill", "/skills"]);
	let mirrorFilesWritten = 0;
	let routeCount = 0;

	for (const tree of DOC_TREES) {
		const absDir = path.join(ROOT, tree.dir);
		if (!fs.existsSync(absDir)) continue;
		const sidebar = loadSidebar(tree.sidebarFile);
		const sidebarIds = collectSidebarDocIds(sidebar);
		const { byRoute } = indexDocTree(absDir, tree.basePath, sidebarIds);

		for (const [route, doc] of byRoute.entries()) {
			if (!route || route === "/" || RESERVED_STATIC_ROUTES.has(route) || route.startsWith("/skills/")) continue;
			const raw = fs.readFileSync(doc.absPath, "utf8");
			const cleaned = cleanMdxToMarkdown(raw, {
				title: doc.title,
				description: doc.description,
				canonicalUrl: doc.htmlUrl,
			});

			const relRoute = route.replace(/^\/+|\/+$/g, "");
			if (!relRoute) continue;

			// 1. Primary mirror: <buildRoot>/<route>.md (e.g., build/intro.md, build/identity/colombia.md)
			const directPath = path.join(buildRoot, `${relRoute}.md`);
			fs.mkdirSync(path.dirname(directPath), { recursive: true });
			fs.writeFileSync(directPath, cleaned, "utf8");
			mirrorFilesWritten += 1;

			// 2. Index mirror: <buildRoot>/<route>/index.md (so /foo/index.md works seamlessly alongside /foo.md)
			const dirCandidate = path.join(buildRoot, relRoute);
			if (tree.isPrimary || fs.existsSync(dirCandidate)) {
				fs.mkdirSync(dirCandidate, { recursive: true });
				fs.writeFileSync(path.join(dirCandidate, "index.md"), cleaned, "utf8");
				mirrorFilesWritten += 1;
			}
			routeCount += 1;
		}
	}

	// Also emit <buildRoot>/index.md pointing cleanly to Verifik's documentation index
	const llmsSrc = path.join(STATIC_ROOT, "llms.txt");
	if (fs.existsSync(llmsSrc)) {
		fs.writeFileSync(path.join(buildRoot, "index.md"), fs.readFileSync(llmsSrc, "utf8"), "utf8");
		mirrorFilesWritten += 1;
	}

	// Ensure Cloudflare _headers exists in both static/ and <buildRoot>/
	ensureCloudflareHeaders(STATIC_ROOT);
	ensureCloudflareHeaders(buildRoot);

	console.log(`[agent-docs --postbuild] Emitted ${mirrorFilesWritten} Markdown mirror files across ${routeCount} canonical routes into ${buildRoot} + _headers`);
}

if (require.main === module) {
	const argv = process.argv.slice(2);
	const args = new Set();
	let outDirArg = null;
	for (let i = 0; i < argv.length; i += 1) {
		const token = argv[i];
		if (token === "--out-dir" && argv[i + 1]) {
			outDirArg = argv[i + 1];
			i += 1;
		} else if (token.startsWith("--out-dir=")) {
			outDirArg = token.slice("--out-dir=".length);
		} else {
			args.add(token);
		}
	}
	const doPre = args.has("--prebuild") || (!args.has("--postbuild") && args.size === 0);
	const doPost = args.has("--postbuild");

	if (doPre) runPrebuild();
	if (doPost) runPostbuild(outDirArg);
}

module.exports = {
	runPrebuild,
	runPostbuild,
	cleanMdxToMarkdown,
};
