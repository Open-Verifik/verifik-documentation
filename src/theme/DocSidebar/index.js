import React, { useMemo } from "react";
import OriginalDocSidebar from "@theme-original/DocSidebar";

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

const LOCALE_FROM_PATH = {
	"/verifik-es/": "es",
	"/verifik-fr/": "fr",
	"/verifik-pt/": "pt",
	"/verifik-ko/": "ko",
	"/verifik-ja/": "ja",
	"/verifik-zh/": "zh-CN",
};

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

function localeForPath(pathname) {
	return Object.entries(LOCALE_FROM_PATH).find(([prefix]) =>
		pathname.startsWith(prefix)
	)?.[1] || "en";
}

function normalizePath(pathname) {
	if (!pathname) return "/";
	const path = pathname.split("?")[0].split("#")[0];
	return path.endsWith("/") ? path : `${path}/`;
}

function itemHref(item) {
	return normalizePath(item?.href || "");
}

function containsPath(item, pathname) {
	const target = normalizePath(pathname);
	const href = itemHref(item);
	if (item.type === "link" && href === target) return true;
	if (item.type === "category") {
		return href === target || (item.items || []).some((child) => containsPath(child, target));
	}
	return false;
}

function directSharedItems(sidebar) {
	return sidebar.filter(
		(item) =>
			item.type !== "category"
	);
}

function activeRootCategory(sidebar, pathname) {
	return sidebar.find((item) => item.type === "category" && containsPath(item, pathname));
}

function activeChildCategory(root, pathname) {
	return (root?.items || []).find(
		(item) => item.type === "category" && containsPath(item, pathname)
	);
}

function flagForLabel(label = "") {
	const match = label.match(/(🇦🇷|🇦🇺|🇧🇪|🇧🇾|🇧🇴|🇧🇷|🇨🇦|🇨🇱|🇨🇴|🇨🇷|🇨🇺|🇨🇿|🇩🇰|🇩🇴|🇪🇨|🇸🇻|🇪🇪|🇪🇺|🇫🇮|🇫🇷|🇩🇪|🇬🇹|🇭🇳|🇮🇸|🇮🇱|🇮🇳|🇯🇵|🇱🇻|🇱🇹|🇲🇽|🇳🇱|🇳🇿|🇳🇮|🇳🇴|🇵🇦|🇵🇾|🇵🇪|🇵🇱|🇵🇹|🇵🇷|🇷🇴|🇸🇬|🇸🇰|🇰🇷|🇪🇸|🇸🇪|🇨🇭|🇹🇼|🇹🇹|🇬🇧|🇺🇸|🇺🇾|🇻🇪)/);
	return match?.[1] || null;
}

function normalizeCountryText(value = "") {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLocaleLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim();
}

const DISPLAY_NAME_LOCALES = ["en", "es", "fr", "pt", "ko", "ja", "zh-CN"];
const COUNTRY_TEXT_ALIASES = new Map();

for (const locale of DISPLAY_NAME_LOCALES) {
	let names;
	try {
		names = new Intl.DisplayNames([locale], { type: "region" });
	} catch {
		continue;
	}
	for (const [flag, iso] of Object.entries(ISO_BY_FLAG)) {
		const value = names.of(iso);
		if (value) COUNTRY_TEXT_ALIASES.set(normalizeCountryText(value), flag);
	}
}

function flagForItem(item) {
	const direct = flagForLabel(item?.label);
	if (direct) return direct;

	const label = normalizeCountryText(item?.label);
	for (const [name, flag] of COUNTRY_TEXT_ALIASES) {
		if (label === name || label.startsWith(`${name} `)) return flag;
	}

	const href = normalizePath(item?.href).toLocaleLowerCase();
	for (const [flag, iso] of Object.entries(ISO_BY_FLAG)) {
		const names = [...COUNTRY_TEXT_ALIASES.entries()]
			.filter(([, candidate]) => candidate === flag)
			.map(([name]) => name);
		if (names.some((name) => href.includes(`/${name.replaceAll(" ", "-")}/`) || href.includes(`${name.replaceAll(" ", "-")}-`))) {
			return flag;
		}
	}
	if (item?.label?.startsWith("🌐")) return "🌐";
	if (item?.label?.startsWith("LATAM")) return "🌎";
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

	const hrefs = [];
	const collect = (item) => {
		if (item?.href) hrefs.push(item.href);
		for (const child of item?.items || []) collect(child);
	};
	collect(category);
	const scores = [
		["voting", hrefs.filter((href) => /voting-records|\/voting|\/votacion|epic-eci/.test(href)).length],
		["health", hrefs.filter((href) => /\/health|salud|health-worker|medical-professional|rethus|adres|affiliations/.test(href)).length],
		["background", hrefs.filter((href) => /background-check|antecedentes|background|watchlist|sanction/.test(href)).length],
		["driver", hrefs.filter((href) => /driver-validation|driver-license|conducir|permiso-conducir/.test(href)).length],
		["vehicle", hrefs.filter((href) => /vehicle-validation|validacion-de-vehiculo|vehiculo|vehicle/.test(href)).length],
		["business", hrefs.filter((href) => /business-validation|validacion-empresarial|empresas|company/.test(href)).length],
		["identity", hrefs.filter((href) => /identity|identidad|identite/.test(href)).length],
	].sort((a, b) => b[1] - a[1]);

	return scores[0][1] > 0 ? scores[0][0] : "identity";
}

function endpointLabel(label, locale, flag) {
	const withoutFlag = label.replace(flag, "").trim();
	const parts = withoutFlag.split(/\s+(?:—|–|-)\s+/);
	const suffix = parts.length > 1 ? parts.slice(1).join(" ").trim() : withoutFlag;

	const exact = {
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

	for (const [acronym, translations] of Object.entries(exact)) {
		if (suffix === acronym || suffix.endsWith(` ${acronym}`) || suffix.startsWith(`${acronym} `)) {
			return translations[locale] || translations.en || suffix;
		}
	}

	return suffix;
}

function countryName(flag, locale) {
	if (flag === "🌐") {
		return {
			es: "Global",
			fr: "Monde",
			pt: "Global",
			ko: "전 세계",
			ja: "グローバル",
			"zh-CN": "全球",
		}[locale] || "Global";
	}
	if (flag === "🌎") return "LATAM";
	const iso = ISO_BY_FLAG[flag];
	if (flag === "🇪🇺") {
		return {
			es: "Unión Europea",
			fr: "Union européenne",
			pt: "União Europeia",
			ko: "유럽 연합",
			ja: "欧州連合",
			"zh-CN": "欧盟",
		}[locale] || "European Union";
	}
	if (!iso) return "Global";
	try {
		return new Intl.DisplayNames([locale], { type: "region" }).of(iso);
	} catch {
		return iso;
	}
}

function driverEndpointLabel(item, locale, fallback) {
	const href = normalizePath(item?.href).toLocaleLowerCase();
	const text = locale === "es"
		? {
			premium: "RUNT Premium",
			basic: "RUNT Básico",
			florida: "Florida",
			kansas: "Kansas",
			ontario: "Ontario",
			block: "Estado / bloqueo de licencia",
		}
		: locale === "fr"
			? {
				premium: "RUNT Premium",
				basic: "RUNT Basique",
				florida: "Floride",
				kansas: "Kansas",
				ontario: "Ontario",
				block: "Statut / blocage du permis",
			}
			: locale === "pt"
				? {
					premium: "RUNT Premium",
					basic: "RUNT Básico",
					florida: "Flórida",
					kansas: "Kansas",
					ontario: "Ontário",
					block: "Situação / bloqueio da habilitação",
				}
				: locale === "ko"
					? {
						premium: "RUNT Premium",
						basic: "RUNT Basic",
						florida: "플로리다",
						kansas: "캔자스",
						ontario: "온타리오",
						block: "면허 상태 / 정지",
					}
					: locale === "ja"
						? {
							premium: "RUNT Premium",
							basic: "RUNT Basic",
							florida: "フロリダ",
							kansas: "カンザス",
							ontario: "オンタリオ",
							block: "免許状態 / 停止",
						}
						: locale === "zh-CN"
							? {
								premium: "RUNT Premium",
								basic: "RUNT Basic",
								florida: "佛罗里达",
								kansas: "堪萨斯",
								ontario: "安大略",
								block: "驾照状态 / 冻结",
							}
							: {
								premium: "RUNT Premium",
								basic: "RUNT Basic",
								florida: "Florida",
								kansas: "Kansas",
								ontario: "Ontario",
								block: "License status / block",
							};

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
		return endpointLabel(entry.label, locale, flag);
	}
	return fallback;
}

function groupCountries(category, pathname) {
	if (!category || category.type !== "category") return category;
	const direct = category.items || [];
	const locale = localeForPath(pathname);
	const countryCandidates = direct.filter(
		(item) =>
			(item.type === "link" || item.type === "category") &&
			flagForItem(item)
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
						className: "sidebar-country-group",
						collapsed: true,
						items: (child.items || []).map((entry, index) => ({
							...entry,
							label: childEndpointLabel(
								kind,
								entry,
								locale,
								flag,
								index === 0 ? primary : endpointLabel(entry.label, locale, flag)
							),
						})),
					}
					: child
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
				group.items.length === 0 ? primary : endpointLabel(child.label, locale, flag)
			),
		});
		grouped.set(flag, group);
	}

	const countryItems = [...grouped.values()]
		.map((group) =>
			group.items.length === 1
				? { ...group.items[0], label: group.label }
				: { ...group, href: group.items[0].href }
		)
		.sort((a, b) => a.label.localeCompare(b.label, locale));

	return { ...category, items: [...other, ...countryItems] };
}

function scopeSidebar(sidebar, pathname) {
	const root = activeRootCategory(sidebar, pathname);
	if (!root) return sidebar.map((item) => groupCountries(item, pathname));

	const child = activeChildCategory(root, pathname);
	const scopedRoot = child
		? {
			...root,
			collapsed: false,
			items: [{ ...child, collapsed: false }],
		}
		: {
			...groupCountries(root, pathname),
			collapsed: false,
		};

	const globals = directSharedItems(sidebar);
	const hasAi = globals.some((item) => /AI|MCP|IA/i.test(item.label || "") || /\/ai\/mcp/i.test(item.href || ""));
	if (hasAi) return [...globals, scopedRoot];

	const locale = localeForPath(pathname);
	const prefix = Object.entries(LOCALE_FROM_PATH).find(([, value]) => value === locale)?.[0] || "/";
	const aiHref = prefix === "/" ? "/ai/mcp/" : `${prefix}ai/mcp/`;
	const aiLink = {
		type: "link",
		label: locale === "es" ? "IA y MCP" : "AI & MCP",
		href: aiHref,
	};

	return [...globals, aiLink, scopedRoot];
}

export default function DocSidebar(props) {
	const scopedSidebar = useMemo(
		() => scopeSidebar(props.sidebar, props.path),
		[props.sidebar, props.path]
	);
	return <OriginalDocSidebar {...props} sidebar={scopedSidebar} />;
}
