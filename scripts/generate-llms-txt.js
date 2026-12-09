/**
 * Generates `static/llms.txt` from the canonical English sidebar and docs metadata.
 * Runs in `prebuild` so AI agents and crawlers always get an accurate documentation map.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const docsRoot = path.join(root, "docs");
const sidebar = require(path.join(root, "sidebars.js")).default.tutorialSidebar;
const coveragePath = path.join(root, "src", "data", "smartcheck-coverage.json");
const outPath = path.join(root, "static", "llms.txt");

const SITE = "https://docs.verifik.co";
const EXTS = [".mdx", ".md"];

function parseFrontmatter(content) {
	const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return {};
	const out = {};
	for (const line of match[1].split(/\r?\n/)) {
		const sep = line.indexOf(":");
		if (sep < 1) continue;
		const key = line.slice(0, sep).trim();
		let val = line.slice(sep + 1).trim();
		if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
			val = val.slice(1, -1);
		}
		out[key] = val;
	}
	return out;
}

function indexDocs(dir, rel = "", map = new Map()) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			indexDocs(full, rel ? `${rel}/${entry.name}` : entry.name, map);
			continue;
		}
		const ext = EXTS.find((candidate) => entry.name.endsWith(candidate));
		if (!ext) continue;
		const meta = parseFrontmatter(fs.readFileSync(full, "utf8"));
		const idPart = meta.id || entry.name.slice(0, -ext.length);
		const docId = rel ? `${rel}/${idPart}` : idPart;
		const slug = meta.slug || `/${docId}`;
		const urlSlug = slug.startsWith("/") ? slug : `/${slug}`;
		const normalizedUrl = urlSlug.endsWith("/") ? urlSlug : `${urlSlug}/`;
		map.set(docId, {
			title: meta.title || meta.sidebar_label || idPart,
			description: meta.description || "",
			url: `${SITE}${normalizedUrl}`,
		});
	}
	return map;
}

const docsById = indexDocs(docsRoot);
const coverage = fs.existsSync(coveragePath)
	? JSON.parse(fs.readFileSync(coveragePath, "utf8"))
	: { summary: { countries: 51, endpoints: 240 } };

function collectDocs(items, out = []) {
	for (const raw of items || []) {
		if (typeof raw === "string") {
			const doc = docsById.get(raw);
			if (doc) out.push({ id: raw, ...doc, label: doc.title });
			continue;
		}
		if (raw.type === "doc") {
			const doc = docsById.get(raw.id);
			if (doc) out.push({ id: raw.id, ...doc, label: raw.label || doc.title });
			continue;
		}
		if (raw.type === "category") {
			if (raw.link?.id) {
				const doc = docsById.get(raw.link.id);
				if (doc) out.push({ id: raw.link.id, ...doc, label: raw.label || doc.title });
			}
			collectDocs(raw.items, out);
		}
	}
	return out;
}

const lines = [
	"# Verifik — Identity, Business, Vehicle, Biometrics & Background Verification",
	"",
	`> Verifik unifies ${coverage.summary?.endpoints || 240}+ official government and compliance verification sources across ${coverage.summary?.countries || 51} countries/regions with hosted KYC (SmartEnroll), passwordless & OIDC authentication (SmartAccess), anti-spoofing (Document Liveness & iBeta Level 2 Biometrics), OCR (SmartScan), chained bulk orchestration (SmartBatch), scored HTML/PDF dossiers (SmartReports), and live account-scoped AI tooling (Verifik MCP).`,
	"",
	"## Start here: what are you trying to do?",
	"",
	`- Choose your REST integration path (Hosted Flows, Standalone APIs, SmartBatch & SmartReports, Management API): [API Reference Overview](${SITE}/api-reference/overview/)`,
	`- Connect Claude, Cursor, VS Code, or Codex to your account catalog: [AI & MCP Guide](${SITE}/ai/mcp/) (Streamable HTTP: \`https://mcp.verifik.co/mcp\`, stdio: \`npx -y @verifik/mcp\`)`,
	`- Search and test country verification sources: [SmartCheck Coverage](${SITE}/smartcheck/)`,
	`- Launch hosted KYC onboarding: [SmartEnroll](${SITE}/smartenroll/) and [SmartEnroll API Companion](${SITE}/smartenroll/api-companion/)`,
	`- Implement passwordless login, OIDC, passkeys, TOTP MFA, or step-up auth: [SmartAccess](${SITE}/smartaccess/) and [Access API](${SITE}/access/)`,
	`- Detect document screen replays, printouts, swapped portraits, or digital edits: [Document Liveness](${SITE}/resources/document-liveness/)`,
	`- Run iBeta Level 2 face liveness, 1:1 compare, 1:N search, or ZK HumanAuthn proofs: [Face Liveness](${SITE}/biometrics/liveness/)`,
	`- Run async queues or chained multi-source PDF reports: [SmartBatch](${SITE}/smart-batch/) and [SmartReports](${SITE}/smart-reports/)`,
	`- Look up any raw API path by URL: [Endpoint URL -> Doc Index](${SITE}/reference/endpoint-doc-index/)`,
	"",
	"## Base URLs, Authentication & Safe Discovery",
	"",
	"- Primary REST API: `https://api.verifik.co` (`/v2/...`, `/v3/...`)",
	"- Async Queue Gateway: `https://async.verifik.co` (append `type=queue` on catalog endpoints for HTTP `202` queued processing)",
	"- Smart-Agent & SmartReports Proxy: `https://ai.verifik.co` (accepts per-client `Authorization: Bearer <VERIFIK_TOKEN>`)",
	"- MCP Server: `https://mcp.verifik.co/mcp`",
	"- Authentication header: `Authorization: Bearer <VERIFIK_TOKEN>` (server-side only; never expose tokens in browser bundles)",
	"- Optional cost allocation header: `x-cost-center: <CODE_OR_ID>`",
	"- AI agent safety rule: call `verifik_list_catalog` and `verifik_get_feature` (both free) before calling paid country endpoints. Ask for explicit human confirmation before executing credit-consuming live registry lookups.",
	"",
	"## Core Documentation Map by Product",
	"",
];

for (const top of sidebar) {
	if (typeof top === "string" || top.type === "doc") {
		const id = typeof top === "string" ? top : top.id;
		const doc = docsById.get(id);
		if (doc) {
			lines.push(`- [${top.label || doc.title}](${doc.url})${doc.description ? `: ${doc.description}` : ""}`);
		}
		continue;
	}
	if (top.type === "category") {
		const docs = collectDocs([top]);
		if (!docs.length) continue;
		lines.push("", `### ${top.label}`, "");
		const seen = new Set();
		for (const item of docs) {
			if (seen.has(item.url)) continue;
			seen.add(item.url);
			const desc = item.description ? `: ${item.description}` : "";
			lines.push(`- [${item.label}](${item.url})${desc}`);
		}
	}
}

lines.push(
	"",
	"## Available Documentation Languages",
	"",
	`- English: ${SITE}/intro/`,
	`- Español: ${SITE}/verifik-es/intro/`,
	`- Français: ${SITE}/verifik-fr/intro/`,
	`- Português: ${SITE}/verifik-pt/intro/`,
	`- 한국어: ${SITE}/verifik-ko/intro/`,
	`- 日本語: ${SITE}/verifik-ja/intro/`,
	`- 中文: ${SITE}/verifik-zh/intro/`,
	""
);

fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log(`Wrote ${path.relative(root, outPath)} (${docsById.size} English docs indexed)`);
