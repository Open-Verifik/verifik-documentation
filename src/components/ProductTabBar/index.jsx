import React, { useMemo } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import clsx from "clsx";
import {
	Rocket,
	Terminal,
	Layers,
	ScanFace,
	Globe,
	PlayCircle,
	Package,
	Cpu,
	Bot,
	History,
} from "lucide-react";
import styles from "./styles.module.css";

const LOCALE_PREFIXES = [
	["/verifik-es/", "es"],
	["/verifik-fr/", "fr"],
	["/verifik-pt/", "pt"],
	["/verifik-ko/", "ko"],
	["/verifik-ja/", "ja"],
	["/verifik-zh/", "zh-CN"],
];

const ALL_NON_EN_LOCALES = new Set(["es", "fr", "pt", "ko", "ja", "zh-CN"]);

const TAB_LABELS = {
	"get-started": {
		en: "Get Started",
		es: "Primeros Pasos",
		fr: "Démarrer",
		pt: "Começar",
		ko: "시작하기",
		ja: "はじめに",
		"zh-CN": "快速开始",
	},
	"api-reference": {
		en: "API Reference",
		es: "Referencia API",
		fr: "Référence API",
		pt: "Referência API",
		ko: "API 레퍼런스",
		ja: "API リファレンス",
		"zh-CN": "API 参考",
	},
	"smart-products": {
		en: "Smart Products",
		es: "Productos Smart",
		fr: "Produits Smart",
		pt: "Produtos Smart",
		ko: "스마트 제품",
		ja: "スマート製品",
		"zh-CN": "智能产品",
	},
	biometrics: {
		en: "Biometrics & Liveness",
		es: "Biometría y Liveness",
		fr: "Biométrie & Liveness",
		pt: "Biometria & Liveness",
		ko: "생체인증 및 라이브니스",
		ja: "生体認証・ライブネス",
		"zh-CN": "生物识别与活体检测",
	},
	"country-catalog": {
		en: "Country Catalog",
		es: "Catálogo por País",
		fr: "Catalogue Pays",
		pt: "Catálogo por País",
		ko: "국가별 카탈로그",
		ja: "国別カタログ",
		"zh-CN": "国家目录",
	},
	demos: {
		en: "Live Demos",
		es: "Demos en Vivo",
		fr: "Démos Live",
		pt: "Demos ao Vivo",
		ko: "라이브 데모",
		ja: "ライブデモ",
		"zh-CN": "在线演示",
	},
	sdks: {
		en: "SDKs",
		es: "SDKs",
		fr: "SDKs",
		pt: "SDKs",
		ko: "SDK",
		ja: "SDK",
		"zh-CN": "SDK",
	},
	"ai-mcp": {
		en: "AI & MCP",
		es: "IA y MCP",
		fr: "IA & MCP",
		pt: "IA & MCP",
		ko: "AI 및 MCP",
		ja: "AI & MCP",
		"zh-CN": "AI 与 MCP",
	},
	"agent-skills": {
		en: "Agent Skills",
		es: "Skills de Agente",
		fr: "Skills Agent",
		pt: "Skills de Agente",
		ko: "에이전트 스킬",
		ja: "エージェントスキル",
		"zh-CN": "Agent 技能",
	},
	changelog: {
		en: "Changelog",
		es: "Cambios",
		fr: "Changelog",
		pt: "Changelog",
		ko: "변경 로그",
		ja: "変更履歴",
		"zh-CN": "更新日志",
	},
};

function isBiometricsLivenessOcrPath(p) {
	return (
		p.startsWith("/biometrics") ||
		p.startsWith("/biometria") ||
		p.startsWith("/deteccion-vitalidad") ||
		p.startsWith("/comparacion-facial") ||
		p.startsWith("/busqueda-facial") ||
		p.startsWith("/ocr-engines") ||
		p.startsWith("/smart-scan") ||
		p.includes("document-liveness") ||
		p.includes("vivacidad-documentos") ||
		p.includes("biometric-validation") ||
		p.includes("validacion-biometrica") ||
		p.includes("validaciones-biometricas") ||
		p.includes("document-validation") ||
		p.includes("validacion-documento") ||
		p.includes("validaciones-documentos") ||
		p.includes("name-validation") ||
		p.startsWith("/resources/persons") ||
		p.startsWith("/resources/personas") ||
		p.includes("-a-person") ||
		p.includes("-all-persons") ||
		p.includes("the-person-object") ||
		p.startsWith("/resources/collections") ||
		p.startsWith("/resources/colecciones") ||
		p.includes("-a-collection") ||
		p.includes("-all-collections") ||
		p.includes("the-collection-object")
	);
}

const TABS = [
	{
		id: "get-started",
		href: "/intro/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: Rocket,
		match: (p) =>
			p.startsWith("/intro") ||
			p.startsWith("/authentication") ||
			p.startsWith("/autenticacion") ||
			p.startsWith("/clients") ||
			p.startsWith("/clientes") ||
			p.startsWith("/getting-started"),
	},
	{
		id: "api-reference",
		href: "/api-reference/overview/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: Terminal,
		match: (p) =>
			!isBiometricsLivenessOcrPath(p) &&
			(p.startsWith("/api-reference") ||
				p.startsWith("/webhooks") ||
				p.startsWith("/phone-validations") ||
				p.startsWith("/email-validations") ||
				p.startsWith("/resources")),
	},
	{
		id: "smart-products",
		href: "/smartcheck/",
		localeHrefOverrides: {
			es: "/verifik-es/verificacion-inteligente/",
		},
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: Layers,
		match: (p) =>
			!isBiometricsLivenessOcrPath(p) &&
			(p.startsWith("/smartcheck") ||
				p.startsWith("/verificacion-inteligente") ||
				p.startsWith("/smartenroll") ||
				p.startsWith("/smart-enroll-auto-alojado") ||
				p.startsWith("/smartaccess") ||
				p.startsWith("/acceso-inteligente") ||
				p.startsWith("/access") ||
				p.startsWith("/smart-batch") ||
				p.startsWith("/smart-reports") ||
				p.startsWith("/smart-enroll-self-hosted") ||
				p.startsWith("/check-list") ||
				p.startsWith("/lista-verificacion")),
	},
	{
		id: "biometrics",
		href: "/biometrics/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: ScanFace,
		match: (p) => isBiometricsLivenessOcrPath(p),
	},
	{
		id: "country-catalog",
		href: "/identity/ekyc-identity-verification-guide/",
		localeHrefOverrides: {
			es: "/verifik-es/identidad/guia-verificacion-identidad-ekyc/",
		},
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: Globe,
		match: (p) =>
			p.startsWith("/identity") ||
			p.startsWith("/identidad") ||
			p.startsWith("/business-validation") ||
			p.startsWith("/validacion-empresarial") ||
			p.startsWith("/vehicle-validation") ||
			p.startsWith("/validacion-vehicular") ||
			p.startsWith("/validacion-vehiculos") ||
			p.startsWith("/driver-validation") ||
			p.startsWith("/validacion-conducir") ||
			p.startsWith("/background-check") ||
			p.startsWith("/antecedentes") ||
			p.startsWith("/voting") ||
			p.startsWith("/votacion") ||
			p.startsWith("/health") ||
			p.startsWith("/salud"),
	},
	{
		id: "demos",
		href: "/demos/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: PlayCircle,
		match: (p) => p.startsWith("/demos"),
	},
	{
		id: "sdks",
		href: "/sdks/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: Package,
		match: (p) => p.startsWith("/sdks"),
	},
	{
		id: "ai-mcp",
		href: "/ai/mcp/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: Cpu,
		match: (p) => p.startsWith("/ai/mcp"),
	},
	{
		id: "agent-skills",
		href: "/ai/skills/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: Bot,
		match: (p) => p.startsWith("/ai/skills"),
	},
	{
		id: "changelog",
		href: "/changelog/",
		localizedLocales: ALL_NON_EN_LOCALES,
		Icon: History,
		match: (p) => p.startsWith("/changelog"),
	},
];

function detectLocale(pathname) {
	for (const [prefix, locale] of LOCALE_PREFIXES) {
		if (pathname.startsWith(prefix)) {
			return { prefix, locale, stripped: `/${pathname.slice(prefix.length)}` };
		}
	}
	return { prefix: "/", locale: "en", stripped: pathname || "/" };
}

export default function ProductTabBar() {
	const { pathname } = useLocation();

	const { locale, prefix, activeTabId } = useMemo(() => {
		const info = detectLocale(pathname);
		const normalized = info.stripped.toLowerCase();
		const active = TABS.find((tab) => tab.match(normalized));
		return {
			locale: info.locale,
			prefix: info.prefix,
			activeTabId: active ? active.id : null,
		};
	}, [pathname]);

	return (
		<div className={styles.tabBar} role="navigation" aria-label="Product sections">
			<div className={styles.tabList}>
				{TABS.map(({ id, href, localizedLocales, localeHrefOverrides, Icon }) => {
					const label = TAB_LABELS[id][locale] || TAB_LABELS[id].en;
					const resolvedHref =
						locale !== "en" && localeHrefOverrides?.[locale]
							? localeHrefOverrides[locale]
							: locale !== "en" && localizedLocales.has(locale)
								? `${prefix}${href.replace(/^\//, "")}`
								: href;
					const isActive = activeTabId === id;

					return (
						<Link
							key={id}
							to={resolvedHref}
							className={clsx(styles.tab, isActive && styles.tabActive)}
							aria-current={isActive ? "page" : undefined}
						>
							<Icon className={styles.tabIcon} size={15} strokeWidth={2} aria-hidden="true" />
							<span>{label}</span>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
