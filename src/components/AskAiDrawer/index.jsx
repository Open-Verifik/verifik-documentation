import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import {
	ArrowRight,
	BookOpen,
	Check,
	Copy,
	ExternalLink,
	Send,
	Sparkles,
	Square,
	Terminal,
	Trash2,
	X,
} from "lucide-react";
import styles from "./styles.module.css";

const SITE_URL = "https://docs.verifik.co";
const API_BASE = "https://api.verifik.co";

const STOP_WORDS = new Set([
	"a",
	"an",
	"the",
	"is",
	"are",
	"was",
	"were",
	"do",
	"does",
	"did",
	"how",
	"what",
	"which",
	"where",
	"when",
	"who",
	"can",
	"could",
	"should",
	"would",
	"to",
	"of",
	"in",
	"on",
	"for",
	"with",
	"by",
	"at",
	"from",
	"and",
	"or",
	"be",
	"my",
	"me",
	"i",
	"we",
	"you",
	"it",
	"this",
	"that",
	"como",
	"para",
	"con",
	"que",
	"cual",
	"cuales",
	"son",
	"una",
	"uno",
	"los",
	"las",
	"del",
	"por",
]);

const SYNONYM_MAP = {
	kyb: ["business", "company", "companies", "dian", "rues", "ruc", "nit", "cnpj", "lei", "vat"],
	kyc: ["identity", "citizen", "cedula", "dni", "curp", "ine", "cpf"],
	cedula: ["colombia", "identity", "cc", "registraduria"],
	mcp: ["cursor", "claude", "codex", "vscode", "skills", "agent"],
	cursor: ["mcp", "claude", "agent"],
	claude: ["mcp", "cursor", "skills", "agent"],
	liveness: ["document", "face", "biometrics", "anti-spoofing", "calibration", "ibeta"],
	pricing: ["price", "cost", "billing", "plan", "credits", "sandbox"],
	calibration: ["soft", "regular", "hard", "threshold", "document-liveness"],
	vehicle: ["plate", "placa", "runt", "simit", "soat", "driver"],
	background: ["criminal", "police", "ofac", "sanctions", "watchlist", "procuraduria"],
	auth: ["authentication", "token", "jwt", "smartaccess", "oidc", "passkeys", "login"],
	ocr: ["smartscan", "scan", "passport", "document"],
};

const CATEGORY_ALIASES = [
	{ name: "Business", terms: ["kyb", "business", "company", "companies", "empresa", "empresas", "nit", "ruc", "cnpj", "vat", "lei"] },
	{ name: "Identity", terms: ["kyc", "identity", "citizen", "cedula", "dni", "curp", "ine", "cpf", "identidad"] },
	{ name: "Background", terms: ["background", "criminal", "police", "antecedentes", "watchlist", "sanctions", "ofac", "aml", "pep"] },
	{ name: "Vehicle", terms: ["vehicle", "vehiculo", "plate", "placa", "runt", "simit", "soat"] },
	{ name: "Driver", terms: ["driver", "license", "licencia", "conduccion"] },
	{ name: "Health", terms: ["health", "salud", "adres", "eps", "affiliations"] },
];

const COPY = {
	en: {
		navTriggerLabel: "Ask AI",
		triggerLabel: "Ask Verifik AI",
		title: "Ask Verifik AI",
		subtitle: "Instant grounded answers across endpoints, guides & coverage",
		welcomeTitle: "Search & synthesize across Verifik Docs",
		welcomeText:
			"Ask about any country endpoint, cURL request, Document Liveness pricing & calibration, KYB coverage, or MCP setup for Cursor and Claude Code.",
		startersLabel: "Try asking",
		starters: [
			"How do I verify a Colombia cédula with cURL?",
			"How does Document Liveness pricing & calibration work?",
			"Connect Verifik MCP to Cursor or Claude Code",
			"Which countries are supported for KYB?",
		],
		placeholder: "Ask about endpoints, cURL, KYB coverage, MCP...",
		send: "Send",
		clear: "Clear",
		close: "Close",
		copied: "Copied",
		copy: "Copy",
		sourcesLabel: "Cited documentation",
		askClaude: "Ask Claude with full context",
		copyCursor: "Copy prompt for Cursor",
		copiedCursor: "Prompt copied",
		openMcp: "Open MCP Guide",
		groundedLabel: "Grounded Answer",
		streamingLabel: "Streaming Answer",
		stop: "Stop",
		noMatch:
			"I could not find an exact endpoint match for that phrase. Try including a country name (e.g., Colombia, Mexico, Brazil), product (Document Liveness, SmartEnroll, SmartReports, MCP), or HTTP path (/v2/co/cedula).",
		viewAllCoverage: "Explore full SmartCheck catalog",
		footerNote: "Grounded in canonical Verifik docs",
	},
	es: {
		navTriggerLabel: "Preguntar a Veri",
		triggerLabel: "Preguntar a Veri",
		title: "Preguntar a Veri",
		subtitle: "Respuestas instantáneas basadas en endpoints, guías y cobertura",
		welcomeTitle: "Consulta y sintetiza la documentación de Verifik",
		welcomeText:
			"Pregunta sobre cualquier endpoint por país, ejemplos cURL, precios y calibración de Document Liveness, cobertura KYB o conexión MCP en Cursor y Claude Code.",
		startersLabel: "Prueba preguntar",
		starters: [
			"¿Cómo verifico una cédula de Colombia con cURL?",
			"¿Cómo funcionan los precios y la calibración de Document Liveness?",
			"Conectar Verifik MCP a Cursor o Claude Code",
			"¿Qué países están soportados para KYB?",
		],
		placeholder: "Pregunta sobre endpoints, cURL, KYB, MCP...",
		send: "Enviar",
		clear: "Limpiar",
		close: "Cerrar",
		copied: "Copiado",
		copy: "Copiar",
		sourcesLabel: "Documentación citada",
		askClaude: "Abrir en Claude con contexto",
		copyCursor: "Copiar prompt para Cursor",
		copiedCursor: "Prompt copiado",
		openMcp: "Guía MCP",
		groundedLabel: "Respuesta fundamentada",
		streamingLabel: "Respuesta en vivo",
		stop: "Detener",
		noMatch:
			"No encontré una coincidencia exacta para esa consulta. Prueba incluir un país (Colombia, México, Brasil), producto (Document Liveness, SmartEnroll, SmartReports, MCP) o ruta (/v2/co/cedula).",
		viewAllCoverage: "Explorar catálogo SmartCheck",
		footerNote: "Basado en documentación canónica de Verifik",
	},
	fr: {
		navTriggerLabel: "Demander à Veri",
		triggerLabel: "Demander à Veri",
		title: "Demander à Veri",
		subtitle: "Réponses instantanées basées sur les endpoints, guides et couvertures",
		welcomeTitle: "Rechercher et synthétiser la documentation Verifik",
		welcomeText:
			"Posez des questions sur les endpoints par pays, les exemples cURL, les tarifs et la calibration de Document Liveness, la couverture KYB ou la configuration MCP pour Cursor et Claude Code.",
		startersLabel: "Essayez de demander",
		starters: [
			"Comment vérifier une cédula colombienne avec cURL ?",
			"Comment fonctionnent la tarification et la calibration de Document Liveness ?",
			"Connecter Verifik MCP à Cursor ou Claude Code",
			"Quels pays sont pris en charge pour le KYB ?",
		],
		placeholder: "Posez une question sur les endpoints, cURL, KYB, MCP...",
		send: "Envoyer",
		clear: "Effacer",
		close: "Fermer",
		copied: "Copié",
		copy: "Copier",
		sourcesLabel: "Documentation citée",
		askClaude: "Ouvrir dans Claude avec le contexte",
		copyCursor: "Copier le prompt pour Cursor",
		copiedCursor: "Prompt copié",
		openMcp: "Guide MCP",
		groundedLabel: "Réponse vérifiée",
		streamingLabel: "Réponse en direct",
		stop: "Arrêter",
		noMatch:
			"Aucune correspondance exacte trouvée. Essayez d'inclure un pays (Colombie, Mexique, Brésil), un produit (Document Liveness, SmartEnroll, SmartReports, MCP) ou un chemin (/v2/co/cedula).",
		viewAllCoverage: "Explorer le catalogue SmartCheck",
		footerNote: "Basé sur la documentation officielle de Verifik",
	},
	pt: {
		navTriggerLabel: "Perguntar à Veri",
		triggerLabel: "Perguntar à Veri",
		title: "Perguntar à Veri",
		subtitle: "Respostas instantâneas baseadas em endpoints, guias e cobertura",
		welcomeTitle: "Pesquise e sintetize a documentação da Verifik",
		welcomeText:
			"Pergunte sobre qualquer endpoint por país, exemplos cURL, preços e calibração de Document Liveness, cobertura KYB ou configuração MCP para Cursor e Claude Code.",
		startersLabel: "Experimente perguntar",
		starters: [
			"Como verificar uma cédula da Colômbia com cURL?",
			"Como funcionam os preços e a calibração de Document Liveness?",
			"Conectar o Verifik MCP ao Cursor ou Claude Code",
			"Quais países são suportados para KYB?",
		],
		placeholder: "Pergunte sobre endpoints, cURL, KYB, MCP...",
		send: "Enviar",
		clear: "Limpar",
		close: "Fechar",
		copied: "Copiado",
		copy: "Copiar",
		sourcesLabel: "Documentação citada",
		askClaude: "Abrir no Claude com contexto",
		copyCursor: "Copiar prompt para Cursor",
		copiedCursor: "Prompt copiado",
		openMcp: "Guia MCP",
		groundedLabel: "Resposta fundamentada",
		streamingLabel: "Resposta ao vivo",
		stop: "Parar",
		noMatch:
			"Não encontrei uma correspondência exata. Tente incluir um país (Colômbia, México, Brasil), produto (Document Liveness, SmartEnroll, SmartReports, MCP) ou rota (/v2/co/cedula).",
		viewAllCoverage: "Explorar catálogo SmartCheck",
		footerNote: "Baseado na documentação oficial da Verifik",
	},
	ko: {
		navTriggerLabel: "Veri에게 묻기",
		triggerLabel: "Veri에게 묻기",
		title: "Veri에게 묻기",
		subtitle: "엔드포인트, 가이드 및 지원 범위 기반 즉시 답변",
		welcomeTitle: "Verifik 문서 검색 및 요약",
		welcomeText:
			"국가별 엔드포인트, cURL 요청, Document Liveness 요금 및 보정, KYB 지원 국가, Cursor 및 Claude Code용 MCP 설정에 대해 물어보세요.",
		startersLabel: "추천 질문",
		starters: [
			"cURL로 콜롬비아 cédula를 어떻게 검증하나요?",
			"Document Liveness 요금 및 보정은 어떻게 작동하나요?",
			"Verifik MCP를 Cursor 또는 Claude Code에 연결하기",
			"KYB에서 지원하는 국가는 어디인가요?",
		],
		placeholder: "엔드포인트, cURL, KYB, MCP에 대해 질문하세요...",
		send: "전송",
		clear: "지우기",
		close: "닫기",
		copied: "복사됨",
		copy: "복사",
		sourcesLabel: "인용 문서",
		askClaude: "전체 컨텍스트로 Claude에서 열기",
		copyCursor: "Cursor용 프롬프트 복사",
		copiedCursor: "프롬프트 복사됨",
		openMcp: "MCP 가이드",
		groundedLabel: "근거 기반 답변",
		streamingLabel: "실시간 답변",
		stop: "중지",
		noMatch:
			"정확히 일치하는 엔드포인트를 찾지 못했습니다. 국가명(콜롬비아, 멕시코, 브라질), 제품(Document Liveness, SmartEnroll, SmartReports, MCP) 또는 경로(/v2/co/cedula)를 포함해 보세요.",
		viewAllCoverage: "전체 SmartCheck 카탈로그 보기",
		footerNote: "공식 Verifik 문서 기반",
	},
	ja: {
		navTriggerLabel: "Veriに質問",
		triggerLabel: "Veriに質問",
		title: "Veriに質問",
		subtitle: "エンドポイント・ガイド・対応国に基づく即時回答",
		welcomeTitle: "Verifikドキュメントを検索・要約",
		welcomeText:
			"国別エンドポイント、cURLリクエスト、Document Livenessの料金とキャリブレーション、KYB対応国、Cursor・Claude Code向けMCP設定について質問できます。",
		startersLabel: "質問の例",
		starters: [
			"cURLでコロンビアのcédulaを検証する方法は？",
			"Document Livenessの料金とキャリブレーションの仕組みは？",
			"Verifik MCPをCursorやClaude Codeに接続する方法",
			"KYBでサポートされている国は？",
		],
		placeholder: "エンドポイント、cURL、KYB、MCPについて質問...",
		send: "送信",
		clear: "クリア",
		close: "閉じる",
		copied: "コピーしました",
		copy: "コピー",
		sourcesLabel: "参照ドキュメント",
		askClaude: "コンテキスト付きでClaudeで開く",
		copyCursor: "Cursor用プロンプトをコピー",
		copiedCursor: "プロンプトをコピーしました",
		openMcp: "MCPガイド",
		groundedLabel: "ドキュメントに基づく回答",
		streamingLabel: "ストリーミング回答",
		stop: "停止",
		noMatch:
			"該当するエンドポイントが見つかりませんでした。国名（コロンビア、メキシコ、ブラジル）、製品名（Document Liveness、SmartEnroll、SmartReports、MCP）、またはパス（/v2/co/cedula）を含めてみてください。",
		viewAllCoverage: "SmartCheckカタログを見る",
		footerNote: "Verifik公式ドキュメントに基づく回答",
	},
	zh: {
		navTriggerLabel: "询问 Veri",
		triggerLabel: "询问 Veri",
		title: "询问 Veri",
		subtitle: "基于接口、指南和覆盖范围的即时解答",
		welcomeTitle: "搜索并总结 Verifik 文档",
		welcomeText:
			"可查询各国接口、cURL 示例、Document Liveness 定价与校准、KYB 覆盖范围，以及 Cursor 和 Claude Code 的 MCP 配置。",
		startersLabel: "试试这样问",
		starters: [
			"如何使用 cURL 验证哥伦比亚 cédula？",
			"Document Liveness 的定价和校准如何运作？",
			"将 Verifik MCP 连接到 Cursor 或 Claude Code",
			"KYB 支持哪些国家？",
		],
		placeholder: "询问接口、cURL、KYB、MCP...",
		send: "发送",
		clear: "清空",
		close: "关闭",
		copied: "已复制",
		copy: "复制",
		sourcesLabel: "引用文档",
		askClaude: "携带完整上下文在 Claude 中打开",
		copyCursor: "复制 Cursor 提示词",
		copiedCursor: "提示词已复制",
		openMcp: "MCP 指南",
		groundedLabel: "基于文档的解答",
		streamingLabel: "实时回答",
		stop: "停止",
		noMatch:
			"未找到精确匹配的接口。请尝试包含国家名称（如哥伦比亚、墨西哥、巴西）、产品名称（Document Liveness、SmartEnroll、SmartReports、MCP）或接口路径（/v2/co/cedula）。",
		viewAllCoverage: "浏览完整 SmartCheck 目录",
		footerNote: "基于 Verifik 官方文档",
	},
};

const DOCS_LOCALE_RULES = [
	{ prefixes: ["/verifik-es", "/docs-es", "/doc-es", "/recursos"], locale: "es", localePrefix: "/verifik-es" },
	{ prefixes: ["/verifik-fr"], locale: "fr", localePrefix: "/verifik-fr" },
	{ prefixes: ["/verifik-pt"], locale: "pt", localePrefix: "/verifik-pt" },
	{ prefixes: ["/verifik-ko"], locale: "ko", localePrefix: "/verifik-ko" },
	{ prefixes: ["/verifik-ja"], locale: "ja", localePrefix: "/verifik-ja" },
	{ prefixes: ["/verifik-zh"], locale: "zh", localePrefix: "/verifik-zh" },
];

function resolveDocsLocale(pathname) {
	const path = pathname || "";
	for (const rule of DOCS_LOCALE_RULES) {
		if (rule.prefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) {
			return { locale: rule.locale, localePrefix: rule.localePrefix };
		}
	}
	return { locale: "en", localePrefix: "" };
}

function normalizeText(value) {
	return (value || "")
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9/_\-\s.]/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function tokenizeQuery(query) {
	const norm = normalizeText(query);
	const rawTokens = norm.split(/\s+/).filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
	const expanded = new Set(rawTokens);
	for (const tok of rawTokens) {
		const syns = SYNONYM_MAP[tok];
		if (syns) {
			for (const s of syns) expanded.add(s);
		}
	}
	return { norm, rawTokens, expanded: [...expanded] };
}

// Module-level cache for the lazy-loaded index + pre-normalized search docs
let cachedPreparedIndex = null;
let pendingIndexPromise = null;

async function loadPreparedIndex() {
	if (cachedPreparedIndex) return cachedPreparedIndex;
	if (!pendingIndexPromise) {
		pendingIndexPromise = import("@site/src/data/ask-ai-index.json").then((mod) => {
			const data = mod.default || mod;
			const docs = (data.docs || []).map((doc) => ({
				...doc,
				_t: normalizeText(doc.t),
				_u: normalizeText(doc.u),
				_c: normalizeText(doc.c),
				_e: normalizeText(doc.e || ""),
				_s: normalizeText(doc.s),
				_h: normalizeText((doc.h || []).join(" ")),
				_p: normalizeText((doc.p || []).join(" ")),
				_k: normalizeText(doc.k || ""),
			}));
			const countries = (data.countries || []).map((country) => ({
				...country,
				_n: normalizeText(country.n),
				_cd: normalizeText(country.cd),
			}));
			cachedPreparedIndex = {
				meta: data.meta || { docCount: docs.length, countryCount: countries.length, documentedEndpointCount: 240 },
				docs,
				countries,
			};
			return cachedPreparedIndex;
		});
	}
	return pendingIndexPromise;
}

function buildCurlSnippet(doc) {
	if (!doc || !doc.e) return null;
	const method = (doc.m || "GET").toUpperCase();
	const fullUrl = doc.e.startsWith("http") ? doc.e : `${API_BASE}${doc.e}`;
	const params = doc.p || [];

	// Tailored crisp examples for flagship endpoints
	if (doc.e === "/v2/co/cedula") {
		return `curl -G "${API_BASE}/v2/co/cedula" \\\n  -H "Accept: application/json" \\\n  -H "Authorization: Bearer $VERIFIK_TOKEN" \\\n  --data-urlencode "documentType=CC" \\\n  --data-urlencode "documentNumber=123456789"`;
	}
	if (doc.e === "/v2/document-liveness") {
		return `curl -X POST "${API_BASE}/v2/document-liveness" \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer $VERIFIK_TOKEN" \\\n  -d '{\n    "image": "<base64-or-allowlisted-https-url>",\n    "validateScreenReplay": true,\n    "validatePrintedCopy": true,\n    "screenReplayCalibration": "REGULAR",\n    "printedCopyCalibration": "REGULAR",\n    "includeForensicReport": true\n  }'`;
	}

	if (method === "GET") {
		const queryParams = params.slice(0, 3);
		if (!queryParams.length) {
			return `curl -X GET "${fullUrl}" \\\n  -H "Accept: application/json" \\\n  -H "Authorization: Bearer $VERIFIK_TOKEN"`;
		}
		const flags = queryParams
			.map((p) => `  --data-urlencode "${p}=<${p}>"`)
			.join(" \\\n");
		return `curl -G "${fullUrl}" \\\n  -H "Accept: application/json" \\\n  -H "Authorization: Bearer $VERIFIK_TOKEN" \\\n${flags}`;
	}

	const bodyParams = params.slice(0, 5);
	const bodyObj = {};
	for (const p of bodyParams) {
		bodyObj[p] = `<${p}>`;
	}
	const jsonBody = Object.keys(bodyObj).length
		? JSON.stringify(bodyObj, null, 2)
		: '{\n  "example": true\n}';

	return `curl -X ${method} "${fullUrl}" \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer $VERIFIK_TOKEN" \\\n  -d '${jsonBody}'`;
}

function buildMcpSnippet(queryNorm, primaryDoc) {
	if (queryNorm.includes("cursor") || queryNorm.includes("claude") || queryNorm.includes("mcp") || queryNorm.includes("codex")) {
		return `# 1. Claude Code (Hosted Streamable HTTP)\nclaude mcp add --transport http verifik https://mcp.verifik.co/mcp \\\n  --header "Authorization: Bearer $VERIFIK_TOKEN"\n\n# 2. Cursor / VS Code (.cursor/mcp.json)\n{\n  "mcpServers": {\n    "verifik": {\n      "url": "https://mcp.verifik.co/mcp",\n      "headers": { "Authorization": "Bearer \${env:VERIFIK_TOKEN}" }\n    }\n  }\n}`;
	}
	const countryGuess = primaryDoc?.e?.match(/^\/v[23]\/([a-z]{2})\//)?.[1]?.toUpperCase();
	const filterArg = countryGuess ? `country: "${countryGuess}"` : `query: "${(primaryDoc?.t || "verification").slice(0, 36)}"`;
	return `// Safe Verifik MCP discovery (0 credits)\n1. verifik_list_catalog({ ${filterArg} })\n2. verifik_get_feature({ code: "<feature_code>" })\n3. Ask human confirmation before calling paid live endpoints`;
}

function detectCountryCoverageIntent(norm, rawTokens, index) {
	const wantsCountryList =
		/\b(which countries|what countries|supported countries|countries are supported|country coverage|list countries|paises|cobertura)\b/.test(
			norm
		);

	// Check if asking about a specific category across countries (e.g. KYB / Business)
	let matchedCategory = null;
	for (const cat of CATEGORY_ALIASES) {
		if (cat.terms.some((term) => rawTokens.includes(term) || norm.includes(term))) {
			matchedCategory = cat.name;
			break;
		}
	}

	if (wantsCountryList) {
		if (matchedCategory) {
			const matchedCountries = index.countries
				.map((country) => {
					const catObj = (country.cats || []).find((c) => c.n === matchedCategory);
					return catObj ? { ...country, catHref: catObj.u, catCount: catObj.cnt } : null;
				})
				.filter(Boolean);
			return { type: "category-countries", category: matchedCategory, countries: matchedCountries };
		}
		return { type: "all-countries", category: null, countries: index.countries };
	}

	// Check if asking generally what Verifik supports in a specific country (e.g. "what does Verifik support in Brazil?")
	const wantsWhatSupport = /\b(what|which|all|support|supported|available|endpoints|apis|servicios|soporta)\b/.test(norm);
	if (wantsWhatSupport && !norm.includes("curl") && !norm.includes("pricing") && !norm.includes("cedula")) {
		const matchedCountry = index.countries.find(
			(c) => c._n.length >= 4 && norm.includes(c._n)
		);
		if (matchedCountry && rawTokens.length <= 5) {
			return { type: "single-country", country: matchedCountry };
		}
	}

	return null;
}

function scoreAndSynthesize(query, index) {
	const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
	const { norm, rawTokens, expanded } = tokenizeQuery(query);
	const wantsCurl = /\b(curl|request|call|verify|endpoint|api|code|example)\b/.test(norm);
	const wantsPricingCal = /\b(pricing|price|cost|billing|calibrat|soft|regular|hard|sandbox|forensic)\b/.test(norm);
	const wantsMcp = /\b(mcp|cursor|claude|codex|vscode|vs code|skill|agent)\b/.test(norm);
	const wantsKyb = /\b(kyb|business|company|companies|empresa)\b/.test(norm);
	const coverageIntent = detectCountryCoverageIntent(norm, rawTokens, index);

	const scored = [];
	for (const doc of index.docs) {
		let score = 0;
		let rawMatched = 0;

		if (norm.length >= 4 && doc._t.includes(norm)) score += 48;
		if (norm.length >= 4 && doc._e && doc._e.includes(norm)) score += 55;

		for (const tok of rawTokens) {
			let hit = false;
			if (doc._t.includes(tok)) {
				score += 15;
				hit = true;
			}
			if (doc._e && doc._e.includes(tok)) {
				score += 17;
				hit = true;
			}
			if (doc._h && doc._h.includes(tok)) {
				score += 11;
				hit = true;
			}
			if (doc._k && doc._k.includes(tok)) {
				score += 9;
				hit = true;
			}
			if (doc._c && doc._c.includes(tok)) {
				score += 7;
				hit = true;
			}
			if (doc._p && doc._p.includes(tok)) {
				score += 9;
				hit = true;
			}
			if (doc._s && doc._s.includes(tok)) {
				score += 5;
				hit = true;
			}
			if (hit) rawMatched += 1;
		}

		// Secondary boost from synonym expansion (lighter weight so exact terms dominate)
		for (const syn of expanded) {
			if (rawTokens.includes(syn)) continue;
			if (doc._t.includes(syn)) score += 4;
			else if (doc._e && doc._e.includes(syn)) score += 4;
			else if (doc._k && doc._k.includes(syn)) score += 3;
			else if (doc._c && doc._c.includes(syn)) score += 2.5;
		}

		if (score <= 0) continue;

		if (rawTokens.length > 0) {
			score += (rawMatched / rawTokens.length) * 22;
		}

		// Domain-aware precision boosts
		if (wantsCurl && doc.e) score += 8;
		if (
			wantsPricingCal &&
			(doc._t.includes("pricing") ||
				doc._h.includes("pricing") ||
				doc._t.includes("scoring") ||
				(doc._e === "/v2/document-liveness" && doc.m === "POST"))
		) {
			score += 28;
		}
		if (wantsMcp && (doc.u === "/ai/mcp/" || doc.u === "/ai/skills/")) {
			score += 28;
		}
		if (
			norm.includes("colombia") &&
			(norm.includes("cedula") || norm.includes("id")) &&
			!norm.includes("barcode") &&
			!norm.includes("full") &&
			!norm.includes("vigencia") &&
			!norm.includes("serial") &&
			doc.u === "/identity/colombia/"
		) {
			score += 26;
		}
		if (wantsKyb && doc.u === "/business-validation/kyb-business-verification-guide/") {
			score += 18;
		}
		if (norm.includes("document liveness") && doc.u.includes("document-liveness")) {
			score += 14;
		}
		if (norm.includes("document liveness") && doc.u.includes("list-all-document-liveness")) {
			score -= 20;
		}

		scored.push({ doc, score });
	}

	scored.sort((a, b) => b.score - a.score);
	const topDocs = scored.slice(0, 4).map((x) => x.doc);
	const primary = topDocs[0] || null;

	// Build crisp grounded answer summary + structured bullets
	let summary = "";
	let bullets = [];
	let primaryEndpointDoc = topDocs.find((d) => d.e) || null;
	let curlSnippet = null;
	let mcpSnippet = null;
	let defaultCodeTab = "curl";
	let countryChips = [];

	if (coverageIntent && coverageIntent.type === "category-countries") {
		const list = coverageIntent.countries;
		summary = `Verifik supports ${coverageIntent.category} verification across ${list.length} countries and regions (out of ${index.meta.countryCount}+ sovereign countries and ${index.meta.documentedEndpointCount}+ documented endpoints). Click any country below to jump straight to its canonical API reference:`;
		countryChips = list.map((c) => ({
			label: `${c.f ? `${c.f} ` : ""}${c.n}`,
			count: c.catCount,
			href: c.catHref || "/smartcheck/",
		}));
		bullets = [
			"Every country endpoint uses the unified header Authorization: Bearer <VERIFIK_TOKEN> on https://api.verifik.co.",
			"Use Verifik MCP's free verifik_list_catalog tool to inspect live pricing and input schemas enabled on your account.",
		];
		mcpSnippet = `// Free live catalog check via Verifik MCP (0 credits)\nverifik_list_catalog({ category: "${coverageIntent.category.toLowerCase()}" })`;
		defaultCodeTab = "mcp";
		primaryEndpointDoc = null;
	} else if (coverageIntent && coverageIntent.type === "all-countries") {
		summary = `Verifik covers ${index.meta.countryCount}+ countries and ${index.meta.documentedEndpointCount}+ documented official government & compliance APIs across Identity (KYC), Business (KYB), Background Checks, Vehicles, Drivers, and Health.`;
		countryChips = coverageIntent.countries.slice(0, 24).map((c) => ({
			label: `${c.f ? `${c.f} ` : ""}${c.n}`,
			count: c.cnt,
			href: c.cats?.[0]?.u || "/smartcheck/",
		}));
		mcpSnippet = `verifik_list_catalog({})\n// Returns live countries, categories & credit costs for your account (0 credits)`;
		defaultCodeTab = "mcp";
		primaryEndpointDoc = null;
	} else if (coverageIntent && coverageIntent.type === "single-country") {
		const c = coverageIntent.country;
		summary = `${c.f ? `${c.f} ` : ""}${c.n} has ${c.cnt} documented Verifik endpoints across ${(c.cats || []).map((x) => x.n).join(", ")}.`;
		countryChips = (c.cats || []).map((cat) => ({
			label: `${cat.n}`,
			count: cat.cnt,
			href: cat.u || "/smartcheck/",
		}));
		mcpSnippet = `verifik_list_catalog({ country: "${c.n}" })`;
		defaultCodeTab = "mcp";
	} else if (wantsMcp && primary && (primary.u.includes("/ai/mcp") || primary.u.includes("/ai/skills"))) {
		summary =
			"Connect Cursor, Claude Code, VS Code, or Codex to Verifik using either the Hosted Streamable HTTP MCP server (https://mcp.verifik.co/mcp) or local stdio (npx -y @verifik/mcp) with your Bearer token.";
		bullets = [
			"Create a Bearer token in Smart-Agent → Settings → API Tokens (https://ai.verifik.co/settings/api-key).",
			"Hosted MCP URL: https://mcp.verifik.co/mcp (Authorization: Bearer <VERIFIK_TOKEN>).",
			"Local stdio package: npx -y @verifik/mcp with VERIFIK_TOKEN (and optional VERIFIK_MCP_READ_ONLY=true or VERIFIK_MCP_COUNTRY=Colombia).",
			"Free safe discovery: agents call verifik_list_catalog and verifik_get_feature (0 credits) before executing any paid registry lookup.",
			"Agent Skills: point any AI coding assistant to https://docs.verifik.co/skill.md or modular domain skills under /ai/skills/.",
		];
		mcpSnippet = buildMcpSnippet(norm, primary);
		defaultCodeTab = "mcp";
		primaryEndpointDoc = null;
	} else if (
		norm.includes("document liveness") &&
		(wantsPricingCal || norm.includes("pricing") || norm.includes("calibrat"))
	) {
		summary =
			"Document Liveness (POST /v2/document-liveness) evaluates up to 4 anti-spoofing pipelines in one call—Screen Replay, Printed Copy, Portrait Substitution, and Digital Manipulation—with one price per document and independent SOFT / REGULAR / HARD thresholds.";
		bullets = [
			"Pricing per document with all 4 pipelines: $0.24 Pay-as-you-go, $0.19 SmartBasic, $0.14 SmartPlus, $0.09 SmartBusiness, $0.04 SmartEnterprise. Each pipeline costs a quarter of that.",
			"Calibration thresholds per check: SOFT (>= 0.35), REGULAR (>= 0.50, default), HARD (>= 0.70).",
			"AI Forensic Report (includeForensicReport: true) has no separate charge (~1s decision-only vs ~6s with forensic analysis).",
			"Credits are returned when Verifik can't query the main source (4xx, 503, 25s fail-fast timeout); once the check is requested, the credits are charged. Sandbox mode testing is free.",
		];
		const livenessEndpointDoc =
			index.docs.find((d) => d.e === "/v2/document-liveness" && d.m === "POST") || primaryEndpointDoc;
		primaryEndpointDoc = livenessEndpointDoc;
		curlSnippet = buildCurlSnippet(livenessEndpointDoc);
		mcpSnippet = buildMcpSnippet(norm, livenessEndpointDoc);
	} else if (primary) {
		summary = primary.s;
		if (primary.u === "/identity/colombia/") {
			bullets = [
				"Supports Cédula de Ciudadanía (documentType=CC) and Permiso por Protección Temporal (documentType=PPT) against Registraduría Nacional records.",
				"Pass documentNumber as 5–10 digits without spaces or periods; both GET and POST are supported.",
				"Returns full verified name, document status, issuance validity, and certified cryptographic signature.",
			];
		} else if (primary.p && primary.p.length) {
			bullets = [
				`Key parameters: ${primary.p.slice(0, 6).join(", ")}.`,
				...(primary.h && primary.h.length ? [`Sections covered: ${primary.h.slice(0, 3).join(" · ")}.`] : []),
			];
		} else if (primary.h && primary.h.length) {
			bullets = [`Key sections: ${primary.h.slice(0, 4).join(" · ")}.`];
		}
		if (primaryEndpointDoc) {
			curlSnippet = buildCurlSnippet(primaryEndpointDoc);
			mcpSnippet = buildMcpSnippet(norm, primaryEndpointDoc);
		}
	}

	const elapsedMs = Math.max(
		0.2,
		(typeof performance !== "undefined" ? performance.now() : Date.now()) - t0
	);

	return {
		summary,
		bullets,
		primaryEndpointDoc,
		curlSnippet,
		mcpSnippet,
		defaultCodeTab,
		countryChips,
		sources: topDocs,
		elapsedMs: elapsedMs.toFixed(1),
		docCount: index.meta.docCount,
	};
}

function buildHandoffPrompt(question, result) {
	const lines = [
		`Help me integrate Verifik for this question: "${question}"`,
		"",
		"Use these official Verifik documentation references:",
	];
	for (const src of (result.sources || []).slice(0, 4)) {
		const epPart = src.e ? ` (${src.m || "GET"} ${API_BASE}${src.e})` : "";
		lines.push(`- ${src.t}${epPart}: ${SITE_URL}${src.u}`);
	}
	lines.push(`- Root Agent Skill: ${SITE_URL}/skill.md`);
	if (result.primaryEndpointDoc?.e) {
		lines.push(
			"",
			`Primary Endpoint: ${result.primaryEndpointDoc.m || "GET"} ${API_BASE}${result.primaryEndpointDoc.e}`
		);
		if (result.primaryEndpointDoc.p?.length) {
			lines.push(`Parameters: ${result.primaryEndpointDoc.p.join(", ")}`);
		}
	}
	lines.push(
		"",
		"Rules: Use Authorization: Bearer $VERIFIK_TOKEN server-side only. If using Verifik MCP, call verifik_list_catalog and verifik_get_feature (0 credits) before any live paid lookup."
	);
	return lines.join("\n");
}

async function streamRemoteAnswer(endpoint, query, locale, sources, signal, onChunk) {
	const res = await fetch(endpoint, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			query,
			locale,
			context: (sources || []).map((s) => ({
				title: s.t,
				url: `${SITE_URL}${s.u}`,
				endpoint: s.e ? `${s.m || "GET"} ${s.e}` : undefined,
				summary: s.s,
			})),
		}),
		signal,
	});

	if (!res.ok || !res.body) {
		throw new Error(`HTTP ${res.status}`);
	}

	const reader = res.body.getReader();
	const decoder = new TextDecoder();
	let buffer = "";

	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		const chunk = decoder.decode(value, { stream: true });

		// Support both SSE ("data: ...") and plain streamed text
		if (chunk.includes("data:")) {
			buffer += chunk;
			const parts = buffer.split("\n");
			buffer = parts.pop() || "";
			for (const line of parts) {
				const trimmed = line.trim();
				if (!trimmed.startsWith("data:")) continue;
				const payload = trimmed.slice(5).trim();
				if (!payload || payload === "[DONE]") continue;
				try {
					const parsed = JSON.parse(payload);
					const delta = parsed.delta || parsed.text || parsed.content || parsed.choices?.[0]?.delta?.content || "";
					if (delta) onChunk(delta);
				} catch {
					onChunk(payload);
				}
			}
		} else {
			onChunk(chunk);
		}
	}
}

function AnswerTurn({ turn, labels, localePrefix, onNavigate }) {
	const { question, result, streamedText, isStreaming, onStopStream } = turn;
	const [activeTab, setActiveTab] = useState(result.defaultCodeTab || "curl");
	const [copiedKey, setCopiedKey] = useState(null);
	const timerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (timerRef.current) clearTimeout(timerRef.current);
		};
	}, []);

	const copyText = useCallback((key, text) => {
		if (!text || typeof navigator === "undefined" || !navigator.clipboard) return;
		navigator.clipboard.writeText(text).then(() => {
			setCopiedKey(key);
			if (timerRef.current) clearTimeout(timerRef.current);
			timerRef.current = setTimeout(() => setCopiedKey(null), 1800);
		}).catch(() => {});
	}, []);

	const hasCurl = Boolean(result.curlSnippet);
	const hasMcp = Boolean(result.mcpSnippet);
	const currentCode = activeTab === "mcp" && hasMcp ? result.mcpSnippet : result.curlSnippet || result.mcpSnippet;
	const handoffPrompt = useMemo(() => buildHandoffPrompt(question, result), [question, result]);
	const claudeUrl = useMemo(
		() => `https://claude.ai/new?q=${encodeURIComponent(handoffPrompt)}`,
		[handoffPrompt]
	);

	const methodClass = result.primaryEndpointDoc?.m
		? styles[`method${result.primaryEndpointDoc.m}`] || styles.methodGET
		: styles.methodGET;

	return (
		<div className={styles.turn}>
			<div className={styles.userBubble}>{question}</div>

			<div className={styles.assistantCard}>
				<div className={styles.assistantMetaRow}>
					<span className={styles.assistantBadge}>
						<Sparkles size={13} aria-hidden="true" />
						{isStreaming ? labels.streamingLabel : labels.groundedLabel}
					</span>
					<span className={styles.timingBadge}>
						{result.elapsedMs} ms · {result.docCount} docs
					</span>
				</div>

				<p className={styles.answerSummary}>
					{streamedText || result.summary || labels.noMatch}
					{isStreaming ? <span className={styles.streamingCursor} aria-hidden="true" /> : null}
				</p>

				{isStreaming && onStopStream ? (
					<div>
						<button type="button" className={styles.handoffBtn} onClick={onStopStream}>
							<Square size={11} aria-hidden="true" />
							{labels.stop}
						</button>
					</div>
				) : null}

				{!streamedText && result.bullets && result.bullets.length > 0 ? (
					<ul className={styles.bulletList}>
						{result.bullets.map((b, i) => (
							<li key={i}>{b}</li>
						))}
					</ul>
				) : null}

				{result.primaryEndpointDoc?.e ? (
					<>
						<div className={styles.endpointBar}>
							<span className={`${styles.methodBadge} ${methodClass}`}>
								{result.primaryEndpointDoc.m || "GET"}
							</span>
							<code className={styles.endpointPath}>
								{result.primaryEndpointDoc.e.startsWith("http")
									? result.primaryEndpointDoc.e
									: `${API_BASE}${result.primaryEndpointDoc.e}`}
							</code>
							<button
								type="button"
								className={styles.iconButton}
								onClick={() =>
									copyText(
										"endpoint",
										result.primaryEndpointDoc.e.startsWith("http")
											? result.primaryEndpointDoc.e
											: `${API_BASE}${result.primaryEndpointDoc.e}`
									)
								}
								aria-label={labels.copy}
							>
								{copiedKey === "endpoint" ? <Check size={13} /> : <Copy size={13} />}
							</button>
						</div>

						{result.primaryEndpointDoc.p && result.primaryEndpointDoc.p.length > 0 ? (
							<div className={styles.paramChips}>
								{result.primaryEndpointDoc.p.slice(0, 6).map((param) => (
									<span key={param} className={styles.paramChip}>
										{param}
									</span>
								))}
							</div>
						) : null}
					</>
				) : null}

				{result.countryChips && result.countryChips.length > 0 ? (
					<div className={styles.countryGrid}>
						{result.countryChips.map((chip) => (
							<Link
								key={`${chip.label}-${chip.href}`}
								to={chip.href}
								className={styles.countryChip}
								onClick={onNavigate}
							>
								<span>{chip.label}</span>
								{chip.count ? <span className={styles.countryChipCount}>{chip.count}</span> : null}
							</Link>
						))}
						<Link to="/smartcheck/" className={styles.countryChip} onClick={onNavigate}>
							<span>{labels.viewAllCoverage} →</span>
						</Link>
					</div>
				) : null}

				{currentCode ? (
					<div className={styles.codeCard}>
						<div className={styles.codeHeader}>
							<div className={styles.codeTabs}>
								{hasCurl ? (
									<button
										type="button"
										className={`${styles.codeTab} ${activeTab === "curl" ? styles.codeTabActive : ""}`}
										onClick={() => setActiveTab("curl")}
									>
										cURL
									</button>
								) : null}
								{hasMcp ? (
									<button
										type="button"
										className={`${styles.codeTab} ${activeTab === "mcp" || !hasCurl ? styles.codeTabActive : ""}`}
										onClick={() => setActiveTab("mcp")}
									>
										MCP
									</button>
								) : null}
							</div>
							<button
								type="button"
								className={styles.copyCodeBtn}
								onClick={() => copyText("code", currentCode)}
							>
								{copiedKey === "code" ? <Check size={12} /> : <Copy size={12} />}
								{copiedKey === "code" ? labels.copied : labels.copy}
							</button>
						</div>
						<pre className={styles.codePre}>
							<code>{currentCode}</code>
						</pre>
					</div>
				) : null}

				{result.sources && result.sources.length > 0 ? (
					<div className={styles.sourcesBlock}>
						<span className={styles.sourcesHeading}>{labels.sourcesLabel}</span>
						<div className={styles.sourceList}>
							{result.sources.map((src) => (
								<Link
									key={src.u}
									to={src.u}
									className={styles.sourceCard}
									onClick={onNavigate}
								>
									<div className={styles.sourceTopRow}>
										<span className={styles.sourceTitle}>{src.t}</span>
										<ArrowRight size={13} className={styles.starterArrow} aria-hidden="true" />
									</div>
									<div className={styles.sourceMetaRow}>
										<span>{src.c}</span>
										{src.e ? (
											<span className={styles.sourceEndpoint}>
												· {src.m || "GET"} {src.e}
											</span>
										) : null}
									</div>
								</Link>
							))}
						</div>
					</div>
				) : null}

				<div className={styles.handoffRow}>
					<a
						href={claudeUrl}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.handoffBtn}
					>
						<ExternalLink size={12} aria-hidden="true" />
						{labels.askClaude}
					</a>
					<button
						type="button"
						className={styles.handoffBtn}
						onClick={() => copyText("cursor", handoffPrompt)}
					>
						{copiedKey === "cursor" ? <Check size={12} /> : <Terminal size={12} />}
						{copiedKey === "cursor" ? labels.copiedCursor : labels.copyCursor}
					</button>
					<Link
						to={`${localePrefix}/ai/mcp/`}
						className={styles.handoffBtn}
						onClick={onNavigate}
					>
						<BookOpen size={12} aria-hidden="true" />
						{labels.openMcp}
					</Link>
				</div>
			</div>
		</div>
	);
}

export default function AskAiDrawer({ open = false, onClose, onOpen }) {
	const location = useLocation();
	const { locale, localePrefix } = resolveDocsLocale(location?.pathname);
	const labels = COPY[locale] || COPY.en;

	const [shortcutHint, setShortcutHint] = useState("⌘I");
	const [query, setQuery] = useState("");
	const [turns, setTurns] = useState([]);
	const [indexState, setIndexState] = useState("idle"); // idle | loading | ready | error

	const inputRef = useRef(null);
	const bodyRef = useRef(null);
	const prevFocusRef = useRef(null);
	const activeAbortRef = useRef(null);

	// Detect non-Mac platform cleanly on client without hydration mismatch
	useEffect(() => {
		if (typeof navigator !== "undefined") {
			const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
			if (!isMac) setShortcutHint("Ctrl+I");
		}
	}, []);

	// Keep the static navbar trigger button label aligned with the active docs locale
	useEffect(() => {
		if (typeof document === "undefined") return;
		const buttons = document.querySelectorAll('[data-verifik-ask-ai="true"]');
		buttons.forEach((btn) => {
			btn.setAttribute("aria-label", `${labels.triggerLabel} (${shortcutHint})`);
			const labelSpan = btn.querySelector("span");
			if (labelSpan) labelSpan.textContent = labels.navTriggerLabel;
		});
	}, [locale, labels, shortcutHint]);

	// Lazy-load knowledge index on first open + focus management + Esc/scroll-lock
	useEffect(() => {
		if (!open) return;

		prevFocusRef.current = typeof document !== "undefined" ? document.activeElement : null;

		if (indexState === "idle") {
			setIndexState("loading");
			loadPreparedIndex()
				.then(() => setIndexState("ready"))
				.catch(() => setIndexState("error"));
		}

		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const focusTimer = setTimeout(() => {
			inputRef.current?.focus();
		}, 40);

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose?.();
			}
		};
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			clearTimeout(focusTimer);
			window.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = prevOverflow;
			if (prevFocusRef.current && typeof prevFocusRef.current.focus === "function") {
				prevFocusRef.current.focus();
			}
		};
	}, [open, indexState, onClose]);

	// Abort any active remote stream on unmount
	useEffect(() => {
		return () => {
			activeAbortRef.current?.abort();
		};
	}, []);

	// Scroll to newest turn
	useEffect(() => {
		if (!open || !bodyRef.current) return;
		bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
	}, [turns, open]);

	const handleOpenTrigger = useCallback(() => {
		if (typeof onOpen === "function") {
			onOpen();
		} else if (typeof window !== "undefined") {
			window.dispatchEvent(new CustomEvent("verifik:open-ask-ai"));
		}
	}, [onOpen]);

	const runQuery = useCallback(
		async (rawQuestion) => {
			const trimmed = (rawQuestion || "").trim();
			if (!trimmed) return;

			activeAbortRef.current?.abort();
			setQuery("");

			let prepared;
			try {
				prepared = await loadPreparedIndex();
				setIndexState("ready");
			} catch {
				setIndexState("error");
				return;
			}

			const result = scoreAndSynthesize(trimmed, prepared);
			const turnId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

			const remoteEndpoint =
				typeof window !== "undefined" && typeof window.__VERIFIK_AI_ENDPOINT__ === "string"
					? window.__VERIFIK_AI_ENDPOINT__.trim()
					: "";

			if (!remoteEndpoint) {
				setTurns((prev) => [
					...prev,
					{ id: turnId, question: trimmed, result, streamedText: "", isStreaming: false },
				]);
				return;
			}

			const controller = new AbortController();
			activeAbortRef.current = controller;

			setTurns((prev) => [
				...prev,
				{
					id: turnId,
					question: trimmed,
					result,
					streamedText: "",
					isStreaming: true,
					onStopStream: () => controller.abort(),
				},
			]);

			try {
				await streamRemoteAnswer(
					remoteEndpoint,
					trimmed,
					locale,
					result.sources,
					controller.signal,
					(delta) => {
						setTurns((prev) =>
							prev.map((t) =>
								t.id === turnId ? { ...t, streamedText: `${t.streamedText}${delta}` } : t
							)
						);
					}
				);
			} catch {
				// Gracefully retain grounded local synthesis if remote stream fails or aborts
			} finally {
				setTurns((prev) =>
					prev.map((t) => (t.id === turnId ? { ...t, isStreaming: false } : t))
				);
			}
		},
		[locale]
	);

	const handleSubmit = useCallback(
		(event) => {
			event.preventDefault();
			runQuery(query);
		},
		[query, runQuery]
	);

	const handleClear = useCallback(() => {
		activeAbortRef.current?.abort();
		setTurns([]);
		inputRef.current?.focus();
	}, []);

	if (!open) {
		return (
			<button
				type="button"
				className={styles.floatingTrigger}
				onClick={handleOpenTrigger}
				aria-label={`${labels.triggerLabel} (${shortcutHint})`}
			>
				<span className={styles.triggerSparkle} aria-hidden="true">
					<Sparkles size={15} />
				</span>
				<span>{labels.triggerLabel}</span>
				<kbd className={styles.triggerKbd}>{shortcutHint}</kbd>
			</button>
		);
	}

	return (
		<>
			<div
				className={styles.backdrop}
				onClick={() => onClose?.()}
				aria-hidden="true"
			/>
			<aside
				className={styles.drawer}
				role="dialog"
				aria-modal="true"
				aria-label={labels.title}
			>
				<header className={styles.header}>
					<div className={styles.headerTitleGroup}>
						<span className={styles.headerIconBadge} aria-hidden="true">
							<Sparkles size={16} />
						</span>
						<div>
							<h2 className={styles.headerTitle}>{labels.title}</h2>
							<p className={styles.headerSubtitle}>{labels.subtitle}</p>
						</div>
					</div>
					<div className={styles.headerActions}>
						{turns.length > 0 ? (
							<button
								type="button"
								className={styles.iconButton}
								onClick={handleClear}
								title={labels.clear}
							>
								<Trash2 size={14} aria-hidden="true" />
								<span>{labels.clear}</span>
							</button>
						) : null}
						<button
							type="button"
							className={styles.iconButton}
							onClick={() => onClose?.()}
							aria-label={labels.close}
							title={`${labels.close} (Esc)`}
						>
							<X size={16} />
						</button>
					</div>
				</header>

				<div className={styles.body} ref={bodyRef}>
					{turns.length === 0 ? (
						<>
							<div className={styles.welcomeCard}>
								<h3 className={styles.welcomeTitle}>{labels.welcomeTitle}</h3>
								<p className={styles.welcomeText}>{labels.welcomeText}</p>
							</div>
							<div>
								<div className={styles.starterSectionLabel}>{labels.startersLabel}</div>
								<div className={styles.starterGrid}>
									{labels.starters.map((prompt) => (
										<button
											key={prompt}
											type="button"
											className={styles.starterButton}
											onClick={() => runQuery(prompt)}
										>
											<span>{prompt}</span>
											<ArrowRight size={14} className={styles.starterArrow} aria-hidden="true" />
										</button>
									))}
								</div>
							</div>
						</>
					) : (
						turns.map((turn) => (
							<AnswerTurn
								key={turn.id}
								turn={turn}
								labels={labels}
								localePrefix={localePrefix}
								onNavigate={() => onClose?.()}
							/>
						))
					)}
				</div>

				<footer className={styles.footer}>
					<form className={styles.form} onSubmit={handleSubmit}>
						<input
							ref={inputRef}
							type="text"
							className={styles.input}
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder={labels.placeholder}
							aria-label={labels.placeholder}
							autoComplete="off"
						/>
						<button
							type="submit"
							className={styles.submitBtn}
							disabled={!query.trim()}
							aria-label={labels.send}
						>
							<Send size={14} />
						</button>
					</form>
					<div className={styles.footerHint}>
						<span>{labels.footerNote}</span>
						<span className={styles.footerLinks}>
							<Link
								to={`${localePrefix}/ai/skills/`}
								className={styles.footerLink}
								onClick={() => onClose?.()}
							>
								skill.md
							</Link>
							<Link
								to={`${localePrefix}/ai/mcp/`}
								className={styles.footerLink}
								onClick={() => onClose?.()}
							>
								MCP
							</Link>
							<a
								href="https://ai.verifik.co/settings/api-key"
								target="_blank"
								rel="noopener noreferrer"
								className={styles.footerLink}
							>
								API Keys
							</a>
						</span>
					</div>
				</footer>
			</aside>
		</>
	);
}
