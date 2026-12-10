import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import {
	ArrowRight,
	ArrowUpRight,
	Blocks,
	Bot,
	Building2,
	Car,
	Check,
	Code2,
	Copy,
	FileBarChart2,
	FileCheck2,
	FileCode2,
	FlaskConical,
	Globe2,
	HeartPulse,
	History,
	IdCard,
	KeyRound,
	Layers,
	Lock,
	ScanFace,
	ScanLine,
	Search,
	ShieldAlert,
	ShieldCheck,
	Sparkles,
	Workflow,
} from "lucide-react";
import HeroApiShowcase from "@site/src/components/HeroApiShowcase";
import coverage from "@site/src/data/smartcheck-coverage.json";
import styles from "./index.module.css";

const REGIONAL_SCOPES = new Set(["Global", "LATAM"]);

const OTHER_LOCALES = [
	{ href: "/verifik-es/intro/", label: "Español" },
	{ href: "/verifik-fr/intro/", label: "Français" },
	{ href: "/verifik-pt/intro/", label: "Português" },
	{ href: "/verifik-ko/intro/", label: "한국어" },
	{ href: "/verifik-ja/intro/", label: "日本語" },
	{ href: "/verifik-zh/intro/", label: "中文" },
];

const FEATURED_COUNTRY_NAMES = [
	"Colombia",
	"Mexico",
	"Brazil",
	"United States",
	"Spain",
	"Peru",
	"Chile",
	"Argentina",
];

const QUICK_FILTER_COUNTRIES = [
	{ name: "Colombia", flag: "🇨🇴" },
	{ name: "Mexico", flag: "🇲🇽" },
	{ name: "Brazil", flag: "🇧🇷" },
	{ name: "United States", flag: "🇺🇸" },
	{ name: "Spain", flag: "🇪🇸" },
	{ name: "Peru", flag: "🇵🇪" },
];

const INTEGRATE_METHODS = [
	{
		tag: "No-Code & Hosted",
		title: "Hosted Flows",
		text: "Launch branded KYC onboarding with SmartEnroll or passwordless OIDC/Passkey login with SmartAccess in minutes.",
		Icon: Workflow,
		links: [
			{ label: "SmartEnroll", to: "/smartenroll/" },
			{ label: "SmartAccess", to: "/smartaccess/" },
		],
	},
	{
		tag: `${coverage.documentedEndpointCount}+ Country Endpoints`,
		title: "Standalone APIs",
		text: "Call direct REST endpoints for government IDs, Document Liveness, iBeta Level 2 Face PAD, KYB, and vehicle records.",
		Icon: Code2,
		links: [
			{ label: "API Reference", to: "/api-reference/overview/" },
			{ label: "SDKs & Guides", to: "/sdks/" },
		],
	},
	{
		tag: "Pipelines & Dossiers",
		title: "Orchestration",
		text: "Chain multi-source checks asynchronously with SmartBatch or generate scored HTML/PDF compliance dossiers with SmartReports.",
		Icon: Layers,
		links: [
			{ label: "SmartReports", to: "/smart-reports/" },
			{ label: "SmartBatch", to: "/smart-batch/" },
		],
	},
	{
		tag: "MCP + Agent Skills",
		title: "AI-Native",
		text: "Connect Cursor, Claude Code, or Codex to Verifik MCP for zero-hallucination schema & credit-cost discovery.",
		Icon: Bot,
		links: [
			{ label: "Verifik MCP", to: "/ai/mcp/" },
			{ label: "Agent Skills", to: "/ai/skills/" },
		],
	},
];

const PRODUCTS = [
	{
		href: "/identity/ekyc-identity-verification-guide/",
		title: "Identity (eKYC)",
		text: "Government ID, citizen registry, and residency checks against official sources.",
		Icon: IdCard,
	},
	{
		href: "/resources/document-liveness/",
		title: "Document Liveness",
		text: "Detect screen replays, printed copies, portrait swaps, and digital edits in one API call.",
		Icon: FileCheck2,
	},
	{
		href: "/smartenroll/",
		title: "Biometrics & SmartEnroll",
		text: "iBeta Level 2 face liveness, 1:1 comparison, 1:N search, and no-code onboarding.",
		Icon: ScanFace,
	},
	{
		href: "/smart-scan/",
		title: "Document Scanning & OCR",
		text: "Extract structured identity fields, PDF417 barcodes, and MRZ data ready for validation.",
		Icon: ScanLine,
	},
	{
		href: "/smartaccess/",
		title: "SmartAccess",
		text: "Passwordless OTP, WebAuthn Passkeys, OIDC/PKCE, face liveness, and zero-knowledge HumanID.",
		Icon: KeyRound,
	},
	{
		href: "/business-validation/kyb-business-verification-guide/",
		title: "Business (KYB)",
		text: "Official company registries, tax IDs, legal representatives, and beneficial ownership.",
		Icon: Building2,
	},
	{
		href: "/vehicle-validation/vehicle-data-verification-guide/",
		title: "Vehicles",
		text: "License plate, VIN, registration, insurance, and transport authority lookups.",
		Icon: Car,
	},
	{
		href: "/background-check/",
		title: "Background Checks",
		text: "Criminal records, PEP screening, judicial records, and global sanctions watchlists.",
		Icon: ShieldAlert,
	},
	{
		href: "/smart-reports/",
		title: "SmartReports & Batch",
		text: "Scored HTML/PDF verification dossiers and high-throughput asynchronous queues.",
		Icon: FileBarChart2,
	},
];

const MCP_PROMPT =
	"Read https://docs.verifik.co/skill.md and use Verifik MCP to connect this app to Verifik identity, document liveness, biometric, business, vehicle, and background-check APIs. Always start with verifik_list_catalog and verifik_get_feature before any paid call. Never print or commit the Verifik token.";

const MCP_SETUP = {
	hosted: {
		label: "Hosted MCP",
		code: "https://mcp.verifik.co/mcp\nAuthorization: Bearer $VERIFIK_API_TOKEN",
		note: "Connect from any Streamable HTTP MCP client. Your token is sent per request and never stored as a shared server credential.",
	},
	local: {
		label: "Local MCP",
		code: "VERIFIK_API_TOKEN=YOUR_TOKEN npx -y @verifik/mcp",
		note: "Runs over stdio on your machine and discovers your account's live catalog at startup.",
	},
};

export default function Home() {
	const [mcpTransport, setMcpTransport] = useState("hosted");
	const [copiedTarget, setCopiedTarget] = useState(null);
	const [countryQuery, setCountryQuery] = useState("");
	const copyTimerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
		};
	}, []);

	const regionalScopeCount = useMemo(
		() => coverage.countries.filter((c) => REGIONAL_SCOPES.has(c.name)).length,
		[]
	);

	const visibleCountries = useMemo(() => {
		const q = countryQuery.trim().toLowerCase();
		if (!q) {
			const featuredSet = new Set(FEATURED_COUNTRY_NAMES);
			const featured = FEATURED_COUNTRY_NAMES.map((name) =>
				coverage.countries.find((c) => c.name === name)
			).filter(Boolean);
			if (featured.length >= 8) return featured;
			return [
				...featured,
				...coverage.countries.filter((c) => !featuredSet.has(c.name)),
			].slice(0, 8);
		}

		return coverage.countries
			.filter(
				(country) =>
					country.name.toLowerCase().includes(q) ||
					(country.code && country.code.toLowerCase().includes(q)) ||
					country.categories.some((cat) => cat.name.toLowerCase().includes(q))
			)
			.slice(0, 8);
	}, [countryQuery]);

	const totalMatchCount = useMemo(() => {
		const q = countryQuery.trim().toLowerCase();
		if (!q) return coverage.countries.length;
		return coverage.countries.filter(
			(country) =>
				country.name.toLowerCase().includes(q) ||
				(country.code && country.code.toLowerCase().includes(q)) ||
				country.categories.some((cat) => cat.name.toLowerCase().includes(q))
		).length;
	}, [countryQuery]);

	const copyPrompt = useCallback(async (target) => {
		try {
			await navigator.clipboard.writeText(MCP_PROMPT);
			setCopiedTarget(target);
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
			copyTimerRef.current = setTimeout(() => setCopiedTarget(null), 2000);
		} catch {
			setCopiedTarget(null);
		}
	}, []);

	return (
		<Layout
			title="API documentation"
			description="Verifik API documentation for identity verification, document liveness, face biometrics, KYB, vehicle checks, SmartReports, and Verifik MCP."
		>
			<main className={styles.page}>
				{/* HERO */}
				<section className={styles.hero}>
					<div className={styles.wrap}>
						<div className={styles.heroInner}>
							<div className={styles.heroLeft}>
								<p className={styles.eyebrowPill}>
									<span className={styles.liveDot} aria-hidden="true" />
									<span>
										{coverage.countryCount}+ Countries · {coverage.documentedEndpointCount}+ Country Endpoints · Live MCP
									</span>
								</p>

								<h1 className={styles.title}>
									Verification APIs built for{" "}
									<span className={styles.titleAccent}>developers</span> and{" "}
									<span className={styles.titleAccent}>AI agents</span>
								</h1>

								<p className={styles.subtitle}>
									Verify government IDs, detect document &amp; face spoofs, run KYB, vehicle, and background checks, and generate scored PDF SmartReports—via clean REST APIs, hosted flows, or Model Context Protocol.
								</p>

								<div className={styles.ctaRow}>
									<Link className={styles.ctaPrimary} to="/intro/">
										<span>Start Building</span>
										<ArrowRight size={16} aria-hidden="true" />
									</Link>
									<Link className={styles.ctaSecondary} to="/api-reference/overview/">
										<span>API Reference</span>
										<ArrowUpRight size={16} aria-hidden="true" />
									</Link>
								</div>

								{/* Instant AI Agent Quickbar */}
								<div className={styles.agentQuickbar} aria-label="AI agent quickstart">
									<div className={styles.quickbarLeft}>
										<Sparkles size={15} className={styles.quickbarIcon} aria-hidden="true" />
										<a
											className={styles.quickbarLink}
											href="/skill.md"
											target="_blank"
											rel="noreferrer"
										>
											Read docs.verifik.co/skill.md
										</a>
									</div>
									<div className={styles.quickbarActions}>
										<button
											type="button"
											className={`${styles.quickbarBtn} ${copiedTarget === "hero" ? styles.quickbarBtnCopied : ""}`}
											onClick={() => copyPrompt("hero")}
										>
											{copiedTarget === "hero" ? (
												<Check size={13} aria-hidden="true" />
											) : (
												<Copy size={13} aria-hidden="true" />
											)}
											<span>{copiedTarget === "hero" ? "Copied" : "Copy Prompt"}</span>
										</button>
										<Link className={styles.quickbarMcp} to="/ai/mcp/">
											<span>Connect MCP</span>
											<ArrowRight size={13} aria-hidden="true" />
										</Link>
									</div>
								</div>

								<div className={styles.heroMeta}>
									<nav className={styles.langNav} aria-label="Documentation languages">
										<span className={styles.langLabel}>
											<Globe2 size={14} aria-hidden="true" />
											<span>Languages</span>
										</span>
										<ul className={styles.langList}>
											{OTHER_LOCALES.map((locale) => (
												<li key={locale.href}>
													<Link to={locale.href}>{locale.label}</Link>
												</li>
											))}
										</ul>
									</nav>

									<ul className={styles.trust} aria-label="Compliance standards">
										<li>
											<ShieldCheck size={15} aria-hidden="true" />
											<span>CCPA</span>
										</li>
										<li>
											<Lock size={15} aria-hidden="true" />
											<span>GDPR</span>
										</li>
										<li>
											<ScanFace size={15} aria-hidden="true" />
											<span>iBeta Level 2</span>
										</li>
										<li>
											<HeartPulse size={15} aria-hidden="true" />
											<span>HIPAA</span>
										</li>
									</ul>
								</div>
							</div>

							<div className={styles.heroRight}>
								<HeroApiShowcase />
							</div>
						</div>
					</div>
				</section>

				{/* LIVE COUNTRY COVERAGE INSTANT SEARCH STRIP */}
				<section className={styles.section} aria-labelledby="live-country-coverage">
					<div className={styles.wrap}>
						<div className={styles.sectionHeader}>
							<div>
								<p className={styles.sectionEyebrow}>Live Global Coverage</p>
								<h2 id="live-country-coverage" className={styles.sectionTitle}>
									Search {coverage.countryCount} countries &amp; {regionalScopeCount} regional scopes instantly
								</h2>
								<p className={styles.sectionLede}>
									Jump straight to official identity, KYB, vehicle, and background-check endpoints generated from our canonical catalog.
								</p>
							</div>
							<Link className={styles.sectionLink} to="/smartcheck/">
								<span>Browse full SmartCheck catalog</span>
								<ArrowRight size={15} aria-hidden="true" />
							</Link>
						</div>

						<div className={styles.coverageBox}>
							<div className={styles.coverageControls}>
								<label className={styles.searchInputWrap}>
									<span className="sr-only">Search countries or verification capabilities</span>
									<Search size={16} aria-hidden="true" />
									<input
										type="search"
										className={styles.searchInput}
										value={countryQuery}
										onChange={(e) => setCountryQuery(e.target.value)}
										placeholder="Try Colombia, Mexico, Brazil, Peru, United States, Spain, or Business..."
									/>
									{countryQuery ? (
										<button
											type="button"
											className={styles.clearBtn}
											onClick={() => setCountryQuery("")}
										>
											Clear
										</button>
									) : null}
								</label>

								<div className={styles.quickCountries} aria-label="Popular countries">
									{QUICK_FILTER_COUNTRIES.map((item) => {
										const active = countryQuery.toLowerCase() === item.name.toLowerCase();
										return (
											<button
												key={item.name}
												type="button"
												className={`${styles.quickChip} ${active ? styles.quickChipActive : ""}`}
												onClick={() => setCountryQuery(active ? "" : item.name)}
											>
												<span aria-hidden="true">{item.flag}</span>
												<span>{item.name}</span>
											</button>
										);
									})}
								</div>
							</div>

							{visibleCountries.length > 0 ? (
								<div className={styles.coverageGrid}>
									{visibleCountries.map((country) => (
										<article key={country.name} className={styles.countryCard}>
											<div className={styles.countryTop}>
												<span className={styles.countryIdentity}>
													<span className={styles.countryFlag} aria-hidden="true">
														{country.flag}
													</span>
													<span className={styles.countryName}>{country.name}</span>
												</span>
												<span className={styles.countryCount}>
													{country.endpointCount} APIs
												</span>
											</div>
											<div className={styles.capList}>
												{country.categories.map((cat) => (
													<Link key={cat.name} className={styles.capLink} to={cat.href}>
														<span>{cat.name}</span>
														<span>({cat.endpointCount})</span>
													</Link>
												))}
											</div>
										</article>
									))}
								</div>
							) : (
								<div className={styles.emptyCoverage}>
									No countries matched &ldquo;{countryQuery}&rdquo;.{" "}
									<Link to="/smartcheck/">Explore all {coverage.countries.length} catalog entries →</Link>
								</div>
							)}

							<div className={styles.coverageFooter}>
								<span>
									{countryQuery
										? `Showing ${visibleCountries.length} of ${totalMatchCount} matching entries`
										: `Showing 8 featured markets across ${coverage.countryCount} countries + ${regionalScopeCount} regional scopes (${coverage.documentedEndpointCount} documented pages)`}
								</span>
								<Link className={styles.sectionLink} to="/smartcheck/">
									<span>Open interactive SmartCheck matrix</span>
									<ArrowUpRight size={15} aria-hidden="true" />
								</Link>
							</div>
						</div>
					</div>
				</section>

				{/* 4 WAYS TO INTEGRATE STRIP */}
				<section className={styles.sectionAlt} aria-labelledby="ways-to-integrate">
					<div className={styles.wrap}>
						<div className={styles.sectionHeader}>
							<div>
								<p className={styles.sectionEyebrow}>Architecture</p>
								<h2 id="ways-to-integrate" className={styles.sectionTitle}>
									Four ways to integrate Verifik
								</h2>
								<p className={styles.sectionLede}>
									Start with zero-code hosted screens or wire individual APIs, batch pipelines, and MCP tools directly into your stack.
								</p>
							</div>
							<Link className={styles.sectionLink} to="/sdks/">
								<span>Compare integration methods</span>
								<ArrowRight size={15} aria-hidden="true" />
							</Link>
						</div>

						<div className={styles.integrateGrid}>
							{INTEGRATE_METHODS.map(({ tag, title, text, Icon, links }) => (
								<article key={title} className={styles.integrateCard}>
									<span className={styles.integrateIcon} aria-hidden="true">
										<Icon size={20} />
									</span>
									<span className={styles.integrateTag}>{tag}</span>
									<h3 className={styles.integrateTitle}>{title}</h3>
									<p className={styles.integrateText}>{text}</p>
									<div className={styles.integrateLinks}>
										{links.map((item) => (
											<Link key={item.to} className={styles.integrateLink} to={item.to}>
												<span>{item.label}</span>
												<ArrowUpRight size={13} aria-hidden="true" />
											</Link>
										))}
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				{/* UPGRADED AGENT-NATIVE SECTION */}
				<section className={styles.section} aria-labelledby="ai-mcp">
					<div className={styles.wrap}>
						<div className={styles.aiPanel}>
							<div className={styles.aiIntro}>
								<p className={styles.sectionEyebrow}>Agent-native integration</p>
								<h2 id="ai-mcp" className={styles.sectionTitle}>
									Start with your AI coding agent
								</h2>
								<p className={styles.sectionLede}>
									Connect Verifik&apos;s public MCP catalog to Cursor, Claude, VS Code, or Claude Code. Inspect exact input schemas and credit costs before any paid request.
								</p>
								<div className={styles.aiFacts} aria-label="MCP capabilities">
									<span>{coverage.documentedEndpointCount}+ documented country endpoints</span>
									<span>
										{coverage.countryCount} countries + {regionalScopeCount} regional scopes
									</span>
									<span>Free catalog discovery</span>
								</div>

								<div className={styles.promptBox}>
									<div className={styles.promptBar}>
										<span>Copyable agent integration prompt</span>
										<button
											type="button"
											className={styles.copyButton}
											onClick={() => copyPrompt("mcp-panel")}
										>
											{copiedTarget === "mcp-panel" ? (
												<Check size={13} aria-hidden="true" />
											) : (
												<Copy size={13} aria-hidden="true" />
											)}
											<span>{copiedTarget === "mcp-panel" ? "Copied" : "Copy prompt"}</span>
										</button>
									</div>
									<pre className={styles.promptCode}>
										<code>{MCP_PROMPT}</code>
									</pre>
								</div>

								<div className={styles.agentResourceRow}>
									<Link className={styles.resourcePill} to="/ai/skills/">
										<Sparkles size={14} aria-hidden="true" />
										<span>Agent Skills</span>
									</Link>
									<a
										className={styles.resourcePill}
										href="/llms.txt"
										target="_blank"
										rel="noreferrer"
									>
										<FileCode2 size={14} aria-hidden="true" />
										<span>llms.txt</span>
									</a>
									<a
										className={styles.resourcePill}
										href="/skill.md"
										target="_blank"
										rel="noreferrer"
									>
										<FileCode2 size={14} aria-hidden="true" />
										<span>skill.md</span>
									</a>
									<a
										className={styles.resourcePill}
										href="/openapi.json"
										target="_blank"
										rel="noreferrer"
									>
										<Code2 size={14} aria-hidden="true" />
										<span>openapi.json</span>
									</a>
								</div>
							</div>

							<div className={styles.aiSetup}>
								<div className={styles.transportTabs} role="tablist" aria-label="MCP connection type">
									{Object.entries(MCP_SETUP).map(([key, setup]) => (
										<button
											key={key}
											type="button"
											role="tab"
											aria-selected={mcpTransport === key}
											className={`${styles.transportTab} ${mcpTransport === key ? styles.transportTabActive : ""}`}
											onClick={() => setMcpTransport(key)}
										>
											{setup.label}
										</button>
									))}
								</div>
								<div role="tabpanel" className={styles.transportPanel}>
									<pre className={styles.setupCode}>
										<code>{MCP_SETUP[mcpTransport].code}</code>
									</pre>
									<p>{MCP_SETUP[mcpTransport].note}</p>
								</div>
								<ol className={styles.aiSteps}>
									<li>
										<span>1</span>
										<div>
											Create an account-scoped API token in{" "}
											<a
												href="https://ai.verifik.co/settings/api-key"
												target="_blank"
												rel="noreferrer"
											>
												Smart-Agent Settings → API Keys
											</a>
											.
										</div>
									</li>
									<li>
										<span>2</span>
										<div>Connect the hosted HTTP or local stdio MCP server.</div>
									</li>
									<li>
										<span>3</span>
										<div>
											Call <code>verifik_list_catalog</code> and <code>verifik_get_feature</code> (0 credits).
										</div>
									</li>
									<li>
										<span>4</span>
										<div>Approve any live credit-consuming request explicitly.</div>
									</li>
								</ol>
								<div className={styles.aiActions}>
									<Link className={styles.aiLink} to="/ai/mcp/">
										<span>Open MCP setup guide</span>
										<ArrowRight size={15} aria-hidden="true" />
									</Link>
									<a
										className={styles.aiTextLink}
										href="https://mcp.verifik.co"
										target="_blank"
										rel="noreferrer"
									>
										Visit mcp.verifik.co ↗
									</a>
								</div>
								<p className={styles.aiSafety}>
									<strong>Built-in spend safety:</strong> Catalog discovery is free. Agents are instructed to require explicit human approval before executing any credit-consuming check.
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* EXPLORE PRODUCTS BENTO GRID */}
				<section className={styles.sectionAlt} aria-labelledby="explore-apis">
					<div className={styles.wrap}>
						<div className={styles.sectionHeader}>
							<div>
								<p className={styles.sectionEyebrow}>Product Suite</p>
								<h2 id="explore-apis" className={styles.sectionTitle}>
									Explore the verification platform
								</h2>
								<p className={styles.sectionLede}>
									Deep technical guides, request schemas, error catalogs, and certified responses for every Verifik product.
								</p>
							</div>
							<Link className={styles.sectionLink} to="/demos/">
								<span>Try interactive Document Liveness demo</span>
								<ArrowRight size={15} aria-hidden="true" />
							</Link>
						</div>

						<div className={styles.productGrid}>
							{PRODUCTS.map(({ href, title, text, Icon }) => (
								<Link key={href} className={styles.productCard} to={href}>
									<div className={styles.productCardTop}>
										<span className={styles.productIcon} aria-hidden="true">
											<Icon size={20} />
										</span>
										<ArrowUpRight size={16} className={styles.productArrow} aria-hidden="true" />
									</div>
									<span className={styles.cardTitle}>{title}</span>
									<span className={styles.cardText}>{text}</span>
								</Link>
							))}
						</div>

						<div className={styles.hubRow}>
							<Link className={styles.hubCard} to="/demos/">
								<span className={styles.hubLeft}>
									<FlaskConical size={20} aria-hidden="true" />
									<span>
										<span className={styles.hubTitle}>Interactive Demos &amp; Simulators</span>
										<span className={styles.hubSub}>Document Liveness calibration lab &amp; flows</span>
									</span>
								</span>
								<ArrowRight size={16} aria-hidden="true" />
							</Link>

							<Link className={styles.hubCard} to="/sdks/">
								<span className={styles.hubLeft}>
									<Blocks size={20} aria-hidden="true" />
									<span>
										<span className={styles.hubTitle}>SDKs &amp; Integration Methods</span>
										<span className={styles.hubSub}>Hosted redirect, REST, OIDC, Mobile &amp; MCP</span>
									</span>
								</span>
								<ArrowRight size={16} aria-hidden="true" />
							</Link>

							<Link className={styles.hubCard} to="/changelog/">
								<span className={styles.hubLeft}>
									<History size={20} aria-hidden="true" />
									<span>
										<span className={styles.hubTitle}>API &amp; MCP Changelog</span>
										<span className={styles.hubSub}>New endpoints, biometrics, and coverage updates</span>
									</span>
								</span>
								<ArrowRight size={16} aria-hidden="true" />
							</Link>
						</div>
					</div>
				</section>
			</main>
		</Layout>
	);
}
