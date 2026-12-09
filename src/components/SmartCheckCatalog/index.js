import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { Check, Search, Sparkles } from "lucide-react";
import coverage from "@site/src/data/smartcheck-coverage.json";
import styles from "./styles.module.css";

const REGIONAL_SCOPES = new Set(["Global", "LATAM"]);

const COPY = {
	en: {
		eyebrow: "Live documentation catalog",
		heading: "Coverage by country",
		search: "Search countries or capabilities",
		placeholder: "Search country, region, or capability",
		all: "All",
		pages: "documented pages",
		country: "country",
		countries: "countries",
		scope: "regional/global scope",
		scopes: "regional/global scopes",
		scopeBadge: "Scope",
		total: "total",
		discover: "Discover via MCP",
		playground: "Open SmartCheck Playground",
		copyMcp: "Copy MCP Prompt",
		copiedMcp: "MCP Prompt Copied",
		summary: (countries, scopes, endpoints) =>
			`${countries} countries & territories + ${scopes} regional/global scopes (${countries + scopes} total), covering ${endpoints} documented verification pages generated from the canonical English sidebar.`,
	},
	es: {
		eyebrow: "Catálogo documental en vivo",
		heading: "Cobertura por país",
		search: "Buscar países o capacidades",
		placeholder: "Buscar país, región o capacidad",
		all: "Todos",
		pages: "páginas documentadas",
		country: "país",
		countries: "países",
		scope: "alcance regional/global",
		scopes: "alcances regionales/globales",
		scopeBadge: "Alcance",
		total: "en total",
		discover: "Descubrir con MCP",
		playground: "Abrir SmartCheck",
		copyMcp: "Copiar prompt MCP",
		copiedMcp: "Prompt MCP copiado",
		summary: (countries, scopes, endpoints) =>
			`${countries} países y territorios + ${scopes} alcances regionales/globales (${countries + scopes} en total), con ${endpoints} páginas de verificación documentadas.`,
	},
	fr: {
		eyebrow: "Catalogue documentaire actualisé",
		heading: "Couverture par pays",
		search: "Rechercher un pays ou une capacité",
		placeholder: "Rechercher un pays, une région ou une capacité",
		all: "Tous",
		pages: "pages documentées",
		country: "pays",
		countries: "pays",
		scope: "périmètre régional/global",
		scopes: "périmètres régionaux/globaux",
		scopeBadge: "Périmètre",
		total: "au total",
		discover: "Découvrir via MCP",
		playground: "Ouvrir SmartCheck",
		copyMcp: "Copier le prompt MCP",
		copiedMcp: "Prompt MCP copié",
		summary: (countries, scopes, endpoints) =>
			`${countries} pays et territoires + ${scopes} périmètres régionaux/globaux (${countries + scopes} au total), ${endpoints} pages documentées.`,
	},
	pt: {
		eyebrow: "Catálogo de documentação atualizado",
		heading: "Cobertura por país",
		search: "Pesquisar países ou capacidades",
		placeholder: "Pesquisar país, região ou capacidade",
		all: "Todos",
		pages: "páginas documentadas",
		country: "país",
		countries: "países",
		scope: "escopo regional/global",
		scopes: "escopos regionais/globais",
		scopeBadge: "Escopo",
		total: "no total",
		discover: "Descobrir via MCP",
		playground: "Abrir SmartCheck",
		copyMcp: "Copiar prompt MCP",
		copiedMcp: "Prompt MCP copiado",
		summary: (countries, scopes, endpoints) =>
			`${countries} países e territórios + ${scopes} escopos regionais/globais (${countries + scopes} no total), ${endpoints} páginas documentadas.`,
	},
	ko: {
		eyebrow: "최신 문서 카탈로그",
		heading: "국가별 지원 범위",
		search: "국가 또는 기능 검색",
		placeholder: "국가, 지역 또는 기능 검색",
		all: "전체",
		pages: "문서화된 페이지",
		country: "개 국가",
		countries: "개 국가",
		scope: "개 지역/글로벌 범위",
		scopes: "개 지역/글로벌 범위",
		scopeBadge: "지역",
		total: "총",
		discover: "MCP로 탐색",
		playground: "SmartCheck 열기",
		copyMcp: "MCP 프롬프트 복사",
		copiedMcp: "MCP 프롬프트 복사됨",
		summary: (countries, scopes, endpoints) =>
			`${countries}개 국가 및 지역 + ${scopes}개 지역/글로벌 범위 (총 ${countries + scopes}개), ${endpoints}개의 검증 문서 페이지.`,
	},
	ja: {
		eyebrow: "最新のドキュメントカタログ",
		heading: "国別カバレッジ",
		search: "国または機能を検索",
		placeholder: "国・地域または機能を検索",
		all: "すべて",
		pages: "件の文書ページ",
		country: "か国",
		countries: "か国",
		scope: "件の地域/グローバル範囲",
		scopes: "件の地域/グローバル範囲",
		scopeBadge: "広域",
		total: "合計",
		discover: "MCP で探索",
		playground: "SmartCheck を開く",
		copyMcp: "MCP プロンプトをコピー",
		copiedMcp: "コピーしました",
		summary: (countries, scopes, endpoints) =>
			`${countries}か国・地域 + ${scopes}件の広域スコープ（合計 ${countries + scopes}件）、${endpoints}件の検証ドキュメントページ。`,
	},
	"zh-CN": {
		eyebrow: "实时文档目录",
		heading: "按国家查看覆盖范围",
		search: "搜索国家或功能",
		placeholder: "搜索国家、地区或功能",
		all: "全部",
		pages: "个已记录页面",
		country: "个国家",
		countries: "个国家",
		scope: "个区域/全球范围",
		scopes: "个区域/全球范围",
		scopeBadge: "区域",
		total: "共",
		discover: "通过 MCP 探索",
		playground: "打开 SmartCheck",
		copyMcp: "复制 MCP 提示词",
		copiedMcp: "已复制 MCP 提示词",
		summary: (countries, scopes, endpoints) =>
			`覆盖 ${countries} 个国家和地区 + ${scopes} 个区域/全球范围（共 ${countries + scopes} 项），包含 ${endpoints} 个已记录验证页面。`,
	},
};

const CATEGORY_COPY = {
	es: { Identity: "Identidad", Business: "Empresas", Vehicles: "Vehículos", Drivers: "Licencias", Background: "Antecedentes", Health: "Salud", Legal: "Legal", Voting: "Votación" },
	fr: { Identity: "Identité", Business: "Entreprises", Vehicles: "Véhicules", Drivers: "Permis", Background: "Antécédents", Health: "Santé", Legal: "Juridique", Voting: "Vote" },
	pt: { Identity: "Identidade", Business: "Empresas", Vehicles: "Veículos", Drivers: "Habilitação", Background: "Antecedentes", Health: "Saúde", Legal: "Jurídico", Voting: "Votação" },
	ko: { Identity: "신원", Business: "기업", Vehicles: "차량", Drivers: "운전면허", Background: "배경 조사", Health: "의료", Legal: "법률", Voting: "투표" },
	ja: { Identity: "本人確認", Business: "企業", Vehicles: "車両", Drivers: "運転免許", Background: "身元調査", Health: "医療", Legal: "法務", Voting: "投票" },
	"zh-CN": { Identity: "身份", Business: "企业", Vehicles: "车辆", Drivers: "驾驶证", Background: "背景调查", Health: "医疗", Legal: "法律", Voting: "选举" },
};

function localeFromPath(pathname) {
	const match = pathname.match(/^\/verifik-(es|fr|pt|ko|ja|zh)\//);
	return match ? (match[1] === "zh" ? "zh-CN" : match[1]) : "en";
}

function localizedCountry(country, locale) {
	if (!country.code || country.code === "EU") return country.name;
	try {
		return new Intl.DisplayNames([locale], { type: "region" }).of(country.code) || country.name;
	} catch {
		return country.name;
	}
}

function buildCountryMcpPrompt(country) {
	const caps = country.categories.map((item) => item.name).join(", ");
	const envVar = REGIONAL_SCOPES.has(country.name)
		? `VERIFIK_MCP_REGION="${country.name}"`
		: `VERIFIK_MCP_COUNTRY="${country.name}"`;
	return `Use Verifik MCP with ${envVar} to discover and integrate Verifik verification APIs for ${country.name} (${caps}). Start by calling verifik_list_catalog and verifik_get_feature to inspect required fields and credit costs before any paid request. Never print or commit the Verifik token.`;
}

export default function SmartCheckCatalog() {
	const { pathname } = useLocation();
	const locale = localeFromPath(pathname);
	const copy = COPY[locale] || COPY.en;
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("ALL");
	const [copiedCountry, setCopiedCountry] = useState(null);
	const copyTimerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
		};
	}, []);

	const categoryLabel = useCallback(
		(name) => (name === "ALL" ? copy.all : CATEGORY_COPY[locale]?.[name] || name),
		[copy.all, locale]
	);

	const localeHref = useCallback((item) => item.hrefs?.[locale] || item.href, [locale]);

	const totals = useMemo(() => {
		const regional = coverage.countries.filter((c) => REGIONAL_SCOPES.has(c.name)).length;
		const sovereign = coverage.countries.length - regional;
		return { sovereign, regional };
	}, []);

	const categories = useMemo(
		() => [
			"ALL",
			...new Set(coverage.countries.flatMap((country) => country.categories.map((item) => item.name))),
		],
		[]
	);

	const countries = useMemo(() => {
		const normalized = query.trim().toLocaleLowerCase();
		return coverage.countries.filter((country) => {
			const localizedName = localizedCountry(country, locale).toLocaleLowerCase();
			const matchesQuery =
				!normalized ||
				country.name.toLocaleLowerCase().includes(normalized) ||
				localizedName.includes(normalized) ||
				(country.code && country.code.toLocaleLowerCase().includes(normalized)) ||
				country.categories.some(
					(item) =>
						item.name.toLocaleLowerCase().includes(normalized) ||
						categoryLabel(item.name).toLocaleLowerCase().includes(normalized)
				);
			const matchesCategory =
				category === "ALL" || country.categories.some((item) => item.name === category);
			return matchesQuery && matchesCategory;
		});
	}, [category, categoryLabel, locale, query]);

	const filteredCounts = useMemo(() => {
		const regional = countries.filter((c) => REGIONAL_SCOPES.has(c.name)).length;
		const sovereign = countries.length - regional;
		return { sovereign, regional, total: countries.length };
	}, [countries]);

	const handleCopyMcpPrompt = useCallback(async (country) => {
		try {
			await navigator.clipboard.writeText(buildCountryMcpPrompt(country));
			setCopiedCountry(country.name);
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
			copyTimerRef.current = setTimeout(() => setCopiedCountry(null), 2000);
		} catch {
			setCopiedCountry(null);
		}
	}, []);

	const resultsMetaText = useMemo(() => {
		const parts = [];
		if (filteredCounts.sovereign > 0 || filteredCounts.regional === 0) {
			parts.push(
				`${filteredCounts.sovereign} ${filteredCounts.sovereign === 1 ? copy.country : copy.countries}`
			);
		}
		if (filteredCounts.regional > 0) {
			parts.push(
				`${filteredCounts.regional} ${filteredCounts.regional === 1 ? copy.scope : copy.scopes}`
			);
		}
		const base = parts.join(" · ");
		if (filteredCounts.sovereign > 0 && filteredCounts.regional > 0) {
			return `${base} (${filteredCounts.total} ${copy.total})`;
		}
		return base;
	}, [copy, filteredCounts]);

	return (
		<section className={styles.catalog} aria-labelledby="catalog-coverage">
			<div className={styles.header}>
				<div>
					<p className={styles.eyebrow}>{copy.eyebrow}</p>
					<h2 id="catalog-coverage">{copy.heading}</h2>
					<p>
						{copy.summary(totals.sovereign, totals.regional, coverage.documentedEndpointCount)}
					</p>
				</div>
				<div className={styles.headerActions}>
					<a
						className={styles.playgroundLink}
						href="https://ai.verifik.co/postman"
						target="_blank"
						rel="noreferrer"
					>
						{copy.playground || "Open SmartCheck Playground"} ↗
					</a>
					<Link className={styles.mcpLink} to="/ai/mcp/">
						{copy.discover} →
					</Link>
				</div>
			</div>

			<div className={styles.controls}>
				<label className={styles.search}>
					<span className="sr-only">{copy.search}</span>
					<Search size={16} className={styles.searchIcon} aria-hidden="true" />
					<input
						type="search"
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder={copy.placeholder}
					/>
				</label>
				<div className={styles.filters} aria-label={copy.search}>
					{categories.map((item) => (
						<button
							type="button"
							key={item}
							aria-pressed={category === item}
							className={category === item ? styles.filterActive : ""}
							onClick={() => setCategory(item)}
						>
							{categoryLabel(item)}
						</button>
					))}
				</div>
			</div>

			<div className={styles.resultsMeta} aria-live="polite">
				{resultsMetaText}
			</div>

			<div className={styles.grid}>
				{countries.map((country) => {
					const isRegional = REGIONAL_SCOPES.has(country.name);
					const isCopied = copiedCountry === country.name;
					return (
						<article className={styles.card} key={country.name}>
							<div className={styles.country}>
								<div className={styles.countryMain}>
									<span className={styles.flag} aria-hidden="true">
										{country.flag}
									</span>
									<div>
										<div className={styles.countryTitleRow}>
											<h3>{localizedCountry(country, locale)}</h3>
											{isRegional ? (
												<span className={styles.scopeTag}>{copy.scopeBadge}</span>
											) : null}
										</div>
										<span className={styles.pageCount}>
											{country.endpointCount} {copy.pages}
										</span>
									</div>
								</div>
							</div>
							<div className={styles.capabilities}>
								{country.categories.map((item) => (
									<Link key={item.name} to={localeHref(item)}>
										<span>{categoryLabel(item.name)}</span>
										<span>{item.endpointCount}</span>
									</Link>
								))}
							</div>
							<div className={styles.cardFooter}>
								<button
									type="button"
									className={`${styles.mcpCopyBtn} ${isCopied ? styles.mcpCopyBtnCopied : ""}`}
									onClick={() => handleCopyMcpPrompt(country)}
									aria-label={`${copy.copyMcp}: ${country.name}`}
								>
									{isCopied ? (
										<Check size={13} aria-hidden="true" />
									) : (
										<Sparkles size={13} aria-hidden="true" />
									)}
									<span>{isCopied ? copy.copiedMcp : copy.copyMcp}</span>
								</button>
							</div>
						</article>
					);
				})}
			</div>
		</section>
	);
}
