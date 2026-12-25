#!/usr/bin/env node
/**
 * Universal ApiEndpointWorkbench Migrator (7-locale ready)
 *
 * Usage:
 *   node scripts/migrate-endpoints-to-workbench.mjs --dir docs --dry-run
 *   node scripts/migrate-endpoints-to-workbench.mjs --dir docs --only identity/argentina
 *   node scripts/migrate-endpoints-to-workbench.mjs --dir docs
 *   node scripts/migrate-endpoints-to-workbench.mjs --dir docs-es
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { compile } = require("@mdx-js/mdx");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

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

// ============================================================================
// CLI Args
// ============================================================================
const argv = process.argv.slice(2);
let targetDirArg = "docs";
let dryRun = false;
let onlyFilter = null;
let verbose = false;

for (let i = 0; i < argv.length; i++) {
	const a = argv[i];
	if (a === "--dir" && argv[i + 1]) {
		targetDirArg = argv[++i];
	} else if (a.startsWith("--dir=")) {
		targetDirArg = a.slice("--dir=".length);
	} else if (a === "--dry-run") {
		dryRun = true;
	} else if (a === "--only" && argv[i + 1]) {
		onlyFilter = argv[++i];
	} else if (a.startsWith("--only=")) {
		onlyFilter = a.slice("--only=".length);
	} else if (a === "--verbose") {
		verbose = true;
	}
}

const TARGET_DIR = path.isAbsolute(targetDirArg) ? targetDirArg : path.join(ROOT, targetDirArg);

function detectLocaleFromDir(dirStr) {
	const base = path.basename(dirStr).toLowerCase();
	if (base === "docs-es") return "es";
	if (base === "docs-fr") return "fr";
	if (base === "docs-pt") return "pt";
	if (base === "docs-ko") return "ko";
	if (base === "docs-ja") return "ja";
	if (base === "docs-zh") return "zh";
	return "en";
}

const LOCALE = detectLocaleFromDir(TARGET_DIR);

const PLAINTEXT_SUMMARY_LABEL = {
	en: "Plaintext Markdown Reference",
	es: "Referencia Markdown en texto plano",
	fr: "Référence Markdown en texte brut",
	pt: "Referência Markdown em texto simples",
	ko: "일반 텍스트 Markdown 레퍼런스",
	ja: "プレーンテキスト Markdown リファレンス",
	zh: "纯文本 Markdown 参考",
}[LOCALE];

// ============================================================================
// Skip / Exclude Rules
// ============================================================================
const EXCLUDED_PATH_PATTERNS = [
	/endpoint-doc-index/i,
	/(^|\/)(verifik-llc|blog|changelog|demos|sdks|ai|getting-started|smartcheck|smartenroll|smart-enroll-self-hosted|smartaccess|smart-batch|smart-scan|team-and-access)\//i,
	/(^|\/)legal\/(privacy-policy|terms-of-use|terms-and-conditions|service-level-agreement|billing-policy|access-management-policy|compliance-|team-members|verifik-for-enterprises-hub|smartcheck-terms|health\.md$|voting\.md$)/i,
	/(^|\/)intro\.mdx?$/i,
	/api-reference\/overview\.mdx?$/i,
	/(^|\/)overview\.mdx?$/i,
	/(^|\/)the-[^/]+-object\.mdx?$/i,
	/(^|\/)el-objeto-[^/]+\.mdx?$/i,
	/(^|\/)document-types\.mdx?$/i,
	/(^|\/)scoring-and-forensics\.mdx?$/i,
	/(^|\/)capture-pricing-and-reliability\.mdx?$/i,
	/(^|\/)face-image-requirements\.mdx?$/i,
	/(^|\/)humanauthn-vs-ur-codes\.mdx?$/i,
	/(^|\/)zero-knowledge-face-proofs-overview\.mdx?$/i,
	/(^|\/)access\/(access|passkeys-magic-links-mfa|step-up-authentication|bot-protection-and-attack-mode|usage-mau-and-sandbox)\.mdx?$/i,
	/(^|\/)smart-reports\/(smart-reports|headless-api-guide|mcp-and-ai-agents)\.mdx?$/i,
	/(^|\/)check-list\/check-list\.mdx?$/i,
	/(^|\/)services\/(identity-validation|background-check|business-validation|vehicle-validation)\.mdx?$/i,
];

// ============================================================================
// Multilingual Section Heading Classifiers
// ============================================================================
function normalizeHeadingText(raw) {
	return raw
		.replace(/\{#[^}]+\}/g, "")
		.replace(/[*_`~]/g, "")
		.replace(/\s*[(\（](?:endpoints?|headers?|param(?:eter)?s?|request|responses?)[)\）]\s*$/i, "")
		.replace(/[:：?？]+$/g, "")
		.trim()
		.toLowerCase();
}

const HEADING_PATTERNS = {
	apiRef: /^(api\s+reference|referencia\s+de(\s+la)?\s+api|r[ée]f[ée]rence(\s+de\s+l['’])?\s*api|refer[êe]ncia\s+da\s+api|api\s*레퍼런스|api\s*リファレンス|api\s*参考)$/,
	endpoint: /^(endpoints?|url\s+del?\s+endpoint|punto\s+(final|de\s+acceso)|point\s+d['’]acc[èe]s|point\s+de\s+terminaison|ponto\s+(final|de\s+acesso)|엔드포인트|エンドポイント|端点|接口地址|接口)$/,
	headers: /^(headers?|request\s+headers?|encabezados?|cabeceras?|en-t[êe]tes?|cabe[çc]alhos?|헤더|요청\s*헤더|ヘッダー|リクエストヘッダー|请求头|标头)$/,
	pathParams: /^(path\s+param(eter)?s?|par[áa]metros?\s+de\s+ruta|param[èe]tres?\s+de\s+chemin|par[âa]metros?\s+de\s+caminho|경로\s*매개변수|パスパラメーター?|路径参数)$/,
	queryParams: /^(query\s+param(eter)?s?|par[áa]metros?\s+de\s+consulta|param[èe]tres?\s+de\s+requ[êe]te|par[âa]metros?\s+de\s+consulta|쿼리\s*매개변수|クエリパラメーター?|查询参数)$/,
	bodyParams: /^(body(\s+param(eter)?s?)?|request\s+body|par[áa]metros?\s+(del|de)\s+cuerpo|cuerpo(\s+de\s+la\s+solicitud)?|param[èe]tres?\s+du\s+corps|corps(\s+de\s+la\s+requ[êe]te)?|par[âa]metros?\s+do\s+corpo|corpo(\s+da\s+requisi[çc][ãa]o)?|본문(\s*매개변수)?|요청\s*본문|ボディ(\s*パラメーター?)?|リクエストボディ|请求体(\s*参数)?)$/,
	params: /^(param(eter)?s?|path\s*(&|and)\s*query\s+param(eter)?s?|par[áa]metros?|param[èe]tres?|par[âa]metros?|매개변수|パラメーター?|パラメータ|参数)$/,
	request: /^(request(\s+examples?)?|solicitud|ejemplos?\s+de\s+solicitud|petici[óo]n|requ[êe]te|exemples?\s+de\s+requ[êe]te|requisi[çc][ãa]o|exemplos?\s+de\s+requisi[çc][ãa]o|요청(\s*예제)?|リクエスト(\s*例)?|请求(\s*示例)?)$/,
	response: /^(responses?(\s+examples?)?|respuestas?|ejemplos?\s+de\s+respuesta|r[ée]ponses?|exemples?\s+de\s+r[ée]ponse|respostas?|exemplos?\s+de\s+resposta|응답(\s*예제)?|レスポンス(\s*例)?|响应(\s*示例)?)$/,
	errorResponse: /^(error\s+responses?|respuestas?\s+de\s+error|r[ée]ponses?\s+d['’]erreur|respostas?\s+de\s+erro|오류\s*응답|エラーレスポンス|错误响应)$/,
};

function classifyHeading(text) {
	const norm = normalizeHeadingText(text);
	for (const [kind, re] of Object.entries(HEADING_PATTERNS)) {
		if (re.test(norm)) return kind;
	}
	return null;
}

// ============================================================================
// Frontmatter Helpers
// ============================================================================
function splitFrontmatter(raw) {
	if (!raw.startsWith("---")) return { fmRaw: "", fmObj: {}, body: raw };
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
	if (!match) return { fmRaw: "", fmObj: {}, body: raw };
	const fmRaw = match[1];
	const body = raw.slice(match[0].length);
	const fmObj = {};
	for (const line of fmRaw.split(/\r?\n/)) {
		const m = /^([A-Za-z0-9_]+)\s*:\s*(.*)$/.exec(line);
		if (m) {
			let v = m[2].trim();
			if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
				v = v.slice(1, -1);
			}
			fmObj[m[1]] = v;
		}
	}
	return { fmRaw, fmObj, body };
}

function addHideTocToFrontmatter(fmRaw) {
	if (!fmRaw) return "hide_table_of_contents: true";
	if (/^hide_table_of_contents\s*:/m.test(fmRaw)) {
		return fmRaw.replace(/^hide_table_of_contents\s*:.*$/m, "hide_table_of_contents: true");
	}
	const lines = fmRaw.split(/\r?\n/);
	const kwIdx = lines.findIndex((l) => /^keywords\s*:/.test(l));
	if (kwIdx !== -1) {
		lines.splice(kwIdx, 0, "hide_table_of_contents: true");
	} else {
		lines.push("hide_table_of_contents: true");
	}
	return lines.join("\n");
}

// ============================================================================
// Section Splitting (respecting fenced code blocks)
// ============================================================================
function splitIntoSections(markdown) {
	const lines = markdown.split(/\r?\n/);
	const sections = [];
	let current = { level: 0, title: "", kind: null, lines: [] };
	let inFence = false;
	let fenceChar = "";

	for (const line of lines) {
		const fenceMatch = /^(\s*)(`{3,}|~{3,})/.exec(line);
		if (fenceMatch) {
			const fc = fenceMatch[2][0];
			if (!inFence) {
				inFence = true;
				fenceChar = fc;
			} else if (fc === fenceChar) {
				inFence = false;
				fenceChar = "";
			}
			current.lines.push(line);
			continue;
		}

		if (!inFence) {
			const hMatch = /^(#{1,6})\s+(.+)$/.exec(line);
			if (hMatch) {
				sections.push(current);
				const level = hMatch[1].length;
				const title = hMatch[2].trim();
				current = {
					level,
					title,
					rawHeading: line,
					kind: level >= 2 && level <= 4 ? classifyHeading(title) : null,
					lines: [],
				};
				continue;
			}
		}
		current.lines.push(line);
	}
	sections.push(current);
	return sections;
}

// ============================================================================
// JSON Loose Parser (handles trailing commas / JS-style comments / single quotes)
// ============================================================================
function tryParseJson(raw) {
	if (!raw || typeof raw !== "string") return null;
	let cleaned = raw.trim();
	if (!cleaned) return null;
	try {
		return JSON.parse(cleaned);
	} catch {}

	// Strip single-line // comments (outside strings) & trailing commas
	try {
		let noComments = cleaned
			.replace(/^\s*\/\/.*$/gm, "")
			.replace(/\/\*[\s\S]*?\*\//g, "")
			.replace(/,\s*([}\]])/g, "$1");
		return JSON.parse(noComments);
	} catch {}

	// Try evaluating safe JSON-like JS object literal (e.g. unquoted keys or single quotes)
	if (/^[\[{]/.test(cleaned) && !/\b(require|import|process|window|document|fetch|function|=>)\b/.test(cleaned)) {
		try {
			const val = Function(`"use strict"; return (${cleaned});`)();
			if (val && typeof val === "object") {
				return JSON.parse(JSON.stringify(val));
			}
		} catch {}
	}
	return null;
}

// ============================================================================
// Extract Endpoint Method & URL
// ============================================================================
const VERIFIK_URL_RE = /\b(GET|POST|PUT|PATCH|DELETE)?\s*(https?:\/\/(?:api|async)\.verifik\.co\/[^\s`"'<>)\]]+|https?:\/\/verifik\.app\/v\d+\/[^\s`"'<>)\]]+)/i;
const VERIFIK_REL_URL_RE = /\b(GET|POST|PUT|PATCH|DELETE)\s+(\/?v[23]\/[^\s`"'<>)\]]+)/i;

function extractEndpointFromSection(sectionText) {
	// Prefer fenced code block first
	const fenceRe = /```[^\n]*\r?\n([\s\S]*?)```/g;
	let fm;
	while ((fm = fenceRe.exec(sectionText)) !== null) {
		const m = VERIFIK_URL_RE.exec(fm[1]);
		if (m) {
			return { method: m[1] ? m[1].toUpperCase() : null, rawUrl: m[2].replace(/[.,;]+$/, "") };
		}
		const rm = VERIFIK_REL_URL_RE.exec(fm[1]);
		if (rm) {
			const relPath = rm[2].replace(/[.,;]+$/, "").replace(/^\/+/, "");
			return { method: rm[1].toUpperCase(), rawUrl: `https://api.verifik.co/${relPath}` };
		}
	}
	// Fallback: bold/inline code in endpoint section
	const inlineRe = /\*\*(GET|POST|PUT|PATCH|DELETE)\*\*\s*`?(https?:\/\/(?:api|async)\.verifik\.co\/[^\s`"'<>)\]]+|https?:\/\/verifik\.app\/v\d+\/[^\s`"'<>)\]]+)`?/i;
	const im = inlineRe.exec(sectionText);
	if (im) {
		return { method: im[1].toUpperCase(), rawUrl: im[2].replace(/[.,;]+$/, "") };
	}
	const m = VERIFIK_URL_RE.exec(sectionText);
	if (m) {
		return { method: m[1] ? m[1].toUpperCase() : null, rawUrl: m[2].replace(/[.,;]+$/, "") };
	}
	const rm = VERIFIK_REL_URL_RE.exec(sectionText);
	if (rm) {
		const relPath = rm[2].replace(/[.,;]+$/, "").replace(/^\/+/, "");
		return { method: rm[1].toUpperCase(), rawUrl: `https://api.verifik.co/${relPath}` };
	}
	return null;
}

function inferMethod(explicitMethod, requestText, fmRaw, filePath) {
	if (explicitMethod) return explicitMethod.toUpperCase();
	if (requestText) {
		const patterns = [
			/method\s*:\s*["'`](GET|POST|PUT|PATCH|DELETE)["'`]/i,
			/axios\.(get|post|put|patch|delete)\s*\(/i,
			/requests\.(get|post|put|patch|delete)\s*\(/i,
			/requests\.request\s*\(\s*["'`](GET|POST|PUT|PATCH|DELETE)["'`]/i,
			/curl\s+(?:-s\s+)?-X\s+(GET|POST|PUT|PATCH|DELETE)\b/i,
			/CURLOPT_CUSTOMREQUEST\s*=>\s*["'`](GET|POST|PUT|PATCH|DELETE)["'`]/i,
			/CURLOPT_POST\s*=>\s*true/i,
			/http\.NewRequest\s*\(\s*["'`](GET|POST|PUT|PATCH|DELETE)["'`]/i,
			/conn\.request\s*\(\s*["'`](GET|POST|PUT|PATCH|DELETE)["'`]/i,
			/->request\s*\(\s*["'`](GET|POST|PUT|PATCH|DELETE)["'`]/i,
		];
		for (const p of patterns) {
			const m = p.exec(requestText);
			if (m) {
				if (p.source.includes("CURLOPT_POST")) return "POST";
				return m[1].toUpperCase();
			}
		}
	}
	const base = path.basename(filePath).toLowerCase();
	if (/^(create|crear|creer|criar|add|send|enviar|run|ejecutar|validate|validar|encrypt|decrypt|preview|verify)/.test(base)) {
		return "POST";
	}
	if (/^(update|actualizar|mettre-a-jour|atualizar|edit|sync|sincronizar)/.test(base)) return "PUT";
	if (/^(delete|eliminar|supprimer|excluir|remove)/.test(base)) return "DELETE";
	if (/^(retrieve|list|get|obtener|listar|recuperar|consultar|lookup)/.test(base)) return "GET";
	if (fmRaw) {
		const km = /\b(POST|PUT|PATCH|DELETE)\s+\/?v\d\//i.exec(fmRaw);
		if (km) return km[1].toUpperCase();
	}
	return "GET";
}

function normalizeEndpointUrl(rawUrl) {
	let urlStr = rawUrl.trim();
	let aliasNote = null;
	if (/^https?:\/\/verifik\.app\//i.test(urlStr)) {
		aliasNote = `Also reachable at \`${urlStr}\`.`;
		urlStr = urlStr.replace(/^https?:\/\/verifik\.app/i, "https://api.verifik.co");
	}
	// Strip any query string from endpoint definition
	const qIdx = urlStr.indexOf("?");
	let inlineQuery = {};
	if (qIdx !== -1) {
		const qs = urlStr.slice(qIdx + 1);
		urlStr = urlStr.slice(0, qIdx);
		try {
			const sp = new URLSearchParams(qs);
			for (const [k, v] of sp.entries()) {
				if (k && !k.includes("{")) inlineQuery[k] = v;
			}
		} catch {}
	}
	const u = new URL(urlStr);
	const baseUrl = `${u.protocol}//${u.host}`;
	// Normalize :param -> {param} (but ignore trailing slash)
	let normalizedPath = u.pathname.replace(/\/+$/, "");
	normalizedPath = normalizedPath.replace(/\/:([A-Za-z0-9_]+)/g, "/{$1}");
	// Decode %7Bid%7D -> {id}
	normalizedPath = normalizedPath.replace(/%7B([^%]+)%7D/gi, "{$1}");
	return { baseUrl, path: normalizedPath, aliasNote, inlineQuery };
}

// ============================================================================
// Markdown Table & Heading-Block Parameter Parsers
// ============================================================================
function parseMarkdownTables(text) {
	const lines = text.split(/\r?\n/);
	const tables = [];
	let i = 0;
	let inFence = false;
	while (i < lines.length) {
		if (/^\s*```/.test(lines[i])) {
			inFence = !inFence;
			i++;
			continue;
		}
		if (inFence) {
			i++;
			continue;
		}
		if (
			lines[i].includes("|") &&
			i + 1 < lines.length &&
			/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(lines[i + 1])
		) {
			const splitRow = (row) => {
				let r = row.trim();
				if (r.startsWith("|")) r = r.slice(1);
				if (r.endsWith("|")) r = r.slice(0, -1);
				// Split on unescaped |
				const cells = [];
				let buf = "";
				for (let k = 0; k < r.length; k++) {
					if (r[k] === "\\" && r[k + 1] === "|") {
						buf += "|";
						k++;
					} else if (r[k] === "|") {
						cells.push(buf.trim());
						buf = "";
					} else {
						buf += r[k];
					}
				}
				cells.push(buf.trim());
				return cells;
			};
			const headers = splitRow(lines[i]);
			i += 2;
			const rows = [];
			while (i < lines.length && lines[i].trim() !== "" && lines[i].includes("|")) {
				rows.push(splitRow(lines[i]));
				i++;
			}
			tables.push({ headers, rows });
		} else {
			i++;
		}
	}
	return tables;
}

function parseRequiredFlag(raw) {
	if (!raw) return false;
	const s = raw.replace(/[*_`?？]/g, "").trim().toLowerCase();
	if (/^(conditional|condicional|conditionnel|조건부|条件付き|条件)/.test(s)) return "conditional";
	if (/^(yes|true|y|s[íi]|oui|sim|required|obligatorio|obrigat[óo]rio|requis|예|필수|はい|必須|是|必填)/.test(s)) {
		return true;
	}
	return false;
}

function cleanParamName(raw) {
	return raw
		.replace(/[*_`]/g, "")
		.replace(/=$/, "")
		.trim();
}

function extractEnumsFromDescription(desc, name) {
	if (!desc || name === "image" || name === "backImage" || name === "faceBase64") return null;
	// Match explicit list patterns like:
	// "Allowed parameter: `DNIAR`", "Allowed values: `CC`, `PPT`", "must be one of: [CC, PPT]", "Options: A, B, C", "`CC` or `PPT`"
	const bracketMatch = /\[([A-Z0-9_,\s-]{2,80})\]/.exec(desc);
	if (bracketMatch && /(one of|allowed|permitid|autoris|permitido|options?|opciones)/i.test(desc)) {
		const vals = bracketMatch[1]
			.split(",")
			.map((s) => s.trim().replace(/['"`]/g, ""))
			.filter((s) => s && s.length <= 24 && !/\s/.test(s));
		if (vals.length >= 1 && vals.length <= 14) return vals;
	}

	const allowedLine = /(?:allowed(?:\s+values?|\s+parameters?)?|valores?\s+permitidos?|valeurs?\s+autoris[ée]es?|options?|opciones?|op[çc][õo]es?|one\s+of|uno\s+de|허용|オプション|允许)[:：]\s*([^\n.]+)/i.exec(
		desc
	);
	if (allowedLine) {
		const codeMatches = [...allowedLine[1].matchAll(/`([^`]{1,24})`/g)].map((m) => m[1].trim());
		if (codeMatches.length >= 1 && codeMatches.length <= 14) {
			return [...new Set(codeMatches)];
		}
		// Plain uppercase comma-separated tokens (e.g. "Options: ASSESSING, ACTIVE, FAILED")
		const plain = allowedLine[1]
			.split(/[,/|]|\s+or\s+|\s+o\s+|\s+ou\s+/i)
			.map((s) => s.trim().replace(/[*_`"'().]/g, ""))
			.filter((s) => s && /^[A-Za-z0-9_+-]{1,28}$/.test(s));
		if (plain.length >= 2 && plain.length <= 14) {
			return [...new Set(plain)];
		}
	}
	return null;
}

function extractDefaultFromDesc(desc) {
	if (!desc) return undefined;
	const m = /(?:default|predeterminado|por\s+defecto|par\s+d[ée]faut|padr[ãa]o|기본값|デフォルト|默认)(?:\s*[:：=]|\s+is)?\s*`?(["']?[A-Za-z0-9_.-]+["']?)`?/i.exec(
		desc
	);
	if (!m) return undefined;
	let raw = m[1].replace(/^["']|["']$/g, "");
	if (raw === "true") return true;
	if (raw === "false") return false;
	if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
	return raw;
}

function parseParamsFromSection(sectionText) {
	const tables = parseMarkdownTables(sectionText);
	const params = [];

	if (tables.length > 0) {
		for (const tbl of tables) {
			const colIdx = {
				name: -1,
				type: -1,
				required: -1,
				default: -1,
				description: -1,
				example: -1,
				location: -1,
				value: -1,
			};
			tbl.headers.forEach((h, idx) => {
				const hn = h.toLowerCase().replace(/[*_`?？]/g, "").trim();
				if (colIdx.name === -1 && /^(name|param(eter)?|field|clave|nombre|par[áa]metro|nom|campo|이름|매개변수|名前|パラメーター?|名称|参数)/.test(hn)) {
					colIdx.name = idx;
				} else if (colIdx.location === -1 && /^(location|in|ubicaci[óo]n|emplacement|local|위치|場所|位置)/.test(hn)) {
					colIdx.location = idx;
				} else if (colIdx.type === -1 && /^(type|tipo|데이터\s*유형|유형|タイプ|型|类型)/.test(hn)) {
					colIdx.type = idx;
				} else if (colIdx.required === -1 && /^(req(uired)?|obligatorio|requis|obrigat[óo]rio|필수|必須|必填)/.test(hn)) {
					colIdx.required = idx;
				} else if (colIdx.default === -1 && /^(default|predeterminado|d[ée]faut|padr[ãa]o|기본값|デフォルト|默认)/.test(hn)) {
					colIdx.default = idx;
				} else if (colIdx.example === -1 && /^(example|ejemplo|exemple|exemplo|예시|例|示例)/.test(hn)) {
					colIdx.example = idx;
				} else if (colIdx.value === -1 && /^(value|valor|valeur|값|値|值)/.test(hn)) {
					colIdx.value = idx;
				} else if (colIdx.description === -1 && /^(desc|descripci[óo]n|descri[çc][ãa]o|설명|説明|描述|说明)/.test(hn)) {
					colIdx.description = idx;
				}
			});
			if (colIdx.name === -1) colIdx.name = 0;

			for (const row of tbl.rows) {
				const rawName = row[colIdx.name] || "";
				const name = cleanParamName(rawName);
				if (!name || name === "—" || name === "-" || name === "N/A" || name === "None") continue;
				const typeRaw = colIdx.type !== -1 ? (row[colIdx.type] || "").replace(/[*_`]/g, "").trim() : "string";
				const reqRaw = colIdx.required !== -1 ? row[colIdx.required] || "" : "";
				let desc = colIdx.description !== -1 ? (row[colIdx.description] || "").trim() : "";
				const valCol = colIdx.value !== -1 ? (row[colIdx.value] || "").trim() : "";
				if (valCol && !desc) desc = `Allowed values: ${valCol}`;
				else if (valCol && desc && !desc.includes(valCol.replace(/`/g, ""))) desc = `${desc} Values: ${valCol}`;

				const exampleRaw = colIdx.example !== -1 ? (row[colIdx.example] || "").replace(/^`|`$/g, "").trim() : "";
				const defaultRaw = colIdx.default !== -1 ? (row[colIdx.default] || "").replace(/^`|`$/g, "").trim() : "";
				const locRaw = colIdx.location !== -1 ? (row[colIdx.location] || "").toLowerCase().trim() : "";

				const item = {
					name,
					type: typeRaw || "string",
					required: parseRequiredFlag(reqRaw),
					description: desc,
				};
				if (locRaw) item._location = locRaw;
				if (defaultRaw && defaultRaw !== "—" && defaultRaw !== "-") {
					item.default =
						defaultRaw === "true"
							? true
							: defaultRaw === "false"
								? false
								: /^-?\d+(\.\d+)?$/.test(defaultRaw)
									? Number(defaultRaw)
									: defaultRaw.replace(/^["']|["']$/g, "");
				} else {
					const inferredDef = extractDefaultFromDesc(desc);
					if (inferredDef !== undefined) item.default = inferredDef;
				}
				const enums = extractEnumsFromDescription(valCol ? `Allowed values: ${valCol}` : desc, name);
				if (enums && enums.length > 0) item.enum = enums;
				if (exampleRaw && exampleRaw !== "—" && exampleRaw !== "-") {
					item.example = exampleRaw;
				}
				params.push(item);
			}
		}
		return params;
	}

	// Fallback: parse `#### \`param\`` heading-style parameter blocks (legacy resources docs)
	const blockRe = /^####\s+`?([A-Za-z0-9_.\[\]-]+)`?\s*$([\s\S]*?)(?=^#{2,4}\s|\Z)/gm;
	let bm;
	while ((bm = blockRe.exec(sectionText + "\n")) !== null) {
		const name = cleanParamName(bm[1]);
		if (!name || /^(content-type|authorization|accept)$/i.test(name)) continue;
		const body = bm[2].trim();
		const typeM = /\*{0,2}(?:Type|Tipo|유형|タイプ|类型)\*{0,2}\s*:?\s*\*{0,2}\s*([^\n]+)/i.exec(body);
		const reqM = /\*{0,2}(?:Required|Obligatorio|Requis|Obrigat[óo]rio|필수|必須|必填)\*{0,2}\s*:?\s*\*{0,2}\s*([^\n]+)/i.exec(body);
		const exM = /\*{0,2}(?:Example|Ejemplo|Exemple|Exemplo|예시|例|示例)\*{0,2}\s*:?\s*`?([^\n`]+)`?/i.exec(body);
		const descLines = body
			.split(/\r?\n/)
			.filter(
				(l) =>
					l.trim() &&
					!/^\*{0,2}(?:Type|Tipo|Required|Obligatorio|Requis|Obrigat[óo]rio|Example|Ejemplo|유형|필수|タイプ|必須|类型|必填)\*{0,2}\s*:/i.test(
						l.trim()
					)
			);
		const desc = descLines.join(" ").trim();
		const item = {
			name,
			type: typeM ? typeM[1].replace(/[*_`]/g, "").trim() : "string",
			required: parseRequiredFlag(reqM ? reqM[1] : ""),
			description: desc,
		};
		if (exM) {
			const exVal = exM[1].trim().replace(new RegExp(`^${name}=`), "");
			if (exVal) item.example = exVal;
		}
		const enums = extractEnumsFromDescription(desc, name);
		if (enums && enums.length > 0) item.enum = enums;
		params.push(item);
	}
	return params;
}

function parseHeadersFromSection(sectionText, method) {
	const tables = parseMarkdownTables(sectionText);
	const headers = [];
	const seen = new Set();

	const addHeader = (name, value, required = true, description = "") => {
		const cleanName = name.replace(/[*_`]/g, "").trim();
		if (!cleanName || seen.has(cleanName.toLowerCase())) return;
		seen.add(cleanName.toLowerCase());
		let cleanVal = value.replace(/[*_`]/g, "").trim();
		if (cleanName.toLowerCase() === "authorization") {
			if (!cleanVal || /^jwt\s/i.test(cleanVal)) cleanVal = "Bearer <token>";
			cleanVal = cleanVal.replace(/\{YOUR_ACCESS_TOKEN\}|<your_token>|<tu_token>/gi, "<token>");
		}
		headers.push({
			name: cleanName,
			value: cleanVal || (cleanName.toLowerCase() === "authorization" ? "Bearer <token>" : "application/json"),
			required,
			description: description.trim(),
		});
	};

	if (tables.length > 0) {
		for (const tbl of tables) {
			const descIdx = tbl.headers.findIndex((h) => /desc|descrip|설명|説明|描述/i.test(h));
			const reqIdx = tbl.headers.findIndex((h) => /req|oblig|requis|필수|必須|必填/i.test(h));
			for (const row of tbl.rows) {
				if (row.length >= 2) {
					addHeader(
						row[0],
						row[1],
						reqIdx !== -1 ? parseRequiredFlag(row[reqIdx]) !== false : true,
						descIdx !== -1 ? row[descIdx] || "" : ""
					);
				}
			}
		}
	}

	if (headers.length === 0) {
		if (method === "GET" || method === "DELETE") {
			addHeader("Accept", "application/json", true, "Response format.");
		} else {
			addHeader("Content-Type", "application/json", true, "Request payload format.");
		}
		addHeader("Authorization", "Bearer <token>", true, "Your Verifik JWT Bearer token.");
	} else if (!seen.has("authorization")) {
		addHeader("Authorization", "Bearer <token>", true, "Your Verifik JWT Bearer token.");
	}
	return headers;
}

// ============================================================================
// Sample Request Data Extractor (from existing Request code snippets)
// ============================================================================
function extractSamplesFromRequest(requestText, method, pathStr, pathParams, queryParams, bodyParams) {
	const sampleParams = {};
	const sampleQuery = {};
	let sampleBody = null;

	// 1. Extract query params from axios `params: { ... }` or Python `params = { ... }` or URL `?a=b`
	if (requestText) {
		const paramsBlock = /\bparams\s*[:=]\s*(\{[\s\S]*?\})/.exec(requestText);
		if (paramsBlock) {
			const obj = tryParseJson(paramsBlock[1]);
			if (obj && typeof obj === "object" && !Array.isArray(obj)) {
				Object.assign(sampleQuery, obj);
			}
		}

		// Also check URL query string inside snippet
		if (Object.keys(sampleQuery).length === 0) {
			const urlQ = /https?:\/\/[^\s"'`]+\?([^\s"'`\\]+)/.exec(requestText);
			if (urlQ) {
				try {
					const sp = new URLSearchParams(urlQ[1]);
					for (const [k, v] of sp.entries()) {
						if (!k) continue;
						const cleanKey = k.replace(/\[\]$/, "");
						if (k.endsWith("[]")) {
							if (!Array.isArray(sampleQuery[cleanKey])) sampleQuery[cleanKey] = [];
							sampleQuery[cleanKey].push(v);
						} else {
							sampleQuery[k] = v;
						}
					}
				} catch {}
			}
		}

		// 2. Extract JSON body for POST/PUT/PATCH
		if (method !== "GET" && method !== "DELETE") {
			const bodyPatterns = [
				/JSON\.stringify\s*\(\s*(\{[\s\S]*?\})\s*\)/,
				/\bdata\s*:\s*(\{[\s\S]*?\})\s*(?:,|\n\s*\})/,
				/\bpayload\s*=\s*(\{[\s\S]*?\})\s*(?:\n|$)/,
				/-d\s+'(\{[\s\S]*?\})'/,
				/axios\.(?:post|put|patch)\s*\(\s*["'`][^"'`]+["'`]\s*,\s*(\{[\s\S]*?\})\s*,/,
			];
			for (const bp of bodyPatterns) {
				const m = bp.exec(requestText);
				if (m) {
					const parsed = tryParseJson(m[1]);
					if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
						sampleBody = parsed;
						break;
					}
				}
			}
		}

		// 3. Extract concrete path param values from URL in request snippet
		if (pathParams.length > 0) {
			const pathRegexStr = pathStr.replace(/\{([A-Za-z0-9_]+)\}/g, "([^/?\"'`\\s]+)");
			const pr = new RegExp(pathRegexStr);
			const m = pr.exec(requestText);
			if (m) {
				pathParams.forEach((p, idx) => {
					const val = m[idx + 1];
					if (val && !val.includes("${") && !val.includes("{")) {
						sampleParams[p.name] = val;
					}
				});
			}
		}
	}

	// Fill any missing required/example values from schema definitions
	for (const p of pathParams) {
		if (!sampleParams[p.name]) {
			sampleParams[p.name] = p.example || `${p.name}_123456`;
		}
	}
	if (method === "GET" || method === "DELETE") {
		for (const p of queryParams) {
			if (sampleQuery[p.name] === undefined && (p.required === true || p.example !== undefined)) {
				if (p.example !== undefined) sampleQuery[p.name] = p.example;
				else if (p.enum && p.enum.length > 0) sampleQuery[p.name] = p.enum[0];
				else if (p.default !== undefined) sampleQuery[p.name] = p.default;
			}
		}
	} else {
		if (!sampleBody && bodyParams.length > 0) {
			sampleBody = {};
			for (const p of bodyParams) {
				if (p.required === true || p.example !== undefined) {
					if (p.example !== undefined) sampleBody[p.name] = p.example;
					else if (p.enum && p.enum.length > 0) sampleBody[p.name] = p.enum[0];
					else if (p.default !== undefined) sampleBody[p.name] = p.default;
					else if (/bool/i.test(p.type)) sampleBody[p.name] = true;
					else if (/num|int/i.test(p.type)) sampleBody[p.name] = 1;
					else if (/arr|\[\]/i.test(p.type)) sampleBody[p.name] = [];
					else if (/obj/i.test(p.type)) sampleBody[p.name] = {};
					else sampleBody[p.name] = `<${p.name}>`;
				}
			}
		}
	}

	// Also hydrate `example` on param definitions from extracted samples if missing
	for (const p of queryParams) {
		if (p.example === undefined && sampleQuery[p.name] !== undefined && typeof sampleQuery[p.name] !== "object") {
			const s = String(sampleQuery[p.name]);
			if (s.length <= 64) p.example = s;
		}
	}
	if (sampleBody) {
		for (const p of bodyParams) {
			if (p.example === undefined && sampleBody[p.name] !== undefined && typeof sampleBody[p.name] !== "object") {
				const s = String(sampleBody[p.name]);
				if (s.length <= 64) p.example = s;
			}
		}
	}

	return { sampleParams, sampleQuery, sampleBody };
}

// ============================================================================
// Response Tabs Extractor
// ============================================================================
function extractResponsesFromText(responseText, errorResponseText = "") {
	const combined = [responseText, errorResponseText].filter(Boolean).join("\n\n");
	if (!combined.trim()) return [];

	const responses = [];
	const usedIds = new Set();

	const pushResp = (status, label, bodyObj, description = "") => {
		const numStatus = Number(status) || 200;
		const cleanLabel = (label || String(numStatus)).trim();
		let id = `${numStatus}-${responses.length}`;
		while (usedIds.has(id)) id += "x";
		usedIds.add(id);
		const entry = { status: numStatus, id, label: cleanLabel, body: bodyObj };
		if (description && description.trim().length > 0 && description.trim().length <= 180) {
			entry.description = description.trim();
		}
		responses.push(entry);
	};

	// Strategy 1: Parse <TabItem value="..." label="..."> blocks
	const tabItemRe = /<TabItem\b([^>]*)>([\s\S]*?)<\/TabItem>/gi;
	let tm;
	while ((tm = tabItemRe.exec(combined)) !== null) {
		const attrs = tm[1];
		const inner = tm[2];
		const labelM = /label\s*=\s*["']([^"']+)["']/.exec(attrs);
		const valM = /value\s*=\s*["']([^"']+)["']/.exec(attrs);
		const label = labelM ? labelM[1] : valM ? valM[1] : "200";
		const statusM = /\b([1-5]\d{2})\b/.exec(label) || /\b([1-5]\d{2})\b/.exec(valM ? valM[1] : "");
		const status = statusM ? Number(statusM[1]) : /error/i.test(label) ? 400 : 200;

		const jsonFenceRe = /```(?:json|jsonc|javascript|js)?\s*\r?\n([\s\S]*?)```/gi;
		let jm;
		let foundInTab = 0;
		const proseBefore = replaceUntilStable(inner.split("```")[0], /<[^>]+>/g, "").trim();
		while ((jm = jsonFenceRe.exec(inner)) !== null) {
			const parsed = tryParseJson(jm[1]);
			if (parsed !== null) {
				const tabLabel = foundInTab === 0 ? label : `${label} (${foundInTab + 1})`;
				pushResp(status, tabLabel, parsed, foundInTab === 0 ? proseBefore : "");
				foundInTab++;
			}
		}
	}

	if (responses.length > 0) return responses;

	// Strategy 2: Parse standalone ```json blocks (with optional preceding #### 200 / #### 404 heading)
	const subBlocks = combined.split(/(?=^#{3,5}\s+)/m);
	for (const sb of subBlocks) {
		const hm = /^#{3,5}\s+(.+)$/m.exec(sb);
		const hText = hm ? hm[1].trim() : "";
		const statusM = /\b([1-5]\d{2})\b/.exec(hText);
		const jsonFenceRe = /```(?:json|jsonc)?\s*\r?\n([\s\S]*?)```/gi;
		let jm;
		while ((jm = jsonFenceRe.exec(sb)) !== null) {
			const parsed = tryParseJson(jm[1]);
			if (parsed !== null) {
				const inferredStatus = statusM
					? Number(statusM[1])
					: parsed.code === "NotFound" || parsed.status === 404
						? 404
						: parsed.code === "MissingParameter" || parsed.status === 409
							? 409
							: parsed.code === "UNAUTHORIZED" || parsed.status === 401
								? 401
								: parsed.error || parsed.success === false
									? 400
									: 200;
				pushResp(inferredStatus, hText || String(inferredStatus), parsed);
			}
		}
	}

	return responses;
}

// ============================================================================
// Bare <script> + Exports Extractor (React 19 #418 hydration-safe)
// ============================================================================
function extractTopLevelJsxAndScripts(body) {
	const imports = [];
	const exports = [];
	const headScripts = [];

	let cleaned = body;

	// Extract `import ... from ...;` lines anywhere at top level (outside fenced blocks)
	const lines = cleaned.split(/\r?\n/);
	const keptLines = [];
	let inFence = false;
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (/^\s*```/.test(line)) {
			inFence = !inFence;
			keptLines.push(line);
			continue;
		}
		if (!inFence && /^import\s+.+\s+from\s+['"][^'"]+['"];?\s*$/.test(line.trim())) {
			imports.push(line.trim());
			continue;
		}
		keptLines.push(line);
	}
	cleaned = keptLines.join("\n");

	// Extract `export const foo = { ... };` blocks (brace-balanced)
	const exportStartRe = /^export\s+const\s+([A-Za-z0-9_$]+)\s*=\s*\{/gm;
	let em;
	const rangesToRemove = [];
	while ((em = exportStartRe.exec(cleaned)) !== null) {
		const startIdx = em.index;
		let depth = 0;
		let inStr = null;
		let escaped = false;
		let endIdx = -1;
		for (let i = startIdx + em[0].length - 1; i < cleaned.length; i++) {
			const ch = cleaned[i];
			if (escaped) {
				escaped = false;
				continue;
			}
			if (ch === "\\" && inStr) {
				escaped = true;
				continue;
			}
			if (inStr) {
				if (ch === inStr) inStr = null;
				continue;
			}
			if (ch === '"' || ch === "'" || ch === "`") {
				inStr = ch;
				continue;
			}
			if (ch === "{") depth++;
			else if (ch === "}") {
				depth--;
				if (depth === 0) {
					endIdx = i + 1;
					if (cleaned[endIdx] === ";") endIdx++;
					break;
				}
			}
		}
		if (endIdx !== -1) {
			exports.push(cleaned.slice(startIdx, endIdx).trim());
			rangesToRemove.push([startIdx, endIdx]);
		}
	}
	for (let r = rangesToRemove.length - 1; r >= 0; r--) {
		const [s, e] = rangesToRemove[r];
		cleaned = cleaned.slice(0, s) + cleaned.slice(e);
	}

	// Extract bare `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(VAR) }} />`
	cleaned = replaceUntilStable(
		cleaned,
		/<script\s+type=["']application\/ld\+json["']\s+dangerouslySetInnerHTML=\{\{\s*__html:\s*JSON\.stringify\(([^)]+)\)\s*\}\}\s*\/>/g,
		(_, expr) => {
			headScripts.push(`<script type="application/ld+json">{JSON.stringify(${expr.trim()})}</script>`);
			return "";
		}
	);

	// Also extract existing `<Head>...</Head>` blocks so they stay cleanly at top
	cleaned = cleaned.replace(/<Head>([\s\S]*?)<\/Head>/g, (_, inner) => {
		const trimmed = inner.trim();
		if (trimmed) headScripts.push(trimmed);
		return "";
	});

	return { imports, exports, headScripts, cleanedBody: cleaned.trim() };
}

// ============================================================================
// Core Single-File Migration Function
// ============================================================================
function migrateDocument(filePath, raw) {
	if (raw.includes("<ApiEndpointWorkbench")) {
		return { status: "skipped", reason: "alreadyMigrated" };
	}

	const rel = path.relative(TARGET_DIR, filePath).replace(/\\/g, "/");
	for (const re of EXCLUDED_PATH_PATTERNS) {
		if (re.test(rel)) return { status: "skipped", reason: "excludedPath" };
	}

	const { fmRaw, fmObj, body } = splitFrontmatter(raw);
	const { imports, exports, headScripts, cleanedBody } = extractTopLevelJsxAndScripts(body);

	const sections = splitIntoSections(cleanedBody);

	// Find Endpoint sections
	const endpointSectionIndices = [];
	sections.forEach((sec, idx) => {
		if (sec.kind === "endpoint") endpointSectionIndices.push(idx);
	});

	if (endpointSectionIndices.length === 0) {
		return { status: "skipped", reason: "noEndpointSection" };
	}
	if (endpointSectionIndices.length > 1) {
		return { status: "skipped", reason: "multiEndpointGuide" };
	}

	const epIdx = endpointSectionIndices[0];
	const epSection = sections[epIdx];
	const epSectionText = epSection.lines.join("\n");
	const epInfo = extractEndpointFromSection(epSectionText);
	if (!epInfo) {
		return { status: "skipped", reason: "noVerifikUrl" };
	}

	// Identify which sections belong to the API reference mechanics we are replacing
	const replacedIndices = new Set([epIdx]);
	let headersText = "";
	let pathParamsText = "";
	let queryParamsText = "";
	let bodyParamsText = "";
	let genericParamsText = "";
	let requestText = "";
	let responseText = "";
	let errorResponseText = "";

	const extraPreservedCallouts = [];

	// Collect consecutive API sections (headers, params, request, response)
	for (let i = 0; i < sections.length; i++) {
		const s = sections[i];
		if (i === epIdx) continue;
		const content = s.lines.join("\n");
		// Capture any child #### parameter headings under a params section (legacy GitBook format)
		if (s.kind === "headers") {
			headersText += "\n" + content;
			replacedIndices.add(i);
			// Also consume level-4 subheadings directly under headers (e.g. #### Content-Type / #### Authorization)
			let j = i + 1;
			while (j < sections.length && sections[j].level > s.level && !sections[j].kind) {
				headersText += "\n" + sections[j].rawHeading + "\n" + sections[j].lines.join("\n");
				replacedIndices.add(j);
				j++;
			}
		} else if (s.kind === "pathParams" || s.kind === "queryParams" || s.kind === "bodyParams" || s.kind === "params") {
			let fullParamText = content;
			replacedIndices.add(i);
			// Preserve any :::admonitions inside param sections
			const admMatches = content.match(/:::(?:info|tip|warning|danger|note)[^\n]*\n[\s\S]*?:::/g);
			if (admMatches) extraPreservedCallouts.push(...admMatches);
			// Consume parameter subheadings directly under this params section (e.g. #### `url`, including same-level #### `url` under #### body parameters)
			let j = i + 1;
			while (
				j < sections.length &&
				!sections[j].kind &&
				(sections[j].level > s.level || (s.level >= 4 && sections[j].level === s.level)) &&
				/^`?[A-Za-z0-9_.\[\]-]+`?$/.test(sections[j].title.trim())
			) {
				fullParamText += "\n" + sections[j].rawHeading + "\n" + sections[j].lines.join("\n");
				replacedIndices.add(j);
				j++;
			}
			if (s.kind === "pathParams") pathParamsText += "\n" + fullParamText;
			else if (s.kind === "queryParams") queryParamsText += "\n" + fullParamText;
			else if (s.kind === "bodyParams") bodyParamsText += "\n" + fullParamText;
			else genericParamsText += "\n" + fullParamText;
		} else if (s.kind === "request") {
			requestText += "\n" + content;
			replacedIndices.add(i);
		} else if (s.kind === "response") {
			responseText += "\n" + content;
			replacedIndices.add(i);
			// Also consume level-4 status code subheadings directly under Response (e.g. #### 200 OK)
			let j = i + 1;
			while (j < sections.length && sections[j].level > s.level && !sections[j].kind && /\b[1-5]\d{2}\b/.test(sections[j].title)) {
				responseText += "\n" + sections[j].rawHeading + "\n" + sections[j].lines.join("\n");
				replacedIndices.add(j);
				j++;
			}
		} else if (s.kind === "errorResponse") {
			errorResponseText += "\n" + content;
			replacedIndices.add(i);
		}
	}

	// If an `## API Reference` section has no own body and all its children were replaced, mark it replaced too
	for (let i = 0; i < sections.length; i++) {
		if (sections[i].kind === "apiRef") {
			const ownProse = sections[i].lines.join("\n").trim();
			let nextNonReplaced = null;
			for (let j = i + 1; j < sections.length; j++) {
				if (sections[j].level <= sections[i].level) break;
				if (!replacedIndices.has(j)) {
					nextNonReplaced = j;
					break;
				}
			}
			if (!ownProse && nextNonReplaced === null) {
				replacedIndices.add(i);
			}
		}
	}

	const method = inferMethod(epInfo.method, requestText, fmRaw, filePath);
	const { baseUrl, path: endpointPath, aliasNote, inlineQuery } = normalizeEndpointUrl(epInfo.rawUrl);
	const headers = parseHeadersFromSection(headersText, method);

	// Parse parameters & route them to pathParams / queryParams / bodyParams
	const pathParamNames = new Set([...endpointPath.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]));
	const pathParams = [];
	const queryParams = [];
	const bodyParams = [];
	const seenParam = new Set();

	const routeParam = (p, preferredBucket) => {
		const key = `${preferredBucket}:${p.name}`;
		if (seenParam.has(key)) return;
		const cleaned = { ...p };
		const loc = cleaned._location || "";
		delete cleaned._location;

		let bucket = preferredBucket;
		if (pathParamNames.has(cleaned.name) || /path|ruta|chemin|caminho|경로|パス|路径/.test(loc) || /\(path\)/i.test(cleaned.type)) {
			bucket = "path";
			cleaned.type = cleaned.type.replace(/\(path\)/gi, "").trim() || "string";
		} else if (/query|consulta|requ[êe]te|쿼리|クエリ|查询/.test(loc)) {
			bucket = "query";
		} else if (/body|cuerpo|corps|corpo|본문|ボディ|请求体/.test(loc)) {
			bucket = "body";
		}

		const finalKey = `${bucket}:${cleaned.name}`;
		if (seenParam.has(finalKey)) return;
		seenParam.add(finalKey);

		if (bucket === "path") pathParams.push(cleaned);
		else if (bucket === "query") queryParams.push(cleaned);
		else bodyParams.push(cleaned);
	};

	parseParamsFromSection(pathParamsText).forEach((p) => routeParam(p, "path"));
	parseParamsFromSection(queryParamsText).forEach((p) => routeParam(p, "query"));
	parseParamsFromSection(bodyParamsText).forEach((p) => routeParam(p, "body"));
	const defaultBucket = method === "GET" || method === "DELETE" ? "query" : "body";
	parseParamsFromSection(genericParamsText).forEach((p) => routeParam(p, defaultBucket));

	// Ensure every `{param}` in endpointPath exists in pathParams
	for (const pname of pathParamNames) {
		if (!pathParams.some((p) => p.name === pname)) {
			pathParams.push({
				name: pname,
				type: "string",
				required: true,
				description: `Unique \`${pname}\` path parameter.`,
			});
		}
	}

	const { sampleParams, sampleQuery, sampleBody } = extractSamplesFromRequest(
		requestText,
		method,
		endpointPath,
		pathParams,
		queryParams,
		bodyParams
	);
	Object.entries(inlineQuery).forEach(([k, v]) => {
		if (sampleQuery[k] === undefined) sampleQuery[k] = v;
	});

	const responses = extractResponsesFromText(responseText, errorResponseText);

	// Extract concise summary from Endpoint section prose (removing fenced URL and bold URL lines)
	const epProseLines = epSectionText
		.replace(/```[\s\S]*?```/g, "")
		.split(/\r?\n/)
		.map((l) => l.trim())
		.filter(
			(l) =>
				l &&
				!/^\*\*(GET|POST|PUT|PATCH|DELETE)\*\*\s*`?https?:\/\//i.test(l) &&
				!/^https?:\/\/(api|async|verifik)\./i.test(l) &&
				!/^:::/.test(l)
		);
	const stripMdInline = (txt) =>
		String(txt || "")
			.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
			.replace(/\*\*([^*]+)\*\*/g, "$1")
			.replace(/`([^`]+)`/g, "$1")
			.replace(/\s+/g, " ")
			.trim();

	let summary = stripMdInline(epProseLines[0] || fmObj.description || "");
	if (summary.length > 340) summary = summary.slice(0, 337).trimEnd() + "…";

	// Clean raw markdown markers from parameter & header descriptions (rendered as plain text in SchemaTree)
	for (const list of [headers, pathParams, queryParams, bodyParams]) {
		for (const item of list) {
			if (item.description) item.description = stripMdInline(item.description);
		}
	}

	// Keep any remaining endpoint section admonitions/notes below the workbench
	const epAdmonitions = epSectionText.match(/:::(?:info|tip|warning|danger|note)[^\n]*\n[\s\S]*?:::/g);
	if (epAdmonitions) extraPreservedCallouts.unshift(...epAdmonitions);

	// Determine H1 title and remaining below-the-fold sections
	let h1Line = null;
	const belowSections = [];
	for (let i = 0; i < sections.length; i++) {
		if (replacedIndices.has(i)) continue;
		const s = sections[i];
		let sectionLines = [...s.lines];
		// If the next section was replaced, strip any dangling wrapper `<div ...>` at the end of this section
		if (replacedIndices.has(i + 1)) {
			while (sectionLines.length > 0 && sectionLines[sectionLines.length - 1].trim() === "") sectionLines.pop();
			if (sectionLines.length > 0 && /^<div\b[^>]*>$/i.test(sectionLines[sectionLines.length - 1].trim())) {
				sectionLines.pop();
			}
		}
		// If the previous section was replaced, strip any orphan `</div>` at the start of this section
		if (i > 0 && replacedIndices.has(i - 1)) {
			while (sectionLines.length > 0 && sectionLines[0].trim() === "") sectionLines.shift();
			if (sectionLines.length > 0 && /^<\/div>$/i.test(sectionLines[0].trim())) {
				sectionLines.shift();
			}
		}

		if (s.level === 1 && !h1Line) {
			h1Line = s.rawHeading;
			const introBelow = sectionLines.join("\n").trim();
			if (introBelow) belowSections.push(introBelow);
			continue;
		}
		if (s.level === 0) {
			const pre = sectionLines.join("\n").trim();
			if (pre) belowSections.push(pre);
			continue;
		}
		const block = [s.rawHeading, sectionLines.join("\n").trim()].filter(Boolean).join("\n\n").trim();
		if (block) belowSections.push(block);
	}

	if (!h1Line && fmObj.title) {
		h1Line = `# ${fmObj.title}`;
	}

	// Clean stray broken closing tags left over in some legacy GitBook docs (e.g. orphan </TabItem></Tabs>)
	let belowMarkdown = [...extraPreservedCallouts, ...belowSections].join("\n\n").trim();
	const openTabs = (belowMarkdown.match(/<Tabs\b/g) || []).length;
	const closeTabs = (belowMarkdown.match(/<\/Tabs>/g) || []).length;
	if (openTabs === 0 && closeTabs > 0) {
		belowMarkdown = belowMarkdown.replace(/<\/?TabItem[^>]*>/g, "").replace(/<\/Tabs>/g, "");
	}
	// Clean consecutive horizontal rules
	belowMarkdown = belowMarkdown.replace(/(?:\n---\s*){2,}/g, "\n---\n").trim();

	// Build <ApiEndpointWorkbench /> JSX props cleanly (use JSX expression for strings containing quotes/backslashes)
	const jsxStr = (val) => (/["\\\r\n]/.test(val) ? `{${JSON.stringify(val)}}` : JSON.stringify(val));
	const wbProps = [
		`\tmethod=${jsxStr(method)}`,
		`\tbaseUrl=${jsxStr(baseUrl)}`,
		`\tpath=${jsxStr(endpointPath)}`,
	];
	if (fmObj.title) wbProps.push(`\ttitle=${jsxStr(fmObj.title)}`);
	if (summary) wbProps.push(`\tsummary=${jsxStr(summary)}`);
	if (headers.length > 0) wbProps.push(`\theaders={${JSON.stringify(headers, null, "\t").replace(/\n/g, "\n\t")}}`);
	if (pathParams.length > 0) wbProps.push(`\tpathParams={${JSON.stringify(pathParams, null, "\t").replace(/\n/g, "\n\t")}}`);
	if (queryParams.length > 0) wbProps.push(`\tqueryParams={${JSON.stringify(queryParams, null, "\t").replace(/\n/g, "\n\t")}}`);
	if (bodyParams.length > 0) wbProps.push(`\tbodyParams={${JSON.stringify(bodyParams, null, "\t").replace(/\n/g, "\n\t")}}`);
	if (aliasNote) wbProps.push(`\tparamFootnote=${jsxStr(aliasNote)}`);
	if (Object.keys(sampleParams).length > 0) wbProps.push(`\tsampleParams={${JSON.stringify(sampleParams)}}`);
	if (Object.keys(sampleQuery).length > 0) wbProps.push(`\tsampleQuery={${JSON.stringify(sampleQuery)}}`);
	if (sampleBody && Object.keys(sampleBody).length > 0) {
		wbProps.push(`\tsampleBody={${JSON.stringify(sampleBody, null, "\t").replace(/\n/g, "\n\t")}}`);
	}
	if (responses.length > 0) {
		wbProps.push(`\tresponses={${JSON.stringify(responses, null, "\t").replace(/\n/g, "\n\t")}}`);
	}

	const workbenchJsx = `<ApiEndpointWorkbench\n${wbProps.join("\n")}\n/>`;

	// Build final import block (deduplicated, removing unused Tabs/TabItem)
	const usesTabsBelow = /<Tabs\b/.test(belowMarkdown);
	const finalImports = [];
	const seenImport = new Set();
	const pushImport = (imp) => {
		if (!seenImport.has(imp)) {
			seenImport.add(imp);
			finalImports.push(imp);
		}
	};

	if (headScripts.length > 0) {
		pushImport(`import Head from '@docusaurus/Head';`);
	}
	pushImport(`import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';`);
	for (const imp of imports) {
		if (/from\s+['"]@theme\/(Tabs|TabItem)['"]/.test(imp) && !usesTabsBelow) continue;
		if (/from\s+['"]@docusaurus\/Head['"]/.test(imp)) continue;
		if (/from\s+['"]@site\/src\/components\/ApiEndpointWorkbench['"]/.test(imp)) continue;
		pushImport(imp);
	}

	// Plaintext collapsed Markdown reference for inventory-docs-endpoints.js & raw .md mirrors
	const paramSummaryLines = [];
	if (pathParams.length) paramSummaryLines.push(`- Path params: ${pathParams.map((p) => `\`${p.name}\``).join(", ")}`);
	if (queryParams.length) paramSummaryLines.push(`- Query params: ${queryParams.map((p) => `\`${p.name}\``).join(", ")}`);
	if (bodyParams.length) paramSummaryLines.push(`- Body params: ${bodyParams.map((p) => `\`${p.name}\``).join(", ")}`);
	const plaintextBlock = [
		"<details>",
		`<summary>${PLAINTEXT_SUMMARY_LABEL}</summary>`,
		"",
		"### Endpoint",
		"",
		"```",
		`${method} ${baseUrl}${endpointPath}`,
		"```",
		"",
		...paramSummaryLines,
		"",
		"</details>",
	]
		.filter((l, idx, arr) => !(l === "" && arr[idx - 1] === ""))
		.join("\n");

	// Assemble final MDX document
	const newFm = addHideTocToFrontmatter(fmRaw);
	const parts = [`---\n${newFm}\n---`, finalImports.join("\n")];
	if (exports.length > 0) parts.push(exports.join("\n\n"));
	if (headScripts.length > 0) {
		parts.push(`<Head>\n\t${headScripts.join("\n\t")}\n</Head>`);
	}
	if (h1Line) parts.push(h1Line);
	parts.push(workbenchJsx);
	if (belowMarkdown) parts.push(belowMarkdown);
	parts.push(plaintextBlock);

	const output = parts.join("\n\n") + "\n";

	return {
		status: "migrated",
		output,
		meta: {
			method,
			url: `${baseUrl}${endpointPath}`,
			paramsCount: pathParams.length + queryParams.length + bodyParams.length,
			responsesCount: responses.length,
			wrappedHeadScripts: headScripts.length,
		},
	};
}

// ============================================================================
// MDX Compile Validator
// ============================================================================
async function validateMdx(content) {
	const noFm = replaceUntilStable(
		content
			.replace(/^---[\s\S]*?---\r?\n/, "")
			.replace(/^:::.*$/gm, ""),
		/<!--[\s\S]*?(?:-->|--!>)/g,
		"",
	).replace(/^(#+\s+.*?)\s*\{#[^}]+\}\s*$/gm, "$1");
	await compile(noFm);
}

// ============================================================================
// Directory Walk & Execution
// ============================================================================
function walk(dir) {
	const out = [];
	if (!fs.existsSync(dir)) return out;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...walk(full));
		else if (full.endsWith(".mdx") || full.endsWith(".md")) out.push(full);
	}
	return out.sort();
}

async function main() {
	if (!fs.existsSync(TARGET_DIR)) {
		console.error(`Target directory does not exist: ${TARGET_DIR}`);
		process.exit(1);
	}

	const files = walk(TARGET_DIR);
	const stats = {
		scanned: 0,
		migrated: 0,
		alreadyMigrated: 0,
		excludedPath: 0,
		noEndpointSection: 0,
		multiEndpointGuide: 0,
		noVerifikUrl: 0,
		compileFailed: 0,
		wrappedHeadScripts: 0,
	};
	const failures = [];

	for (const abs of files) {
		const rel = path.relative(TARGET_DIR, abs).replace(/\\/g, "/");
		if (onlyFilter && !rel.includes(onlyFilter)) continue;
		stats.scanned++;

		const raw = fs.readFileSync(abs, "utf8");
		const res = migrateDocument(abs, raw);
		if (res.status === "skipped") {
			stats[res.reason] = (stats[res.reason] || 0) + 1;
			if (verbose) console.log(`SKIP [${res.reason}] ${rel}`);
			continue;
		}

		try {
			await validateMdx(res.output);
		} catch (err) {
			stats.compileFailed++;
			failures.push({ rel, error: err.message });
			console.error(`COMPILE FAIL: ${rel} -> ${err.message}`);
			continue;
		}

		if (!dryRun) {
			fs.writeFileSync(abs, res.output, "utf8");
		}
		stats.migrated++;
		if (res.meta.wrappedHeadScripts > 0) stats.wrappedHeadScripts++;
		if (verbose || onlyFilter) {
			console.log(
				`${dryRun ? "DRY-RUN" : "MIGRATED"} ${rel} -> ${res.meta.method} ${res.meta.url} (params=${res.meta.paramsCount}, responses=${res.meta.responsesCount}, headScripts=${res.meta.wrappedHeadScripts})`
			);
		}
	}

	console.log(`\n=== Migration Summary (${path.basename(TARGET_DIR)}, locale=${LOCALE}${dryRun ? ", DRY-RUN" : ""}) ===`);
	console.log(JSON.stringify(stats, null, 2));
	if (failures.length > 0) {
		console.log("\nFailures:");
		failures.slice(0, 30).forEach((f) => console.log(`  - ${f.rel}: ${f.error}`));
		process.exitCode = 1;
	}
}

main();
