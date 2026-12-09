import React, { useMemo, useState } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import coverage from "@site/src/data/smartcheck-coverage.json";
import styles from "./styles.module.css";

const COPY = {
	en: {
		eyebrow: "Live documentation catalog",
		heading: "Coverage by country",
		search: "Search countries or capabilities",
		placeholder: "Search country or capability",
		all: "All",
		pages: "documented pages",
		country: "country",
		countries: "countries",
		discover: "Discover via MCP",
		summary: (countries, endpoints) => `${countries} countries and regions, ${endpoints} documented verification pages, generated from the English documentation sidebar.`,
	},
	es: {
		eyebrow: "Catálogo documental en vivo",
		heading: "Cobertura por país",
		search: "Buscar países o capacidades",
		placeholder: "Buscar país o capacidad",
		all: "Todos",
		pages: "páginas documentadas",
		country: "país",
		countries: "países",
		discover: "Descubrir con MCP",
		summary: (countries, endpoints) => `${countries} países y regiones, ${endpoints} páginas de verificación documentadas, generadas desde la barra lateral canónica en inglés.`,
	},
	fr: {
		eyebrow: "Catalogue documentaire actualisé",
		heading: "Couverture par pays",
		search: "Rechercher un pays ou une capacité",
		placeholder: "Rechercher un pays ou une capacité",
		all: "Tous",
		pages: "pages documentées",
		country: "pays",
		countries: "pays",
		discover: "Découvrir via MCP",
		summary: (countries, endpoints) => `${countries} pays et régions, ${endpoints} pages de vérification documentées, générées depuis la barre latérale canonique anglaise.`,
	},
	pt: {
		eyebrow: "Catálogo de documentação atualizado",
		heading: "Cobertura por país",
		search: "Pesquisar países ou capacidades",
		placeholder: "Pesquisar país ou capacidade",
		all: "Todos",
		pages: "páginas documentadas",
		country: "país",
		countries: "países",
		discover: "Descobrir via MCP",
		summary: (countries, endpoints) => `${countries} países e regiões, ${endpoints} páginas de verificação documentadas, geradas a partir da barra lateral canônica em inglês.`,
	},
	ko: {
		eyebrow: "최신 문서 카탈로그",
		heading: "국가별 지원 범위",
		search: "국가 또는 기능 검색",
		placeholder: "국가 또는 기능 검색",
		all: "전체",
		pages: "문서화된 페이지",
		country: "개 국가",
		countries: "개 국가",
		discover: "MCP로 탐색",
		summary: (countries, endpoints) => `${countries}개 국가 및 지역, ${endpoints}개의 검증 문서 페이지가 영어 문서 탐색 구조에서 생성되었습니다.`,
	},
	ja: {
		eyebrow: "最新のドキュメントカタログ",
		heading: "国別カバレッジ",
		search: "国または機能を検索",
		placeholder: "国または機能を検索",
		all: "すべて",
		pages: "件の文書ページ",
		country: "国",
		countries: "カ国",
		discover: "MCP で探索",
		summary: (countries, endpoints) => `${countries}か国・地域、${endpoints}件の検証ドキュメントページを英語版サイドバーから生成しています。`,
	},
	"zh-CN": {
		eyebrow: "实时文档目录",
		heading: "按国家查看覆盖范围",
		search: "搜索国家或功能",
		placeholder: "搜索国家或功能",
		all: "全部",
		pages: "个已记录页面",
		country: "个国家",
		countries: "个国家",
		discover: "通过 MCP 探索",
		summary: (countries, endpoints) => `由英文规范侧边栏生成，覆盖 ${countries} 个国家和地区、${endpoints} 个已记录验证页面。`,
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
	if (!country.code || ["EU"].includes(country.code)) return country.name;
	try {
		return new Intl.DisplayNames([locale], { type: "region" }).of(country.code);
	} catch {
		return country.name;
	}
}

export default function SmartCheckCatalog() {
	const { pathname } = useLocation();
	const locale = localeFromPath(pathname);
	const copy = COPY[locale] || COPY.en;
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState(copy.all);
	const categoryLabel = (name) => CATEGORY_COPY[locale]?.[name] || name;
	const localeHref = (item) => item.hrefs?.[locale] || item.href;

	const categories = useMemo(
		() => [
			copy.all,
			...new Set(coverage.countries.flatMap((country) => country.categories.map((item) => item.name))),
		],
		[copy.all]
	);

	const countries = useMemo(() => {
		const normalized = query.trim().toLocaleLowerCase();
		return coverage.countries.filter((country) => {
			const matchesQuery =
				!normalized ||
				country.name.toLocaleLowerCase().includes(normalized) ||
				country.categories.some((item) =>
					item.name.toLocaleLowerCase().includes(normalized)
				);
			const matchesCategory =
				category === copy.all ||
				country.categories.some((item) => item.name === category);
			return matchesQuery && matchesCategory;
		});
	}, [category, copy.all, query]);

	return (
		<section className={styles.catalog} aria-labelledby="catalog-coverage">
			<div className={styles.header}>
				<div>
					<p className={styles.eyebrow}>{copy.eyebrow}</p>
					<h2 id="catalog-coverage">{copy.heading}</h2>
					<p>
						{copy.summary(coverage.countryCount, coverage.documentedEndpointCount)}
					</p>
				</div>
				<Link className={styles.mcpLink} to="/ai/mcp">
					{copy.discover} →
				</Link>
			</div>

			<div className={styles.controls}>
				<label className={styles.search}>
					<span className="sr-only">{copy.search}</span>
					<svg viewBox="0 0 20 20" aria-hidden="true">
						<circle cx="8.5" cy="8.5" r="5.5" />
						<path d="m13 13 4 4" />
					</svg>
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
				{countries.length} {countries.length === 1 ? copy.country : copy.countries}
			</div>

			<div className={styles.grid}>
				{countries.map((country) => (
					<article className={styles.card} key={country.name}>
						<div className={styles.country}>
							<span className={styles.flag} aria-hidden="true">{country.flag}</span>
							<div>
								<h3>{localizedCountry(country, locale)}</h3>
								<span>{country.endpointCount} {copy.pages}</span>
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
					</article>
				))}
			</div>
		</section>
	);
}
