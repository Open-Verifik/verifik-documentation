import React, { useEffect, useMemo } from "react";
import OriginalDocSidebar from "@theme-original/DocSidebar";
import endpointMethodsData from "@site/src/data/endpoint-methods.json";

const ISO_BY_FLAG = {
	"🇦🇷": "AR",
	"🇦🇺": "AU",
	"🇧🇪": "BE",
	"🇧🇾": "BY",
	"🇧🇴": "BO",
	"🇧🇷": "BR",
	"🇨🇦": "CA",
	"🇨🇱": "CL",
	"🇨🇴": "CO",
	"🇨🇷": "CR",
	"🇨🇺": "CU",
	"🇨🇿": "CZ",
	"🇩🇰": "DK",
	"🇩🇴": "DO",
	"🇪🇨": "EC",
	"🇸🇻": "SV",
	"🇪🇪": "EE",
	"🇪🇺": "EU",
	"🇫🇮": "FI",
	"🇫🇷": "FR",
	"🇩🇪": "DE",
	"🇬🇹": "GT",
	"🇭🇳": "HN",
	"🇮🇸": "IS",
	"🇮🇱": "IL",
	"🇮🇳": "IN",
	"🇯🇵": "JP",
	"🇱🇻": "LV",
	"🇱🇹": "LT",
	"🇲🇽": "MX",
	"🇳🇱": "NL",
	"🇳🇿": "NZ",
	"🇳🇮": "NI",
	"🇳🇴": "NO",
	"🇵🇦": "PA",
	"🇵🇾": "PY",
	"🇵🇪": "PE",
	"🇵🇱": "PL",
	"🇵🇹": "PT",
	"🇵🇷": "PR",
	"🇷🇴": "RO",
	"🇸🇬": "SG",
	"🇸🇰": "SK",
	"🇰🇷": "KR",
	"🇪🇸": "ES",
	"🇸🇪": "SE",
	"🇨🇭": "CH",
	"🇹🇼": "TW",
	"🇹🇹": "TT",
	"🇬🇧": "GB",
	"🇺🇸": "US",
	"🇺🇾": "UY",
	"🇻🇪": "VE",
};

const FLAG_REGEX =
	/(🇦🇷|🇦🇺|🇧🇪|🇧🇾|🇧🇴|🇧🇷|🇨🇦|🇨🇱|🇨🇴|🇨🇷|🇨🇺|🇨🇿|🇩🇰|🇩🇴|🇪🇨|🇸🇻|🇪🇪|🇪🇺|🇫🇮|🇫🇷|🇩🇪|🇬🇹|🇭🇳|🇮🇸|🇮🇱|🇮🇳|🇯🇵|🇱🇻|🇱🇹|🇲🇽|🇳🇱|🇳🇿|🇳🇮|🇳🇴|🇵🇦|🇵🇾|🇵🇪|🇵🇱|🇵🇹|🇵🇷|🇷🇴|🇸🇬|🇸🇰|🇰🇷|🇪🇸|🇸🇪|🇨🇭|🇹🇼|🇹🇹|🇬🇧|🇺🇸|🇺🇾|🇻🇪)/;

const LOCALE_PREFIX_ENTRIES = [
	["/verifik-es/", "es"],
	["/verifik-fr/", "fr"],
	["/verifik-pt/", "pt"],
	["/verifik-ko/", "ko"],
	["/verifik-ja/", "ja"],
	["/verifik-zh/", "zh-CN"],
];

const DISPLAY_NAME_LOCALES = ["en", "es", "fr", "pt", "ko", "ja", "zh-CN"];

const PRIMARY_LABELS = {
	identity: {
		en: "National ID lookup",
		es: "Consulta de documento nacional",
		fr: "Recherche d'identité nationale",
		pt: "Consulta de documento nacional",
		ko: "국민 신분 조회",
		ja: "国民ID照会",
		"zh-CN": "国民身份证查询",
	},
	business: {
		en: "Company registry lookup",
		es: "Consulta del registro mercantil",
		fr: "Recherche au registre des sociétés",
		pt: "Consulta do registro empresarial",
		ko: "기업 등록 조회",
		ja: "企業登記照会",
		"zh-CN": "企业登记查询",
	},
	vehicle: {
		en: "Vehicle information",
		es: "Información del vehículo",
		fr: "Informations du véhicule",
		pt: "Informações do veículo",
		ko: "차량 정보",
		ja: "車両情報",
		"zh-CN": "车辆信息",
	},
	driver: {
		en: "Driver license",
		es: "Licencia de conducción",
		fr: "Permis de conduire",
		pt: "Carteira de habilitação",
		ko: "운전면허",
		ja: "運転免許証",
		"zh-CN": "驾驶证",
	},
	background: {
		en: "Country screening overview",
		es: "Resumen de antecedentes",
		fr: "Vue d'ensemble des contrôles",
		pt: "Visão geral de verificações",
		ko: "배경 조사 개요",
		ja: "身元調査概要",
		"zh-CN": "背景调查概览",
	},
	voting: {
		en: "Voting information",
		es: "Información electoral",
		fr: "Informations électorales",
		pt: "Informações eleitorais",
		ko: "선거 정보",
		ja: "選挙情報",
		"zh-CN": "选举信息",
	},
	health: {
		en: "Health verification",
		es: "Verificación de salud",
		fr: "Vérification santé",
		pt: "Verificação de saúde",
		ko: "보건 검증",
		ja: "医療検証",
		"zh-CN": "医疗验证",
	},
};

const POLITICALLY_EXPOSED_LABELS = {
	en: "Politically Exposed Persons (PEP)",
	es: "Personas Expuestas Políticamente (PEP)",
	fr: "Personnes politiquement exposées (PEP)",
	pt: "Pessoas politicamente expostas (PEP)",
	ko: "정치적 주요 인물 (PEP)",
	ja: "重要な公的地位を有する者 (PEP)",
	"zh-CN": "政治公众人物 (PEP)",
};

const EXACT_ACRONYM_LABELS = {
	CE: {
		es: "Documento de residente extranjero (CE)",
		fr: "Carte de résident étranger (CE)",
		pt: "Documento de residente estrangeiro (CE)",
		ko: "외국인 체류 신분증 (CE)",
		ja: "外国人在留ID (CE)",
		"zh-CN": "外国居民身份证 (CE)",
	},
	PEP: {
		es: "Permiso Especial de Permanencia (PEP)",
		fr: "Permis de séjour spécial (PEP)",
		pt: "Permissão Especial de Permanência (PEP)",
		ko: "특별 체류 허가 (PEP)",
		ja: "特別滞在許可 (PEP)",
		"zh-CN": "特别居留许可 (PEP)",
	},
	PPT: {
		es: "Permiso por Protección Temporal (PPT)",
		fr: "Permis de protection temporaire (PPT)",
		pt: "Permissão de Proteção Temporária (PPT)",
		ko: "임시 보호 허가 (PPT)",
		ja: "一時保護許可 (PPT)",
		"zh-CN": "临时保护许可 (PPT)",
	},
};

const GLOBAL_COUNTRY_LABELS = {
	es: "Global",
	fr: "Monde",
	pt: "Global",
	ko: "전 세계",
	ja: "グローバル",
	"zh-CN": "全球",
};

const EU_COUNTRY_LABELS = {
	es: "Unión Europea",
	fr: "Union européenne",
	pt: "União Europeia",
	ko: "유럽 연합",
	ja: "欧州連合",
	"zh-CN": "欧盟",
};

const DRIVER_LABELS_BY_LOCALE = {
	es: {
		premium: "RUNT Premium",
		basic: "RUNT Básico",
		florida: "Florida",
		kansas: "Kansas",
		ontario: "Ontario",
		block: "Estado / bloqueo de licencia",
	},
	fr: {
		premium: "RUNT Premium",
		basic: "RUNT Basique",
		florida: "Floride",
		kansas: "Kansas",
		ontario: "Ontario",
		block: "Statut / blocage du permis",
	},
	pt: {
		premium: "RUNT Premium",
		basic: "RUNT Básico",
		florida: "Flórida",
		kansas: "Kansas",
		ontario: "Ontário",
		block: "Situação / bloqueio da habilitação",
	},
	ko: {
		premium: "RUNT Premium",
		basic: "RUNT Basic",
		florida: "플로리다",
		kansas: "캔자스",
		ontario: "온타리오",
		block: "면허 상태 / 정지",
	},
	ja: {
		premium: "RUNT Premium",
		basic: "RUNT Basic",
		florida: "フロリダ",
		kansas: "カンザス",
		ontario: "オンタリオ",
		block: "免許状態 / 停止",
	},
	"zh-CN": {
		premium: "RUNT Premium",
		basic: "RUNT Basic",
		florida: "佛罗里达",
		kansas: "堪萨斯",
		ontario: "安大略",
		block: "驾照状态 / 冻结",
	},
	en: {
		premium: "RUNT Premium",
		basic: "RUNT Basic",
		florida: "Florida",
		kansas: "Kansas",
		ontario: "Ontario",
		block: "License status / block",
	},
};

const ANCHOR_LABELS = {
	apiRef: {
		en: "API Reference",
		es: "Referencia API",
		fr: "Référence API",
		pt: "Referência API",
		ko: "API 레퍼런스",
		ja: "API リファレンス",
		"zh-CN": "API 参考",
	},
	console: { en: "Smart-Agent" },
	openapi: { en: "OpenAPI Spec" },
	mcp: {
		en: "MCP Server",
		es: "Servidor MCP",
		fr: "Serveur MCP",
		pt: "Servidor MCP",
		ko: "MCP 서버",
		ja: "MCP サーバー",
		"zh-CN": "MCP 服务器",
	},
	skills: {
		en: "Agent Skills",
		es: "Skills IA",
		fr: "Skills Agent",
		pt: "Skills IA",
		ko: "에이전트 스킬",
		ja: "Agent スキル",
		"zh-CN": "Agent 技能",
	},
	llms: { en: "llms.txt" },
};

const PREFIX_BY_LOCALE = new Map(LOCALE_PREFIX_ENTRIES.map(([prefix, loc]) => [loc, prefix]));

function normalizeCountryText(value = "") {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLocaleLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim();
}

// Precomputed O(1) lookup tables (js-index-maps)
const DISPLAY_NAMES_BY_LOCALE = new Map();
const COUNTRY_EXACT_LABEL_MAP = new Map();
const COUNTRY_FIRST_WORD_MAP = new Map();
const COUNTRY_SLUG_MAP = new Map();

for (const locale of DISPLAY_NAME_LOCALES) {
	let names;
	try {
		names = new Intl.DisplayNames([locale], { type: "region" });
		DISPLAY_NAMES_BY_LOCALE.set(locale, names);
	} catch {
		continue;
	}
	for (const [flag, iso] of Object.entries(ISO_BY_FLAG)) {
		const value = names.of(iso);
		if (!value) continue;
		const normalized = normalizeCountryText(value);
		if (!normalized) continue;

		if (!COUNTRY_EXACT_LABEL_MAP.has(normalized)) {
			COUNTRY_EXACT_LABEL_MAP.set(normalized, flag);
		}

		const firstWord = normalized.split(" ")[0];
		if (firstWord) {
			let bucket = COUNTRY_FIRST_WORD_MAP.get(firstWord);
			if (!bucket) {
				bucket = [];
				COUNTRY_FIRST_WORD_MAP.set(firstWord, bucket);
			}
			if (!bucket.some(([existing]) => existing === normalized)) {
				bucket.push([normalized, flag]);
			}
		}

		const slug = normalized.replaceAll(" ", "-");
		if (slug.length >= 4 && !COUNTRY_SLUG_MAP.has(slug)) {
			COUNTRY_SLUG_MAP.set(slug, flag);
		}
	}
}

// Sort prefix buckets longest-first so multi-word country names win
for (const bucket of COUNTRY_FIRST_WORD_MAP.values()) {
	bucket.sort((a, b) => b[0].length - a[0].length);
}

// Common extra English/Spanish slug aliases
COUNTRY_SLUG_MAP.set("usa", "🇺🇸");
COUNTRY_SLUG_MAP.set("us", "🇺🇸");
COUNTRY_SLUG_MAP.set("uk", "🇬🇧");
COUNTRY_SLUG_MAP.set("colombian", "🇨🇴");
COUNTRY_SLUG_MAP.set("mexican", "🇲🇽");
COUNTRY_SLUG_MAP.set("peruvian", "🇵🇪");
COUNTRY_SLUG_MAP.set("brazilian", "🇧🇷");
COUNTRY_SLUG_MAP.set("chilean", "🇨🇱");
COUNTRY_SLUG_MAP.set("argentine", "🇦🇷");

function localeForPath(pathname = "") {
	for (const [prefix, locale] of LOCALE_PREFIX_ENTRIES) {
		if (pathname.startsWith(prefix)) return locale;
	}
	return "en";
}

function normalizePath(pathname) {
	if (!pathname) return "/";
	const path = pathname.split("?")[0].split("#")[0];
	return path.endsWith("/") ? path : `${path}/`;
}

function itemHref(item) {
	return normalizePath(item?.href || "");
}

function flagForLabel(label = "") {
	const match = label.match(FLAG_REGEX);
	return match?.[1] || null;
}

/**
 * O(1) average-case country flag resolver using precomputed module-level Maps.
 */
function flagForItem(item) {
	const rawLabel = item?.label || "";
	const direct = flagForLabel(rawLabel);
	if (direct) return direct;

	if (rawLabel.startsWith("🌐")) return "🌐";
	if (rawLabel.startsWith("LATAM")) return "🌎";

	const label = normalizeCountryText(rawLabel);
	if (label) {
		const exact = COUNTRY_EXACT_LABEL_MAP.get(label);
		if (exact) return exact;

		const firstWord = label.split(" ")[0];
		const candidates = COUNTRY_FIRST_WORD_MAP.get(firstWord);
		if (candidates) {
			for (const [name, flag] of candidates) {
				if (label === name || label.startsWith(`${name} `)) {
					return flag;
				}
			}
		}
	}

	const rawHref = item?.href;
	if (rawHref) {
		const segments = normalizePath(rawHref).toLocaleLowerCase().split("/").filter(Boolean);
		for (let i = 0; i < segments.length; i += 1) {
			const seg = segments[i];
			const exactSlug = COUNTRY_SLUG_MAP.get(seg);
			if (exactSlug) return exactSlug;

			const parts = seg.split("-");
			if (parts.length > 1) {
				const single = COUNTRY_SLUG_MAP.get(parts[0]);
				if (single) return single;
				const pair = COUNTRY_SLUG_MAP.get(`${parts[0]}-${parts[1]}`);
				if (pair) return pair;
				if (parts.length > 2) {
					const triple = COUNTRY_SLUG_MAP.get(`${parts[0]}-${parts[1]}-${parts[2]}`);
					if (triple) return triple;
				}
			}
		}
	}

	return null;
}

function categoryKind(category) {
	const ownHref = itemHref(category);
	if (/voting-records|\/voting|\/votacion|epic-eci/.test(ownHref)) return "voting";
	if (/\/health|salud|health-worker|medical-professional|rethus|adres|affiliations/.test(ownHref)) return "health";
	if (/background-check|antecedentes|background|watchlist|sanction/.test(ownHref)) return "background";
	if (/driver-validation|driver-license|conducir|permiso-conducir/.test(ownHref)) return "driver";
	if (/vehicle-validation|validacion-de-vehiculo|vehiculo|vehicle/.test(ownHref)) return "vehicle";
	if (/business-validation|validacion-empresarial|empresas|company/.test(ownHref)) return "business";
	if (/identity|identidad|identite/.test(ownHref)) return "identity";

	const counts = {
		voting: 0,
		health: 0,
		background: 0,
		driver: 0,
		vehicle: 0,
		business: 0,
		identity: 0,
	};

	const collect = (node) => {
		const href = node?.href || "";
		if (href) {
			if (/voting-records|\/voting|\/votacion|epic-eci/.test(href)) counts.voting += 1;
			if (/\/health|salud|health-worker|medical-professional|rethus|adres|affiliations/.test(href)) counts.health += 1;
			if (/background-check|antecedentes|background|watchlist|sanction/.test(href)) counts.background += 1;
			if (/driver-validation|driver-license|conducir|permiso-conducir/.test(href)) counts.driver += 1;
			if (/vehicle-validation|validacion-de-vehiculo|vehiculo|vehicle/.test(href)) counts.vehicle += 1;
			if (/business-validation|validacion-empresarial|empresas|company/.test(href)) counts.business += 1;
			if (/identity|identidad|identite/.test(href)) counts.identity += 1;
		}
		for (const child of node?.items || []) collect(child);
	};
	collect(category);

	let bestKind = "identity";
	let bestScore = 0;
	for (const [kind, score] of Object.entries(counts)) {
		if (score > bestScore) {
			bestScore = score;
			bestKind = kind;
		}
	}
	return bestKind;
}

function endpointLabel(label, locale, flag, kind) {
	const withoutFlag = label.replace(flag, "").trim();
	const parts = withoutFlag.split(/\s+(?:—|–|-)\s+/);
	const suffix = parts.length > 1 ? parts.slice(1).join(" ").trim() : withoutFlag;

	// In background checks "PEP" means politically exposed persons, not the Colombian stay permit
	if (kind === "background" && suffix === "PEP") {
		return POLITICALLY_EXPOSED_LABELS[locale] || suffix;
	}

	return EXACT_ACRONYM_LABELS[suffix]?.[locale] || suffix;
}

function countryName(flag, locale) {
	if (flag === "🌐") return GLOBAL_COUNTRY_LABELS[locale] || "Global";
	if (flag === "🌎") return "LATAM";
	if (flag === "🇪🇺") return EU_COUNTRY_LABELS[locale] || "European Union";

	const iso = ISO_BY_FLAG[flag];
	if (!iso) return "Global";
	const displayNames = DISPLAY_NAMES_BY_LOCALE.get(locale) || DISPLAY_NAMES_BY_LOCALE.get("en");
	return displayNames ? displayNames.of(iso) || iso : iso;
}

function driverEndpointLabel(item, locale, fallback) {
	const href = normalizePath(item?.href).toLocaleLowerCase();
	const text = DRIVER_LABELS_BY_LOCALE[locale] || DRIVER_LABELS_BY_LOCALE.en;

	if (href.includes("runt-drivers-license-basic") || href.includes("licencia-conducir-runt-basico")) return text.basic;
	if (href.includes("runt-drivers-license") || href.includes("licencia-conducir-runt")) return text.premium;
	if (href.includes("florida")) return text.florida;
	if (href.includes("kansas")) return text.kansas;
	if (href.includes("ontario")) return text.ontario;
	if (href.includes("driver-license-block") || href.includes("licencia-bloqueo")) return text.block;
	return fallback;
}

function childEndpointLabel(kind, entry, locale, flag, fallback) {
	if (kind === "driver") return driverEndpointLabel(entry, locale, fallback);
	if (kind === "background" || kind === "voting" || kind === "health") {
		return endpointLabel(entry.label, locale, flag, kind);
	}
	return fallback;
}

// Non-endpoint overview/conceptual doc slugs that should never get an HTTP method badge
const NON_ENDPOINT_SLUG_RE =
	/(overview|guide|the-[a-z-]+-object|supported-events|sla-ans-policy|pricing|scoring-and-forensics|face-image-requirements|humanauthn-vs-ur-codes|sms-and-whatsapp-prices|webhook-integration|kyc-webhooks|fleet-webhooks|reports-webhooks|email-access-example|api-companion|data-retention-overview|mcp-and-ai-agents|headless-api-guide|smart-enroll-self-hosted|endpoint-doc-index|roadmap|privacy-policy|terms-and-conditions|service-level-agreement|billing-policy|enterprise|sandbox|^\/biometrics\/?$|^\/resources\/document-liveness\/?$|^\/resources\/persons\/?$|^\/resources\/collections\/?$|^\/resources\/biometric-validations\/?$|^\/resources\/document-validations\/?$|^\/smart-scan\/?$)/i;

const GUIDE_SLUG_RE =
	/\/(?:services|servicios)\/|(?:pricing|precios|visual-walkthrough|recorrido-visual|new-screens|signer-guide|api-companion|guia-api)\/?$/;

const DELETE_METHOD_RE =
	/(?:^|\/|-)(?:delete|erase|remove|revoke)(?:-|\/|$)|-delete\/?$/i;
const PUT_METHOD_RE =
	/(?:^|\/|-)(?:update|edit|put)(?:-|\/|$)|-update\/?$|(?:^|\/)create-a-name-validation\/?$/i;
const POST_METHOD_RE =
	/(?:^|\/)(?:create-a-|create-an-|run-a-|start-a-|pause-a-|resume-a-|retry-|cancel-a-|append-|clone-a-|generate-|preview-template|introspect-|send-|resend-|sync-|estimate-|validate-a-|validate-an-|api-key-access-|renew-your-token|create-new-token)|(?:^|\/)projects-create\/?$|(?:^|\/)biometrics\/(?:liveness|liveness-score|compare|search|verify-face|face-validation|humanid-(?:encrypt|decrypt|preview)|zero-knowledge-face-proofs-(?:encrypt|decrypt|preview))|(?:^|\/)ocr-engines\/(?:scan-studio|scan-agent|scan-prompt)\/?$|(?:^|\/)communication\/(?:email-otp|sms|whatsapp)/i;
const GET_METHOD_RE =
	/(?:^|\/)(?:list-all-|list-of-|list-|retrieve-|get-|lookup-|download-|account-information)|(?:^|\/)projects-(?:list|show)\/?$|(?:^|\/)resources\/usage\/?$/i;

// Precomputed O(1) slug -> HTTP method map from src/data/endpoint-methods.json
const ENDPOINT_METHOD_MAP = new Map();
if (endpointMethodsData && typeof endpointMethodsData === "object") {
	for (const [rawPath, rawMethod] of Object.entries(endpointMethodsData)) {
		if (!rawPath || typeof rawMethod !== "string") continue;
		const normalizedKey = normalizePath(
			rawPath.startsWith("/") ? rawPath : `/${rawPath}`,
		).toLocaleLowerCase();
		const m = rawMethod.trim().toLowerCase();
		const badgeKey =
			m === "patch"
				? "put"
				: m === "get" || m === "post" || m === "put" || m === "delete"
					? m
					: null;
		if (badgeKey) {
			ENDPOINT_METHOD_MAP.set(normalizedKey, badgeKey);
		}
	}
}

function stripLocalePrefix(normalizedLowerHref) {
	for (const [prefix] of LOCALE_PREFIX_ENTRIES) {
		if (normalizedLowerHref.startsWith(prefix)) {
			return `/${normalizedLowerHref.slice(prefix.length)}`;
		}
	}
	return normalizedLowerHref;
}

function detectHttpMethod(item) {
	if (!item || item.type !== "link" || !item.href) return null;
	const href = normalizePath(item.href).toLocaleLowerCase();

	// Guides and overviews can mention an endpoint without being one
	if (GUIDE_SLUG_RE.test(href)) return null;

	// 1. Exact O(1) lookup from prebuild-generated endpoint-methods.json (EN + all 6 locales)
	const exactMethod =
		ENDPOINT_METHOD_MAP.get(href) || ENDPOINT_METHOD_MAP.get(stripLocalePrefix(href));
	if (exactMethod) return exactMethod;

	// 2. Heuristic fallback for any API route not yet in endpoint-methods.json
	if (NON_ENDPOINT_SLUG_RE.test(href)) return null;

	const isApiArea =
		href.includes("/resources/") ||
		href.includes("/smart-reports/") ||
		href.includes("/check-list/") ||
		href.includes("/biometrics/") ||
		href.includes("/ocr-engines/") ||
		href.includes("/authentication/") ||
		href.includes("/communication/") ||
		href.includes("/clients/account-information");

	if (!isApiArea) return null;

	if (DELETE_METHOD_RE.test(href)) return "delete";
	if (PUT_METHOD_RE.test(href)) return "put";
	if (POST_METHOD_RE.test(href)) return "post";
	if (GET_METHOD_RE.test(href)) return "get";
	return null;
}

function attachMethodBadge(item) {
	if (!item) return item;
	if (item.type === "category") {
		return {
			...item,
			items: (item.items || []).map(attachMethodBadge),
		};
	}
	if (item.type !== "link") return item;

	const method = detectHttpMethod(item);
	if (!method) return item;

	const badgeClass = `sidebar-method-${method}`;
	const nextClass = item.className ? `${item.className} ${badgeClass}` : badgeClass;
	return { ...item, className: nextClass };
}

function groupCountries(category, locale) {
	if (!category || category.type !== "category") return category;
	if (category.className?.includes("sidebar-country-group")) return category;

	const direct = category.items || [];
	const countryCandidates = direct.filter(
		(item) => (item.type === "link" || item.type === "category") && flagForItem(item),
	);
	if (countryCandidates.length < 2) return category;

	const kind = categoryKind(category);
	const primary = PRIMARY_LABELS[kind][locale] || PRIMARY_LABELS[kind].en;
	const grouped = new Map();
	const other = [];

	for (const child of direct) {
		if (child.type !== "link") {
			const flag = flagForItem(child);
			other.push(
				flag
					? {
							...child,
							label: `${flag} ${countryName(flag, locale)}`,
							className: child.className?.includes("sidebar-country-group")
								? child.className
								: child.className
									? `${child.className} sidebar-country-group`
									: "sidebar-country-group",
							collapsed: true,
							items: (child.items || []).map((entry, index) => ({
								...entry,
								label: childEndpointLabel(
									kind,
									entry,
									locale,
									flag,
									index === 0 ? primary : endpointLabel(entry.label, locale, flag, kind),
								),
							})),
						}
					: child,
			);
			continue;
		}
		const flag = flagForItem(child);
		if (!flag) {
			other.push(child);
			continue;
		}

		const group = grouped.get(flag) || {
			type: "category",
			label: `${flag} ${countryName(flag, locale)}`,
			collapsible: true,
			collapsed: true,
			className: "sidebar-country-group",
			items: [],
		};
		group.items.push({
			...child,
			label: childEndpointLabel(
				kind,
				child,
				locale,
				flag,
				group.items.length === 0 ? primary : endpointLabel(child.label, locale, flag, kind),
			),
		});
		grouped.set(flag, group);
	}

	const countryItems = [...grouped.values()]
		.map((group) => {
			if (group.items.length === 1) {
				return { ...group.items[0], label: group.label };
			}
			return {
				...group,
				href: group.items[0].href,
				collapsed: true,
			};
		})
		.sort((a, b) => a.label.localeCompare(b.label, locale));

	return { ...category, items: [...other, ...countryItems] };
}

function buildDeveloperAnchorItem(pathname) {
	const locale = localeForPath(pathname);
	const prefix = PREFIX_BY_LOCALE.get(locale) || "/";
	const apiRefHref = `${prefix}api-reference/overview/`;
	const mcpHref = `${prefix}ai/mcp/`;
	const skillsHref = `${prefix}ai/skills/`;
	const normalized = normalizePath(pathname);

	const anchors = [
		{
			label: ANCHOR_LABELS.apiRef[locale] || ANCHOR_LABELS.apiRef.en,
			href: apiRefHref,
			dot: "",
			active: normalized.includes("/api-reference/"),
			external: false,
		},
		{
			label: ANCHOR_LABELS.console.en,
			href: "https://ai.verifik.co",
			dot: "sidebar-dev-anchors__dot--emerald",
			active: false,
			external: true,
		},
		{
			label: ANCHOR_LABELS.openapi.en,
			href: "/openapi.json",
			dot: "sidebar-dev-anchors__dot--amber",
			active: false,
			external: true,
		},
		{
			label: ANCHOR_LABELS.mcp[locale] || ANCHOR_LABELS.mcp.en,
			href: mcpHref,
			dot: "",
			active: normalized.includes("/ai/mcp/"),
			external: false,
		},
		{
			label: ANCHOR_LABELS.skills[locale] || ANCHOR_LABELS.skills.en,
			href: skillsHref,
			dot: "",
			active: normalized.includes("/ai/skills/"),
			external: false,
		},
		{
			label: ANCHOR_LABELS.llms.en,
			href: "/llms.txt",
			dot: "sidebar-dev-anchors__dot--emerald",
			active: false,
			external: true,
		},
	];

	const linksHtml = anchors
		.map(({ label, href, dot, active, external }) => {
			const cls = active
				? "sidebar-dev-anchors__link sidebar-dev-anchors__link--active"
				: "sidebar-dev-anchors__link";
			const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
			const dotCls = dot ? `sidebar-dev-anchors__dot ${dot}` : "sidebar-dev-anchors__dot";
			return `<a class="${cls}" href="${href}"${attrs}><span class="${dotCls}" aria-hidden="true"></span><span>${label}</span></a>`;
		})
		.join("");

	return {
		type: "html",
		value: `<div class="sidebar-dev-anchors__grid" aria-label="Developer shortcuts">${linksHtml}</div>`,
		className: "sidebar-dev-anchors",
		defaultStyle: false,
	};
}

// WeakMap cache of static grouped + method-badged sidebar trees per (sidebar ref, locale).
// Avoids re-running country grouping and sorting across thousands of SSG pages.
const PREPARED_SIDEBAR_CACHE = new WeakMap();

function prepareCategoryTree(item, locale) {
	if (!item) return item;
	if (item.type !== "category") {
		return attachMethodBadge(item);
	}

	// Synthetic or pre-grouped country buckets must NEVER be re-grouped.
	if (item.className?.includes("sidebar-country-group")) {
		return {
			...item,
			items: (item.items || []).map(attachMethodBadge),
		};
	}

	const grouped = groupCountries(item, locale);
	return {
		...grouped,
		items: (grouped.items || []).map((child) =>
			child?.className?.includes("sidebar-country-group")
				? {
						...child,
						items: (child.items || []).map(attachMethodBadge),
					}
				: prepareCategoryTree(child, locale),
		),
	};
}

function getPreparedSidebar(sidebar, locale) {
	let byLocale = PREPARED_SIDEBAR_CACHE.get(sidebar);
	if (!byLocale) {
		byLocale = new Map();
		PREPARED_SIDEBAR_CACHE.set(sidebar, byLocale);
	}
	let prepared = byLocale.get(locale);
	if (!prepared) {
		prepared = sidebar.map((item) => prepareCategoryTree(item, locale));
		byLocale.set(locale, prepared);
	}
	return prepared;
}

/**
 * Single O(N) bottom-up pass that expands only the active ancestor branch
 * while keeping unrelated top-level categories collapsed and preserving object
 * references for untouched branches.
 */
function applyActiveExpansion(items, targetPath, depth = 0) {
	let anyActive = false;
	let changed = false;

	const nextItems = items.map((item) => {
		if (!item) return item;

		if (item.type === "link") {
			if (itemHref(item) === targetPath) {
				anyActive = true;
			}
			return item;
		}

		if (item.type === "category") {
			const childResult = applyActiveExpansion(item.items || [], targetPath, depth + 1);
			const selfActive = itemHref(item) === targetPath;
			const isActive = selfActive || childResult.hasActive;
			if (isActive) {
				anyActive = true;
			}

			const desiredCollapsed = isActive
				? false
				: depth === 0 && item.collapsible !== false
					? true
					: item.collapsed;

			if (desiredCollapsed !== item.collapsed || childResult.changed) {
				changed = true;
				return {
					...item,
					collapsed: desiredCollapsed,
					items: childResult.items,
				};
			}
		}

		return item;
	});

	return {
		items: changed ? nextItems : items,
		hasActive: anyActive,
		changed,
	};
}

function enhanceSidebar(sidebar, pathname) {
	if (!Array.isArray(sidebar)) return sidebar;
	const locale = localeForPath(pathname);
	const targetPath = normalizePath(pathname);
	const devAnchors = buildDeveloperAnchorItem(pathname);

	// Keep ALL sibling categories visible (no category trap), while grouping countries
	// once per (sidebar, locale), annotating API endpoints with HTTP badges, and
	// expanding only the active ancestor branch.
	const prepared = getPreparedSidebar(sidebar, locale);
	const { items } = applyActiveExpansion(prepared, targetPath, 0);
	return [devAnchors, ...items];
}

function scrollActiveSidebarItemIntoView(menu, behavior) {
	if (!menu) return;

	const activeLink =
		menu.querySelector(".menu__link--active:not(.menu__link--sublist)") ||
		menu.querySelector('.menu__link[aria-current="page"]') ||
		menu.querySelector(".menu__link--active");

	if (!activeLink) return;

	const menuRect = menu.getBoundingClientRect();
	if (menuRect.height <= 0) return;

	const linkRect = activeLink.getBoundingClientRect();
	const topCategory = activeLink.closest(".theme-doc-sidebar-item-category-level-1");

	let targetScrollTop;
	if (topCategory) {
		const catRect = topCategory.getBoundingClientRect();
		const catTopInScroll = catRect.top - menuRect.top + menu.scrollTop;
		const linkBottomFromCat = linkRect.bottom - catRect.top;

		// Frame the active top-level category cleanly near the top (~16px offset)
		// if the active link stays visible within the sidebar viewport; otherwise
		// center the deep active link directly.
		if (linkBottomFromCat + 24 <= menu.clientHeight) {
			targetScrollTop = Math.max(0, catTopInScroll - 16);
		} else {
			const linkTopInScroll = linkRect.top - menuRect.top + menu.scrollTop;
			targetScrollTop = Math.max(
				0,
				linkTopInScroll - menu.clientHeight / 2 + linkRect.height / 2,
			);
		}
	} else {
		const linkTopInScroll = linkRect.top - menuRect.top + menu.scrollTop;
		targetScrollTop = Math.max(0, linkTopInScroll - 64);
	}

	if (Math.abs(menu.scrollTop - targetScrollTop) > 4) {
		menu.scrollTo({ top: targetScrollTop, behavior });
	}
}

export default function DocSidebar(props) {
	const enhancedSidebar = useMemo(
		() => enhanceSidebar(props.sidebar, props.path),
		[props.sidebar, props.path],
	);

	// On route navigation: collapse unrelated top-level categories (while still letting
	// users manually expand any category later) and smoothly scroll the active section
	// or link into view.
	useEffect(() => {
		if (typeof window === "undefined" || typeof document === "undefined") return;

		const prefersReducedMotion =
			window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
		const behavior = prefersReducedMotion ? "auto" : "smooth";

		let settleTimerId = null;
		const rafId = window.requestAnimationFrame(() => {
			const menu = document.querySelector(".theme-doc-sidebar-container .menu");
			if (!menu) return;

			// Auto-collapse unrelated expanded top-level categories so the sidebar
			// immediately focuses on the newly navigated product section.
			const topCategories = menu.querySelectorAll(
				":scope > .menu__list > li.theme-doc-sidebar-item-category-level-1:not(.menu__list-item--collapsed)",
			);
			let collapsedAny = false;
			topCategories.forEach((categoryEl) => {
				const hasActive = Boolean(
					categoryEl.querySelector('.menu__link--active, .menu__link[aria-current="page"]'),
				);
				if (!hasActive) {
					const toggle = categoryEl.querySelector(
						":scope > .menu__list-item-collapsible > .menu__caret, :scope > .menu__list-item-collapsible > .menu__link--sublist-caret",
					);
					if (toggle && typeof toggle.click === "function") {
						toggle.click();
						collapsedAny = true;
					}
				}
			});

			scrollActiveSidebarItemIntoView(menu, behavior);

			// Re-align scroll after Docusaurus <Collapsible> height transitions settle
			settleTimerId = window.setTimeout(
				() => {
					const freshMenu = document.querySelector(".theme-doc-sidebar-container .menu");
					scrollActiveSidebarItemIntoView(freshMenu, behavior);
				},
				collapsedAny ? 260 : 180,
			);
		});

		return () => {
			window.cancelAnimationFrame(rafId);
			if (settleTimerId !== null) {
				window.clearTimeout(settleTimerId);
			}
		};
	}, [props.path]);

	return <OriginalDocSidebar {...props} sidebar={enhancedSidebar} />;
}
