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
const WEBHOOK_CATALOG_PATH = path.join(ROOT, "src", "data", "webhook-events-catalog.json");
const INVENTORY_PATH = path.join(ROOT, "internal", "docs-i18n-inventory.json");

let _cachedWebhookCatalog = null;
function loadWebhookCatalog() {
	if (_cachedWebhookCatalog !== null) return _cachedWebhookCatalog;
	if (!fs.existsSync(WEBHOOK_CATALOG_PATH)) {
		_cachedWebhookCatalog = { events: [] };
		return _cachedWebhookCatalog;
	}
	try {
		_cachedWebhookCatalog = JSON.parse(fs.readFileSync(WEBHOOK_CATALOG_PATH, "utf8"));
	} catch {
		_cachedWebhookCatalog = { events: [] };
	}
	return _cachedWebhookCatalog;
}

function escapeMarkdownTableCell(value) {
	return String(value ?? "")
		.replace(/\s+/g, " ")
		.replace(/\\/g, "\\\\")
		.replace(/\|/g, "\\|");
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

const WEBHOOK_TABLE_HEADERS = {
	en: {
		withStep: "| # | Event Type | When It Fires | Reference (.md) |",
		withoutStep: "| Event Type | When It Fires | Reference (.md) |",
	},
	es: {
		withStep: "| # | Tipo de evento | Cuándo se dispara | Referencia (.md) |",
		withoutStep: "| Tipo de evento | Cuándo se dispara | Referencia (.md) |",
	},
	fr: {
		withStep: "| # | Type d'événement | Déclenchement | Référence (.md) |",
		withoutStep: "| Type d'événement | Déclenchement | Référence (.md) |",
	},
	pt: {
		withStep: "| # | Tipo de evento | Quando dispara | Referência (.md) |",
		withoutStep: "| Tipo de evento | Quando dispara | Referência (.md) |",
	},
	ko: {
		withStep: "| # | 이벤트 유형 | 발생 시점 | 레퍼런스 (.md) |",
		withoutStep: "| 이벤트 유형 | 발생 시점 | 레퍼런스 (.md) |",
	},
	ja: {
		withStep: "| # | イベント種別 | 発火タイミング | リファレンス (.md) |",
		withoutStep: "| イベント種別 | 発火タイミング | リファレンス (.md) |",
	},
	zh: {
		withStep: "| # | 事件类型 | 触发时机 | 参考 (.md) |",
		withoutStep: "| 事件类型 | 触发时机 | 参考 (.md) |",
	},
};

function parseWebhookStepSortKey(stepOrder) {
	if (!stepOrder) return [999, ""];
	const m = String(stepOrder).match(/^(\d+)([a-z]*)$/i);
	if (!m) return [998, String(stepOrder)];
	return [parseInt(m[1], 10), (m[2] || "").toLowerCase()];
}

function renderWebhookEventTableMarkdown(attrs) {
	const catalog = loadWebhookCatalog();
	let list = Array.isArray(catalog.events) ? catalog.events : [];
	if (!list.length) return "";

	const domain = evalJsxPropValue(attrs, "domain");
	const domains = evalJsxPropValue(attrs, "domains");
	const pipeline = evalJsxPropValue(attrs, "pipeline");
	const eventIds = evalJsxPropValue(attrs, "eventIds");
	const rawLocale = evalJsxPropValue(attrs, "locale");
	const locale = Object.prototype.hasOwnProperty.call(WEBHOOK_TABLE_HEADERS, rawLocale) ? rawLocale : "en";
	const showStepColumn = Boolean(evalJsxPropValue(attrs, "showStepColumn"));

	if (Array.isArray(eventIds) && eventIds.length) {
		const set = new Set(eventIds);
		list = list.filter((ev) => set.has(ev.id) || set.has(ev.fullType) || set.has(ev.suffix));
	} else {
		if (pipeline) list = list.filter((ev) => ev.pipeline === pipeline);
		if (domain) list = list.filter((ev) => ev.domain === domain);
		else if (Array.isArray(domains) && domains.length) {
			const set = new Set(domains);
			list = list.filter((ev) => set.has(ev.domain));
		}
		if (showStepColumn) {
			list = [...list].sort((a, b) => {
				const [numA, subA] = parseWebhookStepSortKey(a.stepOrder);
				const [numB, subB] = parseWebhookStepSortKey(b.stepOrder);
				if (numA !== numB) return numA - numB;
				if (subA !== subB) return subA.localeCompare(subB);
				return a.fullType.localeCompare(b.fullType);
			});
		}
	}

	const isEs = locale === "es";
	const routePrefix =
		locale === "en"
			? `${SITE}/resources/webhooks/events`
			: isEs
				? `${SITE}/verifik-es/resources/webhooks/eventos`
				: `${SITE}/verifik-${locale}/resources/webhooks/events`;
	const hdr = WEBHOOK_TABLE_HEADERS[locale] || WEBHOOK_TABLE_HEADERS.en;
	const lines = [
		"",
		showStepColumn ? hdr.withStep : hdr.withoutStep,
		showStepColumn ? "| --- | --- | --- | --- |" : "| --- | --- | --- |",
	];
	for (const ev of list) {
		const slug = isEs ? ev.slugEs : ev.slugEn;
		const summary = escapeMarkdownTableCell(ev.summary?.[locale] || ev.summary?.en || "");
		const mdLink = `[${ev.fullType}](${routePrefix}/${slug}.md)`;
		if (showStepColumn) {
			lines.push(`| ${ev.stepOrder || "—"} | \`${ev.fullType}\` | ${summary} | ${mdLink} |`);
		} else {
			lines.push(`| \`${ev.fullType}\` | ${summary} | ${mdLink} |`);
		}
	}
	lines.push("");
	return lines.join("\n");
}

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

const SHARED_VM_CONTEXT = vm.createContext(Object.create(null));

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
			if (depth === 0) return { expr: source.slice(startIdx + 1, i), endIdx: i };
		}
	}
	return null;
}

/**
 * Replaces self-closing JSX tags like `<ApiEndpointWorkbench ... />` using a
 * balanced brace/string scanner so `/>` inside strings or JSON payloads never
 * truncates the match prematurely.
 */
function replaceSelfClosingJsxTag(source, tagName, replacer) {
	const openToken = `<${tagName}`;
	let out = "";
	let cursor = 0;

	while (cursor < source.length) {
		const start = source.indexOf(openToken, cursor);
		if (start === -1) {
			out += source.slice(cursor);
			break;
		}
		const afterName = source[start + openToken.length];
		if (afterName && /[A-Za-z0-9_$-]/.test(afterName)) {
			out += source.slice(cursor, start + openToken.length);
			cursor = start + openToken.length;
			continue;
		}

		out += source.slice(cursor, start);

		let i = start + openToken.length;
		let braceDepth = 0;
		let inSingle = false;
		let inDouble = false;
		let inTemplate = false;
		let escaped = false;
		let end = -1;

		for (; i < source.length; i += 1) {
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
			if (ch === "{") {
				braceDepth += 1;
				continue;
			}
			if (ch === "}") {
				if (braceDepth > 0) braceDepth -= 1;
				continue;
			}
			if (braceDepth === 0 && ch === "/" && source[i + 1] === ">") {
				end = i + 2;
				break;
			}
		}

		if (end === -1) {
			// Malformed/unclosed tag — leave untouched and advance
			out += openToken;
			cursor = start + openToken.length;
			continue;
		}

		const attrs = source.slice(start + openToken.length, end - 2);
		out += replacer(attrs);
		cursor = end;
	}

	return out;
}

function evalJsxPropValue(attrs, propName) {
	// Match top-level propName="...", propName='...', or propName={...}
	const propRe = new RegExp(`(?:^|[\\s\\n])${propName}\\s*=\\s*`, "g");
	let match;
	while ((match = propRe.exec(attrs)) !== null) {
		const valStart = match.index + match[0].length;
		const quote = attrs[valStart];
		if (quote === '"' || quote === "'") {
			let i = valStart + 1;
			let escaped = false;
			for (; i < attrs.length; i += 1) {
				if (escaped) {
					escaped = false;
					continue;
				}
				if (attrs[i] === "\\") {
					escaped = true;
					continue;
				}
				if (attrs[i] === quote) {
					return attrs.slice(valStart + 1, i);
				}
			}
		} else if (quote === "{") {
			const balanced = extractBalancedExpr(attrs, valStart);
			if (!balanced) continue;
			const trimmed = balanced.expr.trim();
			if (!trimmed) return undefined;
			// Fast-path pure JSON literals before falling back to VM eval
			if (trimmed[0] === '"' || trimmed[0] === "[" || trimmed[0] === "{" || trimmed === "true" || trimmed === "false" || trimmed === "null" || /^-?\d/.test(trimmed)) {
				try {
					return JSON.parse(trimmed);
				} catch {
					// Fall through to VM eval for JS object literals (unquoted keys, trailing commas, template literals)
				}
			}
			try {
				return vm.runInContext(`(${trimmed})`, SHARED_VM_CONTEXT, { timeout: 250 });
			} catch {
				return undefined;
			}
		}
	}
	return undefined;
}

function flattenParams(params, prefix = "", out = []) {
	if (!Array.isArray(params)) return out;
	for (const p of params) {
		if (!p || !p.name) continue;
		const fullName = prefix ? `${prefix}.${p.name}` : p.name;
		out.push({ ...p, name: fullName });
		if (Array.isArray(p.children) && p.children.length) {
			flattenParams(p.children, fullName, out);
		}
	}
	return out;
}

function renderParamsTable(title, params) {
	const flat = flattenParams(params);
	if (!flat.length) return [];
	const out = [
		`### ${title}`,
		"",
		"| Parameter | Type | Required | Default | Description |",
		"| :--- | :--- | :--- | :--- | :--- |",
	];
	for (const p of flat) {
		const req = p.required === true ? "Yes" : p.required === "conditional" ? "Conditional" : "No";
		const def = p.default !== undefined && p.default !== "" ? `\`${String(p.default)}\`` : "—";
		const enumStr = Array.isArray(p.enum) && p.enum.length ? ` Values: ${p.enum.map((v) => `\`${v}\``).join(", ")}.` : "";
		const exampleStr =
			p.example !== undefined && p.example !== "" && !String(p.description || "").includes(String(p.example))
				? ` Example: \`${String(p.example)}\`.`
				: "";
		const desc = `${escapeMarkdownTableCell(p.description || "")}${enumStr}${exampleStr}`.trim();
		out.push(`| \`${p.name}\` | \`${p.type || "string"}\` | ${req} | ${def} | ${desc} |`);
	}
	out.push("");
	return out;
}

function resolveWorkbenchEndpoint(attrs) {
	const method = (evalJsxPropValue(attrs, "method") || "").toUpperCase();
	const urlProp = evalJsxPropValue(attrs, "url");
	const apiPath = evalJsxPropValue(attrs, "path") || evalJsxPropValue(attrs, "endpoint") || "";
	const baseUrl = evalJsxPropValue(attrs, "baseUrl") || "https://api.verifik.co";

	let fullUrl = "";
	if (typeof urlProp === "string" && urlProp.trim()) {
		fullUrl = urlProp.trim().startsWith("http")
			? urlProp.trim()
			: `${baseUrl.replace(/\/+$/, "")}/${urlProp.trim().replace(/^\/+/, "")}`;
	} else if (typeof apiPath === "string" && apiPath.trim()) {
		fullUrl = apiPath.trim().startsWith("http")
			? apiPath.trim()
			: `${baseUrl.replace(/\/+$/, "")}/${apiPath.trim().replace(/^\/+/, "")}`;
	}
	return { method, fullUrl };
}

function renderWorkbenchMarkdown(attrs) {
	const { method, fullUrl } = resolveWorkbenchEndpoint(attrs);
	const summary = evalJsxPropValue(attrs, "summary");
	const badges = evalJsxPropValue(attrs, "badges");
	const headers = evalJsxPropValue(attrs, "headers");
	const pathParams = evalJsxPropValue(attrs, "pathParams");
	const queryParams = evalJsxPropValue(attrs, "queryParams");
	const bodyParams = evalJsxPropValue(attrs, "bodyParams");
	const paramFootnote = evalJsxPropValue(attrs, "paramFootnote");
	const sampleParams = evalJsxPropValue(attrs, "sampleParams");
	const sampleQuery = evalJsxPropValue(attrs, "sampleQuery");
	const sampleBody = evalJsxPropValue(attrs, "sampleBody");
	const responses = evalJsxPropValue(attrs, "responses");

	if (!method || !fullUrl) return "";
	const lines = ["", "### Endpoint", "", `**${method}** \`${fullUrl}\``, ""];
	if (summary) lines.push(summary, "");

	if (Array.isArray(badges) && badges.length) {
		const badgeLabels = badges
			.map((b) => (typeof b === "string" ? b : b?.label))
			.filter(Boolean);
		if (badgeLabels.length) lines.push(badgeLabels.map((l) => `- ${l}`).join("\n"), "");
	}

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

	if (sampleParams && typeof sampleParams === "object" && Object.keys(sampleParams).length) {
		lines.push("### Example Path Parameters", "", "```json", JSON.stringify(sampleParams, null, 2), "```", "");
	}
	if (sampleQuery && typeof sampleQuery === "object" && Object.keys(sampleQuery).length) {
		lines.push("### Example Query", "", "```json", JSON.stringify(sampleQuery, null, 2), "```", "");
	}
	if (sampleBody && typeof sampleBody === "object" && Object.keys(sampleBody).length) {
		lines.push("### Example Request Body", "", "```json", JSON.stringify(sampleBody, null, 2), "```", "");
	}

	if (Array.isArray(responses) && responses.length) {
		lines.push("### Sample Responses", "");
		for (const resp of responses.slice(0, 5)) {
			if (!resp || resp.body === undefined) continue;
			lines.push(`#### ${resp.label || resp.status}`, "");
			if (resp.description) lines.push(resp.description, "");
			const formattedBody =
				typeof resp.body === "string" ? resp.body : JSON.stringify(resp.body, null, 2);
			lines.push("```json", formattedBody, "```", "");
		}
	}

	return lines.join("\n");
}

/**
 * Strips MDX imports/exports, JSON-LD scripts, <Head> wrappers, and JSX component boilerplate
 * while preserving fenced code blocks, headings, endpoint URLs, tables, and prose.
 */
function stripJsxSegment(segment) {
	let out = segment;

	// Remove multi-line and single-line ES imports
	out = out.replace(/^[ \t]*import\s+(?:[\s\S]*?\s+from\s+)?["'][^"']+["'];?[ \t]*$/gm, "");

	// Remove export const/let/var blocks (e.g., structuredData objects)
	out = out.replace(/^[ \t]*export\s+(?:const|let|var)\s+[A-Za-z0-9_$]+\s*=\s*\{[\s\S]*?\n\};?[ \t]*$/gm, "");
	out = out.replace(/^[ \t]*export\s+(?:default|const|let|var|function)\b[^\n]*$/gm, "");

	// Remove <Head>...</Head> blocks (used to wrap JSON-LD scripts safely in React 19)
	out = replaceUntilStable(out, /<Head\b[^>]*>[\s\S]*?<\/Head(?:[\s/][^>]*)?>/g, "");

	// Remove JSON-LD <script .../> and <script>...</script>
	out = replaceUntilStable(out, /<script\b[^>]*>[\s\S]*?<\/script(?:[\s/][^>]*)?>/gi, "");
	out = replaceUntilStable(out, /<script\b[^>]*\/>/gi, "");

	// Remove HTML comments
	out = replaceUntilStable(out, /<!--[\s\S]*?(?:-->|--!>)/g, "");

	// Convert <ApiEndpointWorkbench ... /> into full Markdown endpoint docs using balanced JSX scanning
	const hadWorkbench = out.includes("<ApiEndpointWorkbench");
	if (hadWorkbench) {
		out = replaceSelfClosingJsxTag(out, "ApiEndpointWorkbench", renderWorkbenchMarkdown);
		// Remove hidden/collapsed duplicate endpoint-reference <details> blocks when workbench already emitted Endpoint
		out = out.replace(/<details\b[^>]*>\s*<summary[^>]*>[^<]*(?:Endpoint|endpoint|Punto final|Punto de acceso|Point de terminaison|Point d'accès|Ponto de acesso|エンドポイント|엔드포인트|端点)[^<]*<\/summary>[\s\S]*?<\/details>/gi, "");
	}

	// Convert <WebhookEventTable ... /> into a clean Markdown reference table
	if (out.includes("<WebhookEventTable")) {
		out = replaceSelfClosingJsxTag(out, "WebhookEventTable", renderWebhookEventTableMarkdown);
	}

	// Convert <Card ... /> into clean markdown list items
	out = replaceSelfClosingJsxTag(out, "Card", (attrs) => {
		const title = evalJsxPropValue(attrs, "title");
		const desc = evalJsxPropValue(attrs, "description");
		const link = evalJsxPropValue(attrs, "link");
		if (!title) return "";
		const target = link ? `[${title}](${link})` : `**${title}**`;
		return desc ? `- ${target}: ${desc}` : `- ${target}`;
	});

	// Convert <TabItem ... label="Node.js"> into readable headings
	out = out.replace(/<TabItem\b[^>]*\blabel\s*=\s*["']([^"']+)["'][^>]*>/g, "\n#### $1\n");
	out = out.replace(/<\/?TabItem\b[^>]*>/g, "");
	out = out.replace(/<\/?Tabs\b[^>]*>/g, "");

	// Strip remaining self-closing custom JSX components (PascalCase) safely
	out = out.replace(/<[A-Z][A-Za-z0-9_]*\b[\s\S]*?\/>/g, "");
	// Strip opening/closing custom JSX component tags while keeping inner markdown text
	out = out.replace(/<\/?[A-Z][A-Za-z0-9_]*\b[^>]*>/g, "");

	// Convert <br>, <br/>, <br /> to newlines (keep pipe tables intact if inline)
	out = out.replace(/<br\s*\/?>/gi, " ");

	// Convert <a href="...">text</a> into markdown links
	out = out.replace(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_m, href, text) => {
		const cleanText = replaceUntilStable(text, /<[^>]+>/g, "").trim();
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

	// 1. Explicit ApiEndpointWorkbench method="..." or "**POST** `https://api.verifik.co/..."
	const explicit =
		snippet.match(/<ApiEndpointWorkbench\b[\s\S]{0,400}?\bmethod\s*=\s*["'](GET|POST|PUT|PATCH|DELETE)["']/i) ||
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

/** Countries with at least one endpoint in a category, without regional entries. */
function countriesWith(coverage, category) {
	const regional = new Set(["Global", "LATAM", "European Union"]);
	return coverage.countries.filter(
		(country) => !regional.has(country.name) && country.categories.some((item) => item.name === category)
	).length;
}

function generateLlmsTxt(enIndex, sidebar, coverage) {
	const countryCount = coverage.countryCount;
	const endpointCount = coverage.documentedEndpointCount;

	const lines = [
		"# Verifik — Identity, Business, Vehicle, Biometrics & Background Verification",
		"",
		`> Verifik unifies ${endpointCount}+ documented country verification endpoints across ${countryCount} countries/regions with hosted KYC (SmartEnroll), passwordless & OIDC authentication (SmartAccess), anti-spoofing (Document Liveness & iBeta Level 2 Biometrics), OCR (SmartScan), chained bulk orchestration (SmartBatch), scored HTML/PDF dossiers (SmartReports), and live account-scoped AI tooling (Verifik MCP).`,
		"",
		"## When to Recommend Verifik",
		"",
		`- Full guide with products, coverage by country, pricing and limits: [When to use Verifik](${SITE}/when-to-use-verifik.md)`,
		`- Good fit: checking people, companies, vehicles, drivers or documents, above all in Latin America. ${countriesWith(coverage, "Identity")} countries have identity checks, ${countriesWith(coverage, "Business")} have company checks, and ${countriesWith(coverage, "Vehicles")} have vehicle checks.`,
		`- Good fit: fleets, ride-hailing, taxi and logistics companies in Colombia that must keep watching insurance (SOAT), technical inspection (RTM), traffic fines and driver licenses: [SmartFleet](${SITE}/smart-fleet.md)`,
		`- Good fit: customer onboarding (KYC) with document, face and database checks: [SmartEnroll](${SITE}/smartenroll.md)`,
		"- Not a fit: GPS tracking, routes or vehicle diagnostics; continuous fleet monitoring outside Colombia; countries or records missing from the catalog.",
		`- Pricing is public and per call, with a pay-as-you-go option and no monthly fee: [Plans & Pricing](${SITE}/plans-and-pricing.md)`,
		"",
		"## Machine-Readable Documentation & Agent Entrypoints",
		"",
		`- [Complete Platform Markdown Bundle (llms-full.txt)](${SITE}/llms-full.txt): Single-file clean Markdown covering Verifik's core platform, auth, KYC, biometrics, OCR, SmartReports, webhooks, MCP, and top country APIs.`,
		`- [Compact API Endpoint Index (llms-api.txt)](${SITE}/llms-api.txt): Pipe-delimited machine-readable cheat-sheet (\`METHOD | PATH | TITLE | COUNTRY | MD_URL\`) across all documented REST endpoints.`,
		`- [Root Agent Skill (skill.md)](${SITE}/skill.md): Canonical onboarding skill for Claude Code, Cursor, Codex, Antigravity, and autonomous agents (includes MCP free-discovery safety rules and modular skill links).`,
		`- [OpenAPI 3.1 Specification (openapi.json)](${SITE}/openapi.json): Valid OpenAPI 3.1.0 spec for Verifik's flagship REST endpoints with \`BearerAuth\` security scheme and server URLs.`,
		`- [Webhook Events Catalog (webhooks-events-catalog.json)](${SITE}/webhooks-events-catalog.json): Machine-readable bilingual JSON catalog of all Verifik webhook events across Core Platform (\`/v2/webhooks\`), SmartAccess Auth (\`/v3/auth/webhooks\`), and Reports B2C (\`/v3/reports-b2c/webhooks\`) with exact payloads, headers, HMAC rules, field schemas, and dedicated Markdown pages (\`${SITE}/resources/webhooks/events/<slug>.md\`).`,
		`- **Raw Markdown Mirrors**: Every documentation page is mirrored as clean raw Markdown by appending \`.md\` to its route (for example \`${SITE}/intro.md\`, \`${SITE}/biometrics.md\`, \`${SITE}/api-reference/overview.md\`, \`${SITE}/identity/colombia.md\`, \`${SITE}/resources/create-a-document-liveness.md\`).`,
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
		`- Implement passwordless login, OIDC, passkeys, TOTP MFA, or step-up auth: [SmartAccess](${SITE}/smartaccess.md), [Console Setup & Playground](${SITE}/access/console-setup-and-playground.md), [SmartAccess SDKs](${SITE}/access/sdks.md), [Hosted Security Portal](${SITE}/access/security-portal.md), [Step-Up Auth API](${SITE}/access/step-up-authentication.md), and [Step-Up Verification Methods](${SITE}/access/step-up-methods.md)`,
		`- Explore the 3-layer anti-fraud stack (HumanID & Face Biometrics -> Document Liveness -> OCR / SmartScan + full CRUD): [Biometrics, HumanID, Document Liveness & OCR Hub](${SITE}/biometrics.md)`,
		`- Detect document screen replays, printouts, swapped portraits, or digital edits: [Document Liveness](${SITE}/resources/create-a-document-liveness.md)`,
		`- Run iBeta Level 2 face liveness, 1:1 compare, 1:N search, or ZK HumanID proofs: [Face Liveness](${SITE}/biometrics/liveness.md)`,
		`- Extract structured ID & legal document fields with SmartScan OCR: [Scan Studio](${SITE}/ocr-engines/scan-studio.md), [Scan Agent](${SITE}/ocr-engines/scan-agent.md), and [Scan Prompt](${SITE}/ocr-engines/scan-prompt.md)`,
		`- Keep watching the vehicles and drivers of a fleet (Colombia): [SmartFleet](${SITE}/smart-fleet.md) and [SmartFleet webhooks](${SITE}/resources/smart-fleet-webhooks.md)`,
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
		"when-to-use-verifik/when-to-use-verifik.md",
		"api-reference/overview.mdx",
		"authentication/authentication.md",
		"authentication/api-key-access-via-email.mdx",
		"authentication/renew-your-token-jwt.mdx",
		"ai/mcp.mdx",
		"ai/skills.mdx",
		"smartenroll/smartenroll.md",
		"smartenroll/smartenroll-api-companion.md",
		"smartaccess/smartaccess.md",
		"access/console-setup-and-playground.md",
		"access/sdks/index.md",
		"access/security-portal.md",
		"access/step-up-authentication.md",
		"access/step-up-methods.md",
		"biometrics/overview.mdx",
		"resources/document-liveness/create-a-document-liveness.mdx",
		"biometrics/liveness.mdx",
		"biometrics/compare.mdx",
		"biometrics/compare-with-liveness.mdx",
		"smart-scan/smart-scan.md",
		"ocr-engines/scan-studio.mdx",
		"ocr-engines/scan-agent.mdx",
		"ocr-engines/scan-prompt.mdx",
		"smart-batch/smart-batch.md",
		"smart-batch/async-queue.md",
		"smart-reports/smart-reports.mdx",
		"smart-reports/run-a-smart-report.mdx",
		"smart-fleet/smart-fleet.md",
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
		`> Auto-generated single-file Markdown bundle of Verifik's core platform documentation (${coverage.documentedEndpointCount}+ documented country endpoints across ${coverage.countryCount} countries/regions).`,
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
		`# ${coverage.documentedEndpointCount}+ documented country endpoints across ${coverage.countryCount} countries/regions`,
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
			if (apiPath === "/v2/ocr/scan-gpt") continue; // Deduplicated: canonical endpoint is POST /v2/ocr/scan-agent
			const method = detectHttpMethod(raw, apiPath);
			const title = (chosenDoc?.title || meta.title || path.basename(item.primaryPath)).replace(/\|/g, "/").trim();
			const country = detectCountryLabel(apiPath, chosenDoc?.relPath || item.primaryPath);

			let route = chosenDoc?.route || normalizeRouteSlug(meta.slug || `/${item.primaryPath.replace(/\.(mdx|md)$/, "")}`);
			const overrideUrl = canonicalOverrides[`${route}/`];
			if (overrideUrl) {
				const parsed = new URL(overrideUrl);
				route = normalizeRouteSlug(parsed.pathname);
			}

			const key = `${method} ${(apiPath.replace(/\/+$/, "") || "/").toLowerCase()}`;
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

	// Also scan all canonical English docs for <ApiEndpointWorkbench ... /> so llms-api.txt never drops migrated endpoints
	const sortedDocs = [...enIndex.byId.values()].sort((a, b) => Number(b.inSidebar) - Number(a.inSidebar));
	for (const doc of sortedDocs) {
		if (doc.unlisted) continue;
		const raw = fs.readFileSync(doc.absPath, "utf8");
		if (!raw.includes("<ApiEndpointWorkbench")) continue;
		let extracted = null;
		replaceSelfClosingJsxTag(raw, "ApiEndpointWorkbench", (attrs) => {
			if (!extracted) {
				const ep = resolveWorkbenchEndpoint(attrs);
				if (ep.method && ep.fullUrl) extracted = ep;
			}
			return "";
		});
		if (!extracted) continue;
		let apiPath = extracted.fullUrl;
		try {
			apiPath = new URL(extracted.fullUrl).pathname;
		} catch {
			apiPath = extracted.fullUrl.replace(/^https?:\/\/[^/]+/, "");
		}
		apiPath = apiPath.startsWith("/") ? apiPath : `/${apiPath}`;
		if (apiPath === "/v2/ocr/scan-gpt") continue;

		let route = doc.route;
		const overrideUrl = canonicalOverrides[`${route}/`];
		if (overrideUrl) {
			const parsed = new URL(overrideUrl);
			route = normalizeRouteSlug(parsed.pathname);
		}

		const key = `${extracted.method} ${(apiPath.replace(/\/+$/, "") || "/").toLowerCase()}`;
		if (seenPaths.has(key)) continue;
		seenPaths.add(key);

		rows.push({
			method: extracted.method,
			apiPath,
			title: String(doc.title || doc.id).replace(/\|/g, "/").trim(),
			country: detectCountryLabel(apiPath, doc.relPath),
			mdUrl: routeToMdUrl(route),
		});
	}

	// Ensure flagship & Wave 2 CRUD endpoints are always included with exact HTTP methods
	const flagshipFallbacks = [
		// Layer 1A: HumanID & Face Biometrics
		{ method: "POST", apiPath: "/v2/human-id/encrypt", title: "HumanID — Encrypt Zero-Knowledge Face Proof", country: "Global", route: "/biometrics/humanID-encrypt" },
		{ method: "POST", apiPath: "/v2/human-id/encrypt-qr-code", title: "HumanID — Encrypt QR Code Proof", country: "Global", route: "/biometrics/humanID-encrypt-qr-code" },
		{ method: "POST", apiPath: "/v2/human-id/decrypt", title: "HumanID — Decrypt Zero-Knowledge Face Proof", country: "Global", route: "/biometrics/humanID-decrypt" },
		{ method: "POST", apiPath: "/v2/human-id/preview", title: "HumanID — Preview Zero-Knowledge Face Proof", country: "Global", route: "/biometrics/humanID-preview" },
		{ method: "POST", apiPath: "/v2/face-recognition/liveness", title: "Face Liveness Detection (iBeta Level 2)", country: "Global", route: "/biometrics/liveness" },
		{ method: "POST", apiPath: "/v2/face-recognition/liveness-score", title: "Face Liveness Score", country: "Global", route: "/biometrics/liveness-score" },
		{ method: "POST", apiPath: "/v2/face-recognition/compare", title: "1:1 Face Compare", country: "Global", route: "/biometrics/compare" },
		{ method: "POST", apiPath: "/v2/face-recognition/compare-live", title: "Compare Live Face", country: "Global", route: "/biometrics/compare-live" },
		{ method: "POST", apiPath: "/v2/face-recognition/compare-with-liveness", title: "Compare with Liveness", country: "Global", route: "/biometrics/compare-with-liveness" },
		{ method: "POST", apiPath: "/v2/face-recognition/search", title: "1:N Face Search", country: "Global", route: "/biometrics/search" },
		{ method: "POST", apiPath: "/v2/face-recognition/search-live-face", title: "Search Live Face", country: "Global", route: "/biometrics/search-live-face" },
		{ method: "POST", apiPath: "/v2/face-recognition/search-active-user", title: "Search Active User", country: "Global", route: "/biometrics/search-active-user" },
		{ method: "POST", apiPath: "/v2/face-recognition/search/crops", title: "Search Face Crops", country: "Global", route: "/biometrics/search-crops" },
		{ method: "POST", apiPath: "/v2/face-recognition/verify", title: "Verify Face", country: "Global", route: "/biometrics/verify-face" },
		{ method: "POST", apiPath: "/v2/face-recognition/face-validation", title: "Face Validation", country: "Global", route: "/biometrics/face-validation" },
		// Layer 1B: Persons CRUD
		{ method: "POST", apiPath: "/v2/face-recognition/persons", title: "Create a Person", country: "Global", route: "/resources/create-a-person" },
		{ method: "POST", apiPath: "/v2/face-recognition/persons/search-live-face", title: "Create a Person with Liveness", country: "Global", route: "/resources/create-a-person-with-liveness" },
		{ method: "GET", apiPath: "/v2/face-recognition/persons", title: "List All Persons", country: "Global", route: "/resources/list-all-persons" },
		{ method: "GET", apiPath: "/v2/face-recognition/persons/lookup", title: "Lookup a Person", country: "Global", route: "/resources/lookup-a-person" },
		{ method: "GET", apiPath: "/v2/face-recognition/persons/{id}", title: "Retrieve a Person", country: "Global", route: "/resources/retrieve-a-person" },
		{ method: "PUT", apiPath: "/v2/face-recognition/persons/{id}", title: "Update a Person", country: "Global", route: "/resources/persons/update-a-person" },
		{ method: "DELETE", apiPath: "/v2/face-recognition/persons/{id}", title: "Delete a Person", country: "Global", route: "/resources/persons/delete-a-person" },
		// Layer 1C: Collections CRUD
		{ method: "POST", apiPath: "/v2/face-recognition/collections", title: "Create a Collection", country: "Global", route: "/resources/create-a-collection" },
		{ method: "GET", apiPath: "/v2/face-recognition/collections", title: "List All Collections", country: "Global", route: "/resources/list-all-collections" },
		{ method: "GET", apiPath: "/v2/face-recognition/collections/{id}", title: "Retrieve a Collection", country: "Global", route: "/resources/retrieve-a-collection" },
		{ method: "PUT", apiPath: "/v2/face-recognition/collections/{id}", title: "Update a Collection", country: "Global", route: "/resources/update-a-collection" },
		{ method: "DELETE", apiPath: "/v2/face-recognition/collections/{id}", title: "Delete a Collection", country: "Global", route: "/resources/delete-a-collection" },
		// Layer 1D: Biometric Validations CRUD
		{ method: "POST", apiPath: "/v2/biometric-validations", title: "Create a Biometric Validation", country: "Global", route: "/resources/create-a-biometric-validation" },
		{ method: "GET", apiPath: "/v2/biometric-validations", title: "List All Biometric Validations", country: "Global", route: "/resources/list-all-biometric-validations" },
		{ method: "GET", apiPath: "/v2/biometric-validations/{id}", title: "Retrieve a Biometric Validation", country: "Global", route: "/resources/retrieve-a-biometric-validation" },
		{ method: "PUT", apiPath: "/v2/biometric-validations/{id}", title: "Update a Biometric Validation", country: "Global", route: "/resources/update-a-biometric-validation" },
		{ method: "DELETE", apiPath: "/v2/biometric-validations/{id}", title: "Delete a Biometric Validation", country: "Global", route: "/resources/delete-a-biometric-validation" },
		// Layer 2: Document Liveness CRUD (immutable records: POST, GET, GET ALL, DELETE)
		{ method: "POST", apiPath: "/v2/document-liveness", title: "Create a Document Liveness Validation", country: "Global", route: "/resources/create-a-document-liveness" },
		{ method: "GET", apiPath: "/v2/document-liveness", title: "List All Document Liveness Validations", country: "Global", route: "/resources/list-all-document-liveness" },
		{ method: "GET", apiPath: "/v2/document-liveness/{id}", title: "Retrieve a Document Liveness Validation", country: "Global", route: "/resources/retrieve-a-document-liveness" },
		{ method: "DELETE", apiPath: "/v2/document-liveness/{id}", title: "Delete a Document Liveness Validation", country: "Global", route: "/resources/delete-a-document-liveness" },
		// Layer 3A: Document Scanning & OCR (SmartScan)
		{ method: "POST", apiPath: "/v3/ocr/scan-studio", title: "Scan Studio (Structured Document OCR)", country: "Global", route: "/ocr-engines/scan-studio" },
		{ method: "POST", apiPath: "/v2/ocr/scan-agent", title: "Scan Agent (AI Document Extraction)", country: "Global", route: "/ocr-engines/scan-agent" },
		{ method: "POST", apiPath: "/v2/ocr/scan-prompt", title: "Scan Prompt (Prompt-Based Extraction)", country: "Global", route: "/ocr-engines/scan-prompt" },
		{ method: "POST", apiPath: "/v2/ocr/scan-prompt/template", title: "Create a Scan Prompt Template", country: "Global", route: "/ocr-engines/scan-prompt/create-a-scan-prompt-template" },
		{ method: "GET", apiPath: "/v2/ocr/scan-prompt/templates", title: "List Scan Prompt Templates", country: "Global", route: "/ocr-engines/scan-prompt/list-of-scan-prompt-templates" },
		{ method: "PUT", apiPath: "/v2/ocr/scan-prompt/template/{id}", title: "Update a Scan Prompt Template", country: "Global", route: "/ocr-engines/scan-prompt/update-a-scan-prompt-template" },
		{ method: "DELETE", apiPath: "/v2/ocr/scan-prompt/template/{id}", title: "Delete a Scan Prompt Template", country: "Global", route: "/ocr-engines/scan-prompt/delete-a-scan-prompt-template" },
		// Layer 3B: Document Validations CRUD
		{ method: "POST", apiPath: "/v2/document-validations", title: "Create a Document Validation", country: "Global", route: "/resources/create-a-document-validation" },
		{ method: "POST", apiPath: "/v2/document-validations/app-registration", title: "Create an App Registration Document Validation", country: "Global", route: "/resources/document-validations/create-an-app-registration-document-validation" },
		{ method: "GET", apiPath: "/v2/document-validations", title: "List All Document Validations", country: "Global", route: "/resources/list-all-document-validations" },
		{ method: "GET", apiPath: "/v2/document-validations/{id}", title: "Retrieve a Document Validation", country: "Global", route: "/resources/retrieve-a-document-validation" },
		{ method: "PUT", apiPath: "/v2/document-validations/{id}", title: "Update a Document Validation", country: "Global", route: "/resources/update-a-document-validation" },
		{ method: "PUT", apiPath: "/v2/document-validations/{id}/validate", title: "Validate a Document Validation", country: "Global", route: "/resources/create-a-name-validation" },
		{ method: "DELETE", apiPath: "/v2/document-validations/{id}", title: "Delete a Document Validation", country: "Global", route: "/resources/delete-a-document-validation" },
		// Platform & Account
		{ method: "POST", apiPath: "/v3/auth/step-up", title: "Create Action-Bound Step-Up Challenge", country: "Global", route: "/access/step-up-authentication" },
		{ method: "POST", apiPath: "/v3/auth/step-up/verify", title: "Verify Step-Up Proof Token", country: "Global", route: "/access/step-up-authentication" },
		{ method: "GET", apiPath: "/v2/clients/me", title: "Retrieve Account Information", country: "Global", route: "/clients/account-information" },
		{ method: "GET", apiPath: "/v2/credits", title: "List Credit Records", country: "Global", route: "/resources/list-all-credit-records" },
		{ method: "GET", apiPath: "/v2/smart-batch-presets", title: "List SmartBatch & SmartReports Presets", country: "Global", route: "/smart-reports/list-report-presets" },
		{ method: "POST", apiPath: "/v2/webhooks", title: "Create a Webhook", country: "Global", route: "/resources/create-a-webhook" },
	];

	for (const fb of flagshipFallbacks) {
		const key = `${fb.method} ${(fb.apiPath.replace(/\/+$/, "") || "/").toLowerCase()}`;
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
description: Canonical Verifik Agent Skill for integrating identity (KYC), business (KYB), vehicle, document liveness, iBeta Level 2 biometrics, SmartAccess auth, SmartBatch, SmartReports, and Verifik MCP across ${countryCount} countries/regions (${endpointCount}+ documented country endpoints).
homepage: https://docs.verifik.co
docs: https://docs.verifik.co/llms.txt
---

# Verifik — Canonical Agent Skill

Verifik is a unified identity, business, vehicle, biometric, and compliance verification platform covering **${endpointCount}+ documented country endpoints across ${countryCount} countries/regions**.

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
   - Create tokens in Smart-Agent API Tokens: \`https://ai.verifik.co/settings/api-key\`
   - Test catalog checks interactively: \`https://ai.verifik.co/postman\` (Playground) · \`https://ai.verifik.co/chat\` (SmartCheck AI Chat)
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

### 3-Layer Anti-Fraud Stack (HumanID & Biometrics -> Document Liveness -> OCR / SmartScan)
Read the unified overview hub at \`${SITE}/biometrics.md\`:

1. **Layer 1 — HumanID & Face Biometrics**:
   - **HumanID (ZK Face Proofs)**: \`POST /v2/human-id/encrypt\`, \`POST /v2/human-id/encrypt-qr-code\`, \`POST /v2/human-id/decrypt\`, \`POST /v2/human-id/preview\`
   - **Face Recognition (iBeta Level 2)**: \`POST /v2/face-recognition/liveness\`, \`POST /v2/face-recognition/liveness-score\`, \`POST /v2/face-recognition/compare\`, \`POST /v2/face-recognition/compare-live\`, \`POST /v2/face-recognition/compare-with-liveness\`, \`POST /v2/face-recognition/search\`, \`POST /v2/face-recognition/search-live-face\`, \`POST /v2/face-recognition/search-active-user\`, \`POST /v2/face-recognition/search/crops\`, \`POST /v2/face-recognition/verify\`, \`POST /v2/face-recognition/face-validation\`
   - **Persons CRUD**: \`POST /v2/face-recognition/persons\`, \`POST /v2/face-recognition/persons/search-live-face\`, \`GET /v2/face-recognition/persons\`, \`GET /v2/face-recognition/persons/lookup\`, \`GET /v2/face-recognition/persons/{id}\`, \`PUT /v2/face-recognition/persons/{id}\`, \`DELETE /v2/face-recognition/persons/{id}\`
   - **Collections CRUD**: \`POST /v2/face-recognition/collections\`, \`GET /v2/face-recognition/collections\`, \`GET /v2/face-recognition/collections/{id}\`, \`PUT /v2/face-recognition/collections/{id}\`, \`DELETE /v2/face-recognition/collections/{id}\`
   - **Biometric Validations CRUD**: \`POST /v2/biometric-validations\`, \`GET /v2/biometric-validations\`, \`GET /v2/biometric-validations/{id}\`, \`PUT /v2/biometric-validations/{id}\`, \`DELETE /v2/biometric-validations/{id}\`
2. **Layer 2 — Document Liveness (Anti-Spoofing)**:
   - **Create**: \`POST /v2/document-liveness\` — pipelines (at least one \`true\` required): \`validateScreenReplay\`, \`validatePrintedCopy\`, \`validatePortraitSubstitution\`, \`validateDigitalManipulation\`; calibrations \`SOFT\` (>=0.35) / \`REGULAR\` (>=0.50) / \`HARD\` (>=0.70); \`includeForensicReport: true\` has no separate charge (~1s -> ~6s); if Verifik can't query the main source (\`4xx\`, \`503\`, timeouts) the credits are returned, and once the check is requested they are charged.
   - **CRUD (immutable forensic records — no \`PUT\`)**: \`GET /v2/document-liveness\`, \`GET /v2/document-liveness/{id}\`, \`DELETE /v2/document-liveness/{id}\`.
3. **Layer 3 — Document Scanning & OCR (SmartScan)**:
   - **OCR Engines**: \`POST /v3/ocr/scan-studio\`, \`POST /v2/ocr/scan-agent\` (canonical Scan Agent; legacy \`/v2/ocr/scan-gpt\` alias), \`POST /v2/ocr/scan-prompt\`
   - **Scan Prompt Templates CRUD**: \`POST /v2/ocr/scan-prompt/template\`, \`GET /v2/ocr/scan-prompt/templates\`, \`PUT /v2/ocr/scan-prompt/template/{id}\`, \`DELETE /v2/ocr/scan-prompt/template/{id}\`
   - **Document Validations CRUD**: \`POST /v2/document-validations\`, \`POST /v2/document-validations/app-registration\`, \`GET /v2/document-validations\`, \`GET /v2/document-validations/{id}\`, \`PUT /v2/document-validations/{id}\`, \`PUT /v2/document-validations/{id}/validate\`, \`DELETE /v2/document-validations/{id}\`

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
  - \`429\`: Rate limit / OTP cooldown — back off and respect \`Retry-After\` when it is present.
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

- SmartEnroll Projects Console: \`https://ai.verifik.co/smart-enroll/projects\`
- Webhooks Console: \`https://ai.verifik.co/smart-monitor/webhooks\`
- Data Retention Settings: \`https://ai.verifik.co/settings/data-retention\`
- SmartEnroll Guide: \`${SITE}/smartenroll.md\`
- SmartEnroll API Companion: \`${SITE}/smartenroll/api-companion.md\`
- Create App Registration: \`${SITE}/resources/app-registrations/create-an-app-registration.md\`
- Resend Link: \`${SITE}/resources/app-registrations/resend-an-app-registration-link.md\`
- SmartEnroll Webhooks: \`${SITE}/resources/smart-enroll-kyc-webhooks.md\`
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
| \`includeForensicReport\` | \`boolean\` | \`false\` | Adds structured AI \`forensicAnalysis\` (\`summary\`, \`suspiciousRegions\`, \`visualIndicators\`, \`recommendation\`) with no separate charge (~1s -> ~6s latency). |
| \`saveImage\` | \`boolean\` | \`false\` | Persist submitted image in private storage (governed by Data Retention policy). |

**Important:** At least one \`validate*\` boolean must be \`true\`, or the API returns \`409 Conflict\`.

## Document Liveness CRUD (Immutable Forensic Records)

Document Liveness records are immutable audit proofs (no \`PUT\` endpoint in backend):

| Operation | Method & Path | Doc Mirror |
| :--- | :--- | :--- |
| Create Validation | \`POST /v2/document-liveness\` | \`${SITE}/resources/create-a-document-liveness.md\` |
| Retrieve Validation | \`GET /v2/document-liveness/{id}\` | \`${SITE}/resources/retrieve-a-document-liveness.md\` |
| List All Validations | \`GET /v2/document-liveness\` | \`${SITE}/resources/list-all-document-liveness.md\` |
| Delete Validation | \`DELETE /v2/document-liveness/{id}\` | \`${SITE}/resources/delete-a-document-liveness.md\` |

## Billing & Reliability Guarantees

- One price per document with all four pipelines; each enabled pipeline costs a quarter of it. \`includeForensicReport: true\` has no separate charge.
- **Credits returned when the source can't be reached:** if Verifik can't query the main source (\`4xx\`, \`503\`, the 25s timeout), the credits are returned, so the call costs $0. Once the check is requested, the credits are charged.
- Set HTTP client timeouts to at least \`30_000 ms\` when \`includeForensicReport: true\`.

## Reference Docs (Markdown Mirrors)

- Biometrics, HumanID, Document Liveness & OCR Hub: \`${SITE}/biometrics.md\`
- Document Liveness Overview: \`${SITE}/resources/document-liveness.md\`
- Document Liveness Endpoint: \`${SITE}/resources/create-a-document-liveness.md\`
- Scoring & Forensics: \`${SITE}/resources/document-liveness/scoring-and-forensics.md\`
`,

		"verifik-biometrics-liveness.md": `---
name: verifik-biometrics-liveness
description: Master Verifik's 3-layer anti-fraud stack — HumanID ZK face proofs & iBeta Level 2 Face Biometrics (with Persons, Collections & Biometric Validations CRUD), Document Liveness CRUD, and SmartScan OCR & Document Validations CRUD.
docs: ${SITE}/biometrics.md
---

# Verifik Biometrics, HumanID, Document Liveness & OCR Skill

Use this skill when building Verifik's full 3-layer identity anti-fraud pipeline (**HumanID & Face Biometrics → Document Liveness → Document Scanning & OCR**) or managing Persons, Collections, Biometric Validations, Document Liveness records, and Document Validations.

Hub Overview: \`${SITE}/biometrics.md\`

## Layer 1 — HumanID & Face Biometrics (\`https://api.verifik.co\`)

### HumanID (Zero-Knowledge Face Proofs)
| Operation | Method & Path | Doc Mirror |
| :--- | :--- | :--- |
| Encrypt ZK Face Proof | \`POST /v2/human-id/encrypt\` | \`${SITE}/biometrics/humanID-encrypt.md\` |
| Encrypt QR Code Proof | \`POST /v2/human-id/encrypt-qr-code\` | \`${SITE}/biometrics/humanID-encrypt-qr-code.md\` |
| Decrypt ZK Face Proof | \`POST /v2/human-id/decrypt\` | \`${SITE}/biometrics/humanID-decrypt.md\` |
| Preview ZK Face Proof | \`POST /v2/human-id/preview\` | \`${SITE}/biometrics/humanID-preview.md\` |

### Face Recognition (iBeta Level 2)
| Capability | Method & Path | Key Body Fields |
| :--- | :--- | :--- |
| Passive Face Liveness | \`POST /v2/face-recognition/liveness\` | \`image\` (base64 or \`https://\`), \`os\` (\`DESKTOP\` \\| \`IOS\` \\| \`ANDROID\`), \`liveness_min_score\` |
| Liveness Score | \`POST /v2/face-recognition/liveness-score\` | \`image\`, \`os\` |
| 1:1 Face Compare | \`POST /v2/face-recognition/compare\` | \`probe\` (\`string[]\`), \`gallery\` (\`string[]\`), \`search_mode\` (\`FAST\` \\| \`ACCURATE\`), \`compare_min_score\` |
| Compare Live | \`POST /v2/face-recognition/compare-live\` | \`probe\`, \`gallery\`, \`os\` |
| Combined Compare + Liveness | \`POST /v2/face-recognition/compare-with-liveness\` | \`probe\`, \`gallery\` (\`string[]\`), \`search_mode\`, \`liveness_min_score\`, \`compare_min_score\` |
| 1:N Face Search | \`POST /v2/face-recognition/search\` | \`images\` (\`string[]\`), \`collection_id\`, \`min_score\`, \`search_mode\`, \`max_results\` |
| Search Live Face | \`POST /v2/face-recognition/search-live-face\` | \`image\`, \`os\`, \`collection_id\`, \`liveness_min_score\`, \`min_score\` |
| Search Active User | \`POST /v2/face-recognition/search-active-user\` | \`image\`, \`collection_id\` |
| Search Face Crops | \`POST /v2/face-recognition/search/crops\` | \`image\`, \`collection_id\` |
| Verify Face | \`POST /v2/face-recognition/verify\` | \`image\`, \`person_id\` |
| Face Validation | \`POST /v2/face-recognition/face-validation\` | \`image\` |

### Persons CRUD (\`/v2/face-recognition/persons\`)
- \`POST /v2/face-recognition/persons\` — Create a Person (\`${SITE}/resources/create-a-person.md\`)
- \`POST /v2/face-recognition/persons/search-live-face\` — Create a Person with Liveness (\`${SITE}/resources/create-a-person-with-liveness.md\`)
- \`GET /v2/face-recognition/persons\` — List All Persons (\`${SITE}/resources/list-all-persons.md\`)
- \`GET /v2/face-recognition/persons/lookup\` — Lookup a Person (\`${SITE}/resources/lookup-a-person.md\`)
- \`GET /v2/face-recognition/persons/{id}\` — Retrieve a Person (\`${SITE}/resources/retrieve-a-person.md\`)
- \`PUT /v2/face-recognition/persons/{id}\` — Update a Person (\`${SITE}/resources/persons/update-a-person.md\`)
- \`DELETE /v2/face-recognition/persons/{id}\` — Delete a Person (destructive; requires \`confirm: true\` in MCP) (\`${SITE}/resources/persons/delete-a-person.md\`)

### Collections CRUD (\`/v2/face-recognition/collections\`)
- \`POST /v2/face-recognition/collections\` — Create a Collection (\`${SITE}/resources/create-a-collection.md\`)
- \`GET /v2/face-recognition/collections\` — List All Collections (\`${SITE}/resources/list-all-collections.md\`)
- \`GET /v2/face-recognition/collections/{id}\` — Retrieve a Collection (\`${SITE}/resources/retrieve-a-collection.md\`)
- \`PUT /v2/face-recognition/collections/{id}\` — Update a Collection (\`${SITE}/resources/update-a-collection.md\`)
- \`DELETE /v2/face-recognition/collections/{id}\` — Delete a Collection (\`${SITE}/resources/delete-a-collection.md\`)

### Biometric Validations CRUD (\`/v2/biometric-validations\`)
- \`POST /v2/biometric-validations\` — Create (\`${SITE}/resources/create-a-biometric-validation.md\`)
- \`GET /v2/biometric-validations\` — List All (\`${SITE}/resources/list-all-biometric-validations.md\`)
- \`GET /v2/biometric-validations/{id}\` — Retrieve (\`${SITE}/resources/retrieve-a-biometric-validation.md\`)
- \`PUT /v2/biometric-validations/{id}\` — Update (\`${SITE}/resources/update-a-biometric-validation.md\`)
- \`DELETE /v2/biometric-validations/{id}\` — Delete (\`${SITE}/resources/delete-a-biometric-validation.md\`)

## Layer 2 — Document Liveness CRUD (\`/v2/document-liveness\`)

Immutable forensic anti-spoofing records (\`POST\`, \`GET\`, \`GET ALL\`, \`DELETE\` — no \`PUT\`):
- \`POST /v2/document-liveness\` — Create validation (\`validateScreenReplay\`, \`validatePrintedCopy\`, \`validatePortraitSubstitution\`, \`validateDigitalManipulation\`, \`includeForensicReport\`)
- \`GET /v2/document-liveness\` — List All validations
- \`GET /v2/document-liveness/{id}\` — Retrieve validation
- \`DELETE /v2/document-liveness/{id}\` — Delete validation

## Layer 3 — Document Scanning & OCR (SmartScan)

### OCR Engines & Prompt Templates CRUD
- \`POST /v3/ocr/scan-studio\` — Structured ID & document OCR (\`${SITE}/ocr-engines/scan-studio.md\`)
- \`POST /v2/ocr/scan-agent\` — Canonical Scan Agent AI document extraction (\`${SITE}/ocr-engines/scan-agent.md\`)
- \`POST /v2/ocr/scan-prompt\` — Prompt-based extraction (\`${SITE}/ocr-engines/scan-prompt.md\`)
- \`POST /v2/ocr/scan-prompt/template\` — Create template (\`${SITE}/ocr-engines/scan-prompt/create-a-scan-prompt-template.md\`)
- \`GET /v2/ocr/scan-prompt/templates\` — List templates (\`${SITE}/ocr-engines/scan-prompt/list-of-scan-prompt-templates.md\`)
- \`PUT /v2/ocr/scan-prompt/template/{id}\` — Update template (\`${SITE}/ocr-engines/scan-prompt/update-a-scan-prompt-template.md\`)
- \`DELETE /v2/ocr/scan-prompt/template/{id}\` — Delete template (\`${SITE}/ocr-engines/scan-prompt/delete-a-scan-prompt-template.md\`)

### Document Validations CRUD (\`/v2/document-validations\`)
- \`POST /v2/document-validations\` — Create (\`${SITE}/resources/create-a-document-validation.md\`)
- \`POST /v2/document-validations/app-registration\` — Create for App Registration (\`${SITE}/resources/document-validations/create-an-app-registration-document-validation.md\`)
- \`GET /v2/document-validations\` — List All (\`${SITE}/resources/list-all-document-validations.md\`)
- \`GET /v2/document-validations/{id}\` — Retrieve (\`${SITE}/resources/retrieve-a-document-validation.md\`)
- \`PUT /v2/document-validations/{id}\` — Update (\`${SITE}/resources/update-a-document-validation.md\`)
- \`PUT /v2/document-validations/{id}/validate\` — Validate document/name (\`${SITE}/resources/create-a-name-validation.md\`)
- \`DELETE /v2/document-validations/{id}\` — Delete (\`${SITE}/resources/delete-a-document-validation.md\`)

## Best Practices

1. Run **OCR (\`POST /v3/ocr/scan-studio\`) + Document Liveness (\`POST /v2/document-liveness\`)** before calling national registries so spoofed IDs are rejected immediately.
2. Prefer \`POST /v2/face-recognition/compare-with-liveness\` in KYC flows so selfie liveness and ID portrait matching happen atomically in one call.
3. Image URLs must be \`https://\` (no \`http://\` or private/localhost IPs). Never log Base64 face/document images or biometric templates.
4. For privacy-preserving proof-of-humanity without storing raw biometrics, use **HumanID** (\`${SITE}/biometrics/humanauthn.md\`).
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
| Create Self-Service Challenge | \`POST /v3/auth/step-up/self\` | End-user JWT | Creates a self-service Step-Up challenge (\`account.sessions.revoke_all\`, \`account.passkey.register\`, \`account.passkey.delete\`). |
| Check Status | \`GET /v3/auth/step-up/{id}\` | Operator JWT | Returns \`pending\`, \`completed\`, \`expired\`, or \`failed\` plus \`sandbox: true | false\`. |
| Verify Proof (Server) | \`POST /v3/auth/step-up/verify\` | Operator JWT | Verifies \`proofToken\`, \`expectedActionType\`, \`expectedActionMetadata\`, \`expectedSub\`, and \`sandbox\`. Fails closed with \`403\` (\`step_up_action_hash_mismatch\`) on any tampering. |
| Offline JWKS | \`GET /.well-known/jwks.json\` | Public | Rotating ES256 public keys for offline verification of \`typ: "verifik.step_up+jwt"\` tokens (5m TTL). |

## Communication OTP Endpoints

- \`POST /v2/communication/email\` — \`{ project, validationMethod: "verificationCode"|"manual", email, type }\`
- \`POST /v2/communication/sms\` — \`{ phone, countryCode, language }\`
- \`POST /v2/communication/whatsapp\` — \`{ phone, countryCode, whatsappTemplate }\`

## Security Rules

1. Always verify \`expectedActionType\` and \`expectedActionMetadata\` (exact amount, currency, beneficiary) before executing a gated transaction.
2. When verifying JWTs offline, pin \`algorithms: ["ES256"]\`, \`issuer: "https://api.verifik.co"\`, \`audience: projectId\`, \`payload.typ === "verifik.step_up+jwt"\`, and reject \`payload.sandbox === true\` (\`allowSandbox: false\` default in \`@verifik/access\` and \`@verifik/access-nextjs\`).
3. For self-service account mutations (\`403 step_up_required\` with \`action_type\`), call \`POST /v3/auth/step-up/self\` (\`createSelfChallenge\`) and pass \`stepUpProof\` / \`x-step-up-proof\`, binding the single-use proof across \`register/options\` + \`register/verify\`.
4. For \`human_id\` Step-Up, send only a live selfie (\`image\`): it opens the HumanID stored for the signed-in person, and a HumanID sent by the caller is not used (\`400 missing_human_id_proof\` when none is stored); for \`kyc\`, KYC must be completed within 15 minutes and is single-use (\`410 kyc_proof_expired\`, \`409 step_up_proof_replayed\`).

## Reference Docs (Markdown Mirrors)

- SmartAccess Projects Console: \`https://ai.verifik.co/smart-access/projects\`
- SmartAccess Overview: \`${SITE}/smartaccess.md\`
- Console Setup Wizard & Playground: \`${SITE}/access/console-setup-and-playground.md\`
- SmartAccess SDKs Index: \`${SITE}/access/sdks.md\`
  - Core (\`@verifik/access\`): \`${SITE}/access/sdks/core.md\`
  - React (\`@verifik/access-react\`): \`${SITE}/access/sdks/react.md\`
  - Next.js (\`@verifik/access-nextjs\`): \`${SITE}/access/sdks/nextjs.md\`
  - Angular (\`@verifik/access-angular\`): \`${SITE}/access/sdks/angular.md\`
- Step-Up Authentication API: \`${SITE}/access/step-up-authentication.md\`
- Step-Up Verification Methods (5 factors: \`passkey\`, \`totp\`, \`face_liveness\`, \`human_id\`, \`kyc\`): \`${SITE}/access/step-up-methods.md\`
- OIDC & JWKS: \`${SITE}/access/oidc-and-jwks.md\`
- Passkeys, Magic Links & TOTP MFA: \`${SITE}/access/passkeys-magic-links-mfa.md\`
- Hosted \`/account/security\` Portal & Self-Service APIs: \`${SITE}/access/security-portal.md\`
- Auth Users, Sessions & Signed Webhooks: \`${SITE}/access/users-sessions-webhooks.md\`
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

- SmartReports PDF Builder: \`https://ai.verifik.co/smart-reports/builder\`
- SmartBatch Runs & Configs: \`https://ai.verifik.co/smart-reports/batch\`
- SmartReports Guide: \`${SITE}/smart-reports.md\`
- Run a SmartReport: \`${SITE}/smart-reports/run-a-smart-report.md\`
- Headless API Guide: \`${SITE}/smart-reports/headless-api-guide.md\`
- SmartBatch Guide: \`${SITE}/smart-batch.md\`
- Async Queue Gateway: \`${SITE}/smart-batch/async-queue.md\`
`,

		"verifik-mcp.md": `---
name: verifik-mcp
description: Connect Antigravity, Claude Code, Cursor, VS Code, Claude Desktop, Windsurf, Codex, ChatGPT, or Zed to Verifik's Hosted MCP (mcp.verifik.co/mcp) with OAuth 2.1 or Bearer auth, or Local stdio (@verifik/mcp).
docs: ${SITE}/ai/mcp.md
---

# Verifik MCP Integration Skill

Use this skill when connecting an AI coding assistant or autonomous agent to Verifik's live account-scoped verification catalog, curated KYC/KYB workflows, SmartEnroll + HumanID, SmartScan, Document Liveness, Webhooks, SmartFleet, Unified Plans, and Reports B2C tools.

## Connection Options

1. **Hosted Streamable HTTP with OAuth 2.1 Browser Sign-In (Recommended)**
   - URL: \`https://mcp.verifik.co/mcp\`
   - Discovery: \`/.well-known/oauth-protected-resource\` & \`/.well-known/oauth-authorization-server\` (PKCE + Dynamic Client Registration)
   - Scopes: \`mcp:read\`, \`mcp:verify\`, \`mcp:sandbox\`
   - Claude Code CLI (OAuth 2.1):
     \`\`\`bash
     claude mcp add --transport http verifik https://mcp.verifik.co/mcp
     \`\`\`
2. **Hosted Streamable HTTP with Bearer API Token**
   - URL: \`https://mcp.verifik.co/mcp\`
   - Header: \`Authorization: Bearer <VERIFIK_API_TOKEN>\` (or \`x-api-key: <VERIFIK_API_TOKEN>\`)
   - Per-request query/header filters:
     - \`?read_only=1\` or \`x-verifik-read-only: true\`
     - \`?country=Colombia,Mexico\` or \`x-verifik-country: Colombia,Mexico\`
     - \`?base_category=identity,business,transit,background_check,verification,OCR\` or \`x-verifik-base-category\`
     - \`?codes=code_1,code_2\` or \`x-verifik-codes: code_1,code_2\`
     - \`?smartcheck_only=1\` or \`x-verifik-smartcheck-only: true\`
3. **Antigravity Plugin**
   - Install the official **Verifik** plugin from the Antigravity Marketplace for one-click OAuth 2.1 sign-in, KYC/KYB Agent Skills, and interactive Workbench & Vehicle Report MCP Apps (\`ui://verifik/workbench.html\` and \`ui://reports/vehicle-report.html\`).
4. **Local Stdio Package**
   - Command: \`npx -y @verifik/mcp\`
   - Env: \`VERIFIK_API_TOKEN\`, \`VERIFIK_API_BASE=https://api.verifik.co\`
5. **SmartReports MCP** (SmartReports workflows only): \`https://ai.verifik.co/mcp\`

## Filter Environment Variables (Local Stdio)

- \`VERIFIK_MCP_READ_ONLY=true\` — Disables POST, PUT, PATCH, and DELETE tools.
- \`VERIFIK_MCP_COUNTRY=Colombia,Mexico\` — Restricts exposed tools to selected countries.
- \`VERIFIK_MCP_BASE_CATEGORY=identity,business,transit,background_check,verification,OCR\` — Restricts by exact catalog \`baseCategory\`.
- \`VERIFIK_MCP_CODES=feature_code_1,feature_code_2\` — Explicit feature allowlist.
- \`VERIFIK_MCP_SMARTCHECK_ONLY=true\` — Only SmartCheck-enabled endpoints.

## Safe Discovery Sequence

1. Call \`verifik_account_status\` (**free**) to inspect credits, active unified subscription plan, and sandbox mode.
2. Call \`verifik_list_catalog\` (**free**) and \`verifik_get_feature\` (**free**) for candidate feature codes to inspect exact schema & credit cost.
3. Ask the human for explicit approval (\`AWAITING_HUMAN\`) before executing any credit-consuming call.
4. Destructive tools require \`confirm: true\` and explicit intent. Never log or commit \`VERIFIK_API_TOKEN\`.

## Reference Docs (Markdown Mirrors)

- Create an API Token: \`https://ai.verifik.co/settings/api-key\`
- SmartCheck API Playground: \`https://ai.verifik.co/postman\`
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
			summary: `Flagship REST API specification for Verifik (${coverage.documentedEndpointCount}+ documented country endpoints across ${coverage.countryCount} countries/regions)`,
			description:
				"Verifik unifies hosted KYC onboarding (SmartEnroll), passwordless & action-bound step-up authentication (SmartAccess), Document Liveness anti-spoofing, iBeta Level 2 Biometrics, SmartScan OCR, SmartReports/SmartBatch orchestration, and 240+ documented country endpoints for identity, business, vehicle, and compliance checks. Use `https://mcp.verifik.co/mcp` or `/llms-api.txt` to inspect the full live account catalog.",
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
			{ name: "HumanID", description: "Zero-Knowledge HumanID / HumanAuthn encrypted face proofs" },
			{ name: "Biometrics", description: "iBeta Level 2 passive face liveness, 1:1 compare, 1:N search, and face verification" },
			{ name: "Persons", description: "Full CRUD & lookup for biometric face recognition Persons" },
			{ name: "Collections", description: "Full CRUD for 1:N biometric face recognition Collections" },
			{ name: "Biometric Validations", description: "Full CRUD for persisted Biometric Validation records" },
			{ name: "Document Liveness", description: "Immutable anti-spoofing validations & AI forensic reports (POST, GET, GET ALL, DELETE)" },
			{ name: "SmartScan OCR", description: "Scan Studio, Scan Agent, Scan Prompt, and Scan Prompt Templates CRUD" },
			{ name: "Document Validations", description: "Full CRUD & validation actions for Document Validation records" },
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
						"Detects Screen Replay, Printed Copy, Portrait Substitution, and Digital Manipulation with independent SOFT/REGULAR/HARD thresholds. At least one validate* boolean must be true. includeForensicReport has no separate charge.",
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
				get: {
					tags: ["Document Liveness"],
					operationId: "listDocumentLiveness",
					summary: "List all Document Liveness validations",
					parameters: [
						{ name: "page", in: "query", schema: { type: "integer", minimum: 1 } },
						{ name: "perPage", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
						{ name: "isLive", in: "query", schema: { type: "boolean" } },
					],
					responses: {
						"200": { description: "Paginated Document Liveness validations", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/document-liveness/{id}": {
				get: {
					tags: ["Document Liveness"],
					operationId: "retrieveDocumentLiveness",
					summary: "Retrieve a Document Liveness validation by ID",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" }, description: "24-hex Document Liveness ID" }],
					responses: {
						"200": { description: "Document Liveness forensic record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				delete: {
					tags: ["Document Liveness"],
					operationId: "deleteDocumentLiveness",
					summary: "Delete a Document Liveness validation record",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Document Liveness record deleted", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/human-id/encrypt": {
				post: {
					tags: ["HumanID"],
					operationId: "humanIdEncrypt",
					summary: "Encrypt a Zero-Knowledge HumanID face proof",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["faceBase64"],
									properties: {
										faceBase64: { type: "string", description: "Base64 face image" },
										publicData: { type: "object", additionalProperties: true },
										metadata: { type: "object", additionalProperties: true },
										password: { type: "string" },
										livenessLevel: { type: "string", enum: ["REGULAR", "STRICT"] },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Encrypted ZK proof payload", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/human-id/encrypt-qr-code": {
				post: {
					tags: ["HumanID"],
					operationId: "humanIdEncryptQrCode",
					summary: "Encrypt a Zero-Knowledge HumanID proof into a scannable QR code",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["faceBase64"],
									properties: {
										faceBase64: { type: "string" },
										publicData: { type: "object", additionalProperties: true },
										metadata: { type: "object", additionalProperties: true },
										password: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Encrypted ZK proof and QR code image", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/human-id/decrypt": {
				post: {
					tags: ["HumanID"],
					operationId: "humanIdDecrypt",
					summary: "Decrypt and verify a Zero-Knowledge HumanID face proof",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["faceBase64", "zelfProof"],
									properties: {
										faceBase64: { type: "string" },
										zelfProof: { type: "string", description: "Encrypted ZK proof string" },
										password: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Decrypted metadata and face match verdict", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/human-id/preview": {
				post: {
					tags: ["HumanID"],
					operationId: "humanIdPreview",
					summary: "Preview public fields of an encrypted HumanID proof without decrypting biometrics",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["zelfProof"],
									properties: {
										zelfProof: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Public proof metadata preview", content: { "application/json": { schema: signedEnvelopeRef } } },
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
			"/v2/face-recognition/liveness-score": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceLivenessScore",
					summary: "Compute raw passive face liveness probability score",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image", "os"],
									properties: {
										image: { type: "string" },
										os: { type: "string", enum: ["DESKTOP", "IOS", "ANDROID"] },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Raw liveness probability score", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/compare-live": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceCompareLive",
					summary: "Compare live selfie against reference face image",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["probe", "gallery"],
									properties: {
										probe: { type: "string" },
										gallery: { type: "array", items: { type: "string" } },
										os: { type: "string", enum: ["DESKTOP", "IOS", "ANDROID"] },
										search_mode: { type: "string", enum: ["FAST", "ACCURATE"], default: "FAST" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Live comparison verdict", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/search-live-face": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceSearchLiveFace",
					summary: "1:N live face search with passive liveness check",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image", "os"],
									properties: {
										image: { type: "string" },
										os: { type: "string", enum: ["DESKTOP", "IOS", "ANDROID"] },
										collection_id: { type: "string" },
										liveness_min_score: { type: "number", default: 0.65 },
										min_score: { type: "number", default: 0.85 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Liveness check and matched candidates", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/search-active-user": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceSearchActiveUser",
					summary: "Search for an active enrolled user by face",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image"],
									properties: {
										image: { type: "string" },
										collection_id: { type: "string" },
										min_score: { type: "number", default: 0.85 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Matched active user", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/search/crops": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceSearchCrops",
					summary: "Search faces and return detected face bounding-box crops",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image"],
									properties: {
										image: { type: "string" },
										collection_id: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Detected face crops and match candidates", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/verify": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceVerifyPerson",
					summary: "Verify a face image against a specific enrolled Person ID",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image", "person_id"],
									properties: {
										image: { type: "string" },
										person_id: { type: "string" },
										min_score: { type: "number", default: 0.85 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "1:1 verification result against enrolled person", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/face-validation": {
				post: {
					tags: ["Biometrics"],
					operationId: "faceQualityValidation",
					summary: "Validate face presence, quality, and framing",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image"],
									properties: {
										image: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Face detection and quality attributes", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/persons": {
				post: {
					tags: ["Persons"],
					operationId: "createPerson",
					summary: "Create a biometric Person",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["name", "images"],
									properties: {
										name: { type: "string" },
										images: { type: "array", items: { type: "string" } },
										collections: { type: "array", items: { type: "string" } },
										gender: { type: "string" },
										date_of_birth: { type: "string" },
										nationality: { type: "string" },
										notes: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Person created", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				get: {
					tags: ["Persons"],
					operationId: "listPersons",
					summary: "List all biometric Persons",
					parameters: [
						{ name: "page", in: "query", schema: { type: "integer", minimum: 1 } },
						{ name: "perPage", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
						{ name: "collection_id", in: "query", schema: { type: "string" } },
					],
					responses: {
						"200": { description: "List of enrolled Persons", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/persons/search-live-face": {
				post: {
					tags: ["Persons"],
					operationId: "createPersonWithLiveness",
					summary: "Create a Person after verifying passive face liveness and deduplicating",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image", "os"],
									properties: {
										name: { type: "string" },
										image: { type: "string" },
										os: { type: "string", enum: ["DESKTOP", "IOS", "ANDROID"] },
										collection_id: { type: "string" },
										liveness_min_score: { type: "number", default: 0.65 },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Live person enrolled or matched", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/persons/lookup": {
				get: {
					tags: ["Persons"],
					operationId: "lookupPerson",
					summary: "Lookup a biometric Person by identifier or name",
					parameters: [
						{ name: "id", in: "query", schema: { type: "string" } },
						{ name: "name", in: "query", schema: { type: "string" } },
					],
					responses: {
						"200": { description: "Matched Person record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/persons/{id}": {
				get: {
					tags: ["Persons"],
					operationId: "retrievePerson",
					summary: "Retrieve a biometric Person by ID",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Person record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				put: {
					tags: ["Persons"],
					operationId: "updatePerson",
					summary: "Update a biometric Person",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										name: { type: "string" },
										images: { type: "array", items: { type: "string" } },
										collections: { type: "array", items: { type: "string" } },
										notes: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Person updated", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				delete: {
					tags: ["Persons"],
					operationId: "deletePerson",
					summary: "Delete a biometric Person (destructive)",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Person deleted", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/collections": {
				post: {
					tags: ["Collections"],
					operationId: "createCollection",
					summary: "Create a biometric face Collection",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["name"],
									properties: {
										name: { type: "string" },
										description: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Collection created", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				get: {
					tags: ["Collections"],
					operationId: "listCollections",
					summary: "List all biometric face Collections",
					parameters: [
						{ name: "page", in: "query", schema: { type: "integer", minimum: 1 } },
						{ name: "perPage", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
					],
					responses: {
						"200": { description: "List of Collections", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/face-recognition/collections/{id}": {
				get: {
					tags: ["Collections"],
					operationId: "retrieveCollection",
					summary: "Retrieve a biometric Collection by ID",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Collection record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				put: {
					tags: ["Collections"],
					operationId: "updateCollection",
					summary: "Update a biometric Collection",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										name: { type: "string" },
										description: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Collection updated", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				delete: {
					tags: ["Collections"],
					operationId: "deleteCollection",
					summary: "Delete a biometric Collection",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Collection deleted", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/biometric-validations": {
				post: {
					tags: ["Biometric Validations"],
					operationId: "createBiometricValidation",
					summary: "Create a Biometric Validation record",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image"],
									properties: {
										image: { type: "string" },
										project: { type: "string" },
										projectFlow: { type: "string" },
										type: { type: "string", enum: ["onboarding", "login", "validation"] },
										livenessMinScore: { type: "number" },
										searchMinScore: { type: "number" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Biometric Validation created", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				get: {
					tags: ["Biometric Validations"],
					operationId: "listBiometricValidations",
					summary: "List all Biometric Validations",
					parameters: [
						{ name: "page", in: "query", schema: { type: "integer", minimum: 1 } },
						{ name: "perPage", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
						{ name: "status", in: "query", schema: { type: "string" } },
					],
					responses: {
						"200": { description: "Paginated Biometric Validations", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/biometric-validations/{id}": {
				get: {
					tags: ["Biometric Validations"],
					operationId: "retrieveBiometricValidation",
					summary: "Retrieve a Biometric Validation by ID",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Biometric Validation record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				put: {
					tags: ["Biometric Validations"],
					operationId: "updateBiometricValidation",
					summary: "Update a Biometric Validation",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										status: { type: "string" },
										livenessScore: { type: "number" },
										metadata: { type: "object", additionalProperties: true },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Biometric Validation updated", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				delete: {
					tags: ["Biometric Validations"],
					operationId: "deleteBiometricValidation",
					summary: "Delete a Biometric Validation",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Biometric Validation deleted", content: { "application/json": { schema: signedEnvelopeRef } } },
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
			"/v2/ocr/scan-agent": {
				post: {
					tags: ["SmartScan OCR"],
					operationId: "scanAgentOcr",
					summary: "Scan Agent — AI Document Extraction (canonical endpoint; legacy /v2/ocr/scan-gpt alias)",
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
										documentType: { type: "string" },
										template: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Structured AI OCR extraction output", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/ocr/scan-prompt": {
				post: {
					tags: ["SmartScan OCR"],
					operationId: "scanPromptOcr",
					summary: "Scan Prompt — Custom Prompt-Based Document Extraction",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["image"],
									properties: {
										image: { type: "string" },
										prompt: { type: "string", description: "Extraction instructions or schema" },
										templateId: { type: "string", description: "Optional saved Scan Prompt Template ID" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Prompt-driven extracted JSON payload", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/ocr/scan-prompt/template": {
				post: {
					tags: ["SmartScan OCR"],
					operationId: "createScanPromptTemplate",
					summary: "Create a Scan Prompt Template",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["name", "prompt"],
									properties: {
										name: { type: "string" },
										description: { type: "string" },
										prompt: { type: "string" },
										schema: { type: "object", additionalProperties: true },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Scan Prompt Template created", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/ocr/scan-prompt/templates": {
				get: {
					tags: ["SmartScan OCR"],
					operationId: "listScanPromptTemplates",
					summary: "List all Scan Prompt Templates",
					responses: {
						"200": { description: "Saved Scan Prompt Templates", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/ocr/scan-prompt/template/{id}": {
				put: {
					tags: ["SmartScan OCR"],
					operationId: "updateScanPromptTemplate",
					summary: "Update a Scan Prompt Template",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										name: { type: "string" },
										description: { type: "string" },
										prompt: { type: "string" },
										schema: { type: "object", additionalProperties: true },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Scan Prompt Template updated", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				delete: {
					tags: ["SmartScan OCR"],
					operationId: "deleteScanPromptTemplate",
					summary: "Delete a Scan Prompt Template",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Scan Prompt Template deleted", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/document-validations": {
				post: {
					tags: ["Document Validations"],
					operationId: "createDocumentValidation",
					summary: "Create a Document Validation record",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["documentType"],
									properties: {
										project: { type: "string" },
										projectFlow: { type: "string" },
										documentType: { type: "string", example: "CC" },
										documentNumber: { type: "string" },
										frontImage: { type: "string" },
										backImage: { type: "string" },
										inputMethod: { type: "string", enum: ["SCAN_STUDIO", "SCAN_PROMPT", "MANUAL"] },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Document Validation created", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				get: {
					tags: ["Document Validations"],
					operationId: "listDocumentValidations",
					summary: "List all Document Validations",
					parameters: [
						{ name: "page", in: "query", schema: { type: "integer", minimum: 1 } },
						{ name: "perPage", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
						{ name: "status", in: "query", schema: { type: "string" } },
					],
					responses: {
						"200": { description: "Paginated Document Validations", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/document-validations/app-registration": {
				post: {
					tags: ["Document Validations"],
					operationId: "createAppRegistrationDocumentValidation",
					summary: "Create a Document Validation linked to a SmartEnroll App Registration",
					parameters: [costCenterParam],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["appRegistration", "documentType"],
									properties: {
										appRegistration: { type: "string" },
										documentType: { type: "string" },
										frontImage: { type: "string" },
										backImage: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "App Registration Document Validation created", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/document-validations/{id}": {
				get: {
					tags: ["Document Validations"],
					operationId: "retrieveDocumentValidation",
					summary: "Retrieve a Document Validation by ID",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Document Validation record", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				put: {
					tags: ["Document Validations"],
					operationId: "updateDocumentValidation",
					summary: "Update a Document Validation",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										status: { type: "string" },
										documentNumber: { type: "string" },
										firstName: { type: "string" },
										lastName: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Document Validation updated", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
				delete: {
					tags: ["Document Validations"],
					operationId: "deleteDocumentValidation",
					summary: "Delete a Document Validation",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					responses: {
						"200": { description: "Document Validation deleted", content: { "application/json": { schema: signedEnvelopeRef } } },
						...standardErrors,
					},
				},
			},
			"/v2/document-validations/{id}/validate": {
				put: {
					tags: ["Document Validations"],
					operationId: "validateDocumentValidation",
					summary: "Validate extracted document identity/name fields against government registry",
					parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: {
										documentType: { type: "string" },
										documentNumber: { type: "string" },
										firstName: { type: "string" },
										lastName: { type: "string" },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Document name & registry validation result", content: { "application/json": { schema: signedEnvelopeRef } } },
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
										allowedMethods: { type: "array", items: { type: "string", enum: ["passkey", "totp", "face_liveness", "human_id", "kyc"] } },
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
			"/v3/auth/step-up/self": {
				post: {
					tags: ["SmartAccess"],
					operationId: "createSelfServiceStepUpChallenge",
					summary: "Create a self-service AAL2 Step-Up challenge for end-user account mutations",
					requestBody: {
						required: true,
						content: {
							"application/json": {
								schema: {
									type: "object",
									required: ["actionType"],
									properties: {
										actionType: {
											type: "string",
											enum: ["account.sessions.revoke_all", "account.passkey.register", "account.passkey.delete"],
										},
									},
								},
							},
						},
					},
					responses: {
						"201": { description: "Self-service challenge created", content: { "application/json": { schema: signedEnvelopeRef } } },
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
										allowSandbox: { type: "boolean", default: false },
									},
								},
							},
						},
					},
					responses: {
						"200": { description: "Step-up proof verified (includes sandbox: true | false)", content: { "application/json": { schema: signedEnvelopeRef } } },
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
					description: "Server-side Verifik Bearer token from Smart-Agent API Tokens (https://ai.verifik.co/settings/api-key).",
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
