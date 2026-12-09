import React, { useState } from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./index.module.css";

/**
 * Server-rendered docs homepage. Crawlers need real HTML here: a single H1,
 * the title and description on Layout, and ordinary links. Do not redirect.
 *
 * Locale routes come from the docs plugins in docusaurus.config.js
 * (routeBasePath), not from Docusaurus i18n. English and Spanish are the
 * primary paths. The other navbar languages are secondary links.
 *
 * Official CCPA / GDPR / iBeta / HIPAA badge files are not in static/.
 * The trust row is a typographic treatment of those same standards.
 *
 * Hero photo is the verifik.co landing image (wp-content/uploads/2026/07/gggggg.webp),
 * with the mobile crop from cell.webp. The facial-scan mesh is part of that photo.
 */

const OTHER_LOCALES = [
	{ href: "/verifik-fr/intro", label: "Français" },
	{ href: "/verifik-pt/intro", label: "Português" },
	{ href: "/verifik-ko/intro", label: "한국어" },
	{ href: "/verifik-ja/intro", label: "日本語" },
	{ href: "/verifik-zh/intro", label: "中文" },
];

const QUICK_LINKS = [
	{
		href: "/identity/colombia",
		locale: "EN",
		text: "Colombia ID verification API (cédula / Registraduría)",
	},
	{
		href: "/verifik-es/identidad/colombia",
		locale: "ES",
		text: "API para validar cédula en Colombia (Registraduría)",
	},
	{
		href: "/identity/mexico-ine",
		locale: "EN",
		text: "Mexico INE verification API (lista nominal)",
	},
	{
		href: "/verifik-es/identity/mexico-ine",
		locale: "ES",
		text: "API para validar INE en México (lista nominal)",
	},
];

const PRODUCTS = [
	{
		href: "/identity/ekyc-identity-verification-guide",
		title: "Identity",
		text: "Government ID and KYC checks against official sources.",
		icon: "id",
	},
	{
		href: "/resources/document-liveness",
		title: "Document Liveness",
		text: "Detect screen replays, printed copies, portrait swaps, and digital edits in one API call.",
		icon: "docLiveness",
	},
	{
		href: "/smartenroll",
		title: "Biometrics & Smart Enroll",
		text: "Face liveness, comparison, and no-code onboarding.",
		icon: "face",
	},
	{
		href: "/smart-scan",
		title: "Document Scanning & OCR",
		text: "Extract structured identity fields, barcodes, and MRZ data ready for validation.",
		icon: "scan",
	},
	{
		href: "/smartaccess",
		title: "SmartAccess",
		text: "Passwordless OTP, face liveness, and zero-knowledge HumanID login.",
		icon: "lock",
	},
	{
		href: "/business-validation/kyb-business-verification-guide",
		title: "Business",
		text: "Company records and KYB verification by country.",
		icon: "business",
	},
	{
		href: "/vehicle-validation/vehicle-data-verification-guide",
		title: "Vehicles",
		text: "Plate, VIN, and registration lookups.",
		icon: "vehicle",
	},
	{
		href: "/background-check",
		title: "Background checks",
		text: "Criminal and watchlist screening where available.",
		icon: "shield",
	},
	{
		href: "/smart-reports",
		title: "SmartReports & Batch",
		text: "Scored HTML/PDF verification dossiers and asynchronous bulk checks.",
		icon: "reports",
	},
];

const MCP_PROMPT =
	"Use Verifik MCP to connect this application to Verifik identity, business, vehicle, biometric, and background-check APIs. Start with verifik_list_catalog and verifik_get_feature before any paid call. Never print or commit the Verifik token. If a documented sandbox is not available, stop for human approval before a credit-consuming request.";

const MCP_SETUP = {
	hosted: {
		label: "Hosted MCP",
		code: "https://mcp.verifik.co/mcp\nAuthorization: Bearer $VERIFIK_API_TOKEN",
		note: "Connect from any Streamable HTTP MCP client. The token is sent per request and is never used as a shared server credential.",
	},
	local: {
		label: "Local MCP",
		code: "VERIFIK_API_TOKEN=YOUR_TOKEN npx -y @verifik/mcp",
		note: "Runs over stdio on your machine and reads the token from VERIFIK_API_TOKEN.",
	},
};

function ArrowIcon() {
	return (
		<svg viewBox="0 0 20 20" aria-hidden="true" className={styles.arrow}>
			<path
				d="M4 10h12M11 5l5 5-5 5"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.7"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function ProductIcon({ name }) {
	const common = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.7,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": true,
		className: styles.productSvg,
	};
	if (name === "id") {
		return (
			<svg {...common}>
				<rect x="3" y="5" width="18" height="14" rx="2.5" />
				<circle cx="9" cy="12" r="2" />
				<path d="M14 10h4M14 14h3" />
			</svg>
		);
	}
	if (name === "face") {
		return (
			<svg {...common}>
				<circle cx="12" cy="12" r="8" />
				<path d="M8.5 10.5v1M15.5 10.5v1M9 15c.8.7 1.8 1 3 1s2.2-.3 3-1" />
				<path d="M4 9V6.5A2.5 2.5 0 0 1 6.5 4H9M20 9V6.5A2.5 2.5 0 0 0 17.5 4H15M4 15v2.5A2.5 2.5 0 0 0 6.5 20H9M20 15v2.5a2.5 2.5 0 0 1-2.5 2.5H15" />
			</svg>
		);
	}
	if (name === "business") {
		return (
			<svg {...common}>
				<path d="M4 20V7.5A1.5 1.5 0 0 1 5.5 6H14v14" />
				<path d="M14 10h4.5A1.5 1.5 0 0 1 20 11.5V20" />
				<path d="M8 10h2M8 14h2M4 20h16" />
			</svg>
		);
	}
	if (name === "vehicle") {
		return (
			<svg {...common}>
				<path d="M4 15h16v3a1 1 0 0 1-1 1h-1.2a1.8 1.8 0 0 1-3.6 0H9.8a1.8 1.8 0 0 1-3.6 0H5a1 1 0 0 1-1-1v-3Z" />
				<path d="M5.2 15 7 9.8A2 2 0 0 1 8.9 8.5h6.2A2 2 0 0 1 17 9.8L18.8 15" />
			</svg>
		);
	}
	if (name === "docLiveness") {
		return (
			<svg {...common}>
				<path d="M14 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8.5L14 3.5Z" />
				<path d="M14 3.5V8.5h5" />
				<path d="m9.2 14.3 1.9 1.9 3.8-4" />
			</svg>
		);
	}
	if (name === "scan") {
		return (
			<svg {...common}>
				<path d="M4 8V6a2 2 0 0 1 2-2h2M20 8V6a2 2 0 0 0-2-2h-2M4 16v2a2 2 0 0 0 2 2h2M20 16v2a2 2 0 0 1-2 2h-2" />
				<path d="M5 12h14" />
			</svg>
		);
	}
	if (name === "reports") {
		return (
			<svg {...common}>
				<path d="M14 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8.5L14 3.5Z" />
				<path d="M14 3.5V8.5h5M9 16v-3M12 16v-5M15 16v-2" />
			</svg>
		);
	}
	if (name === "lock") {
		return (
			<svg {...common}>
				<rect x="5" y="11" width="14" height="9" rx="2.5" />
				<path d="M8 11V8a4 4 0 0 1 8 0v3" />
			</svg>
		);
	}
	return (
		<svg {...common}>
			<path d="M12 3.5 5 6.2v5.3c0 3.6 2.4 6.4 7 8 4.6-1.6 7-4.4 7-8V6.2L12 3.5Z" />
			<path d="M9 12.1 11 14l4-4.2" />
		</svg>
	);
}

function TrustMark({ kind }) {
	if (kind === "lock") {
		return (
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<rect x="6" y="11" width="12" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
				<path d="M8.5 11V8.5a3.5 3.5 0 0 1 7 0V11" fill="none" stroke="currentColor" strokeWidth="1.7" />
			</svg>
		);
	}
	if (kind === "scan") {
		return (
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
				<path d="M5 9V6.5A1.5 1.5 0 0 1 6.5 5H9M19 9V6.5A1.5 1.5 0 0 0 17.5 5H15M5 15v2.5A1.5 1.5 0 0 0 6.5 19H9M19 15v2.5a1.5 1.5 0 0 1-1.5 1.5H15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
			</svg>
		);
	}
	if (kind === "plus") {
		return (
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M12 7v10M7 12h10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
				<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.7" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d="M12 4.2 5.5 6.6v5c0 3.3 2.2 5.8 6.5 7.4 4.3-1.6 6.5-4.1 6.5-7.4v-5L12 4.2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
		</svg>
	);
}

export default function Home() {
	const heroDesktop = useBaseUrl("/img/home/hero-1920.webp");
	const heroDesktopSmall = useBaseUrl("/img/home/hero-1280.webp");
	const heroMobile = useBaseUrl("/img/home/hero-mobile.webp");
	const [mcpTransport, setMcpTransport] = useState("hosted");
	const [copyStatus, setCopyStatus] = useState("");

	const copyMcpPrompt = async () => {
		try {
			await navigator.clipboard.writeText(MCP_PROMPT);
			setCopyStatus("Prompt copied");
		} catch (error) {
			setCopyStatus("Copy unavailable — select the prompt below");
		}
	};

	return (
		<Layout
			title="API documentation"
			description="Verifik API documentation for identity verification, KYC, KYB, and background checks in Colombia, Mexico, and other countries."
		>
			<main className={styles.page}>
				<section className={styles.hero}>
					<picture className={styles.heroPhoto}>
						<source media="(max-width: 700px)" srcSet={heroMobile} type="image/webp" />
						<source srcSet={`${heroDesktopSmall} 1280w, ${heroDesktop} 1920w`} sizes="100vw" type="image/webp" />
						<img
							src={heroDesktop}
							alt="Person in an office holding a phone, with a facial-scan overlay"
							width={1920}
							height={992}
							fetchPriority="high"
							decoding="async"
						/>
					</picture>
					<div className={styles.wrap}>
						<div className={styles.heroCopy}>
								<p className={styles.eyebrow}>Identity · Document Liveness · Biometrics · Business · Vehicles · Background checks</p>
								<h1 className={styles.title}>
									<span className={styles.brand}>Verifik</span>
									<span className={styles.titleLine}>API documentation</span>
									<span className={styles.titleLine}>
										for <em>every</em>
									</span>
									<span className={styles.titleLine}>verification need</span>
								</h1>
								<p className={styles.subtitle}>
									Connect Verifik to your product with clear API references, guided verification flows, and agent-ready MCP tools across identity, business, vehicle, biometric, and background checks.
								</p>
								<div className={styles.ctaRow}>
									<Link className={styles.cta} to="/intro">
										Start building
										<ArrowIcon />
									</Link>
									<Link className={`${styles.cta} ${styles.ctaSecondary}`} to="/api-reference/overview">
										API Reference
										<ArrowIcon />
									</Link>
									<a className={`${styles.cta} ${styles.ctaSecondary}`} href="#ai-mcp">
										Start with AI / MCP
										<ArrowIcon />
									</a>
								</div>
								<nav className={styles.langNav} aria-label="Other languages">
									<span className={styles.langLabel}>Other languages</span>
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
										<TrustMark kind="shield" />
										CCPA
									</li>
									<li>
										<TrustMark kind="lock" />
										GDPR
									</li>
									<li>
										<TrustMark kind="scan" />
										iBeta
									</li>
									<li>
										<TrustMark kind="plus" />
										HIPAA
									</li>
								</ul>
							</div>
					</div>
				</section>

				<section className={styles.aiSection} aria-labelledby="ai-mcp">
					<div className={styles.wrap}>
						<div className={styles.aiPanel}>
							<div className={styles.aiIntro}>
								<p className={styles.aiEyebrow}>Agent-native integration</p>
								<h2 id="ai-mcp">Start with your AI coding agent</h2>
								<p className={styles.aiLede}>
									Connect Verifik&apos;s public MCP catalog to Cursor, Claude, VS Code, Claude Code, or another MCP client. Discover available checks and schemas before any paid request.
								</p>
								<div className={styles.aiFacts} aria-label="MCP capabilities">
									<span>409 APIs</span>
									<span>51 countries</span>
									<span>Free catalog discovery</span>
								</div>
								<div className={styles.promptBox}>
									<div className={styles.promptBar}>
										<span>Copyable integration prompt</span>
										<button type="button" className={styles.copyButton} onClick={copyMcpPrompt}>
											{copyStatus === "Prompt copied" ? "Copied" : "Copy prompt"}
										</button>
									</div>
									<pre className={styles.promptCode}><code>{MCP_PROMPT}</code></pre>
									<p className={styles.copyStatus} aria-live="polite">{copyStatus}</p>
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
									<pre className={styles.setupCode}><code>{MCP_SETUP[mcpTransport].code}</code></pre>
									<p>{MCP_SETUP[mcpTransport].note}</p>
								</div>
								<ol className={styles.aiSteps}>
									<li>
										<span>1</span>
										<div>Create an API token in Smart-Agent.</div>
									</li>
									<li>
										<span>2</span>
										<div>Connect the hosted or local MCP server.</div>
									</li>
									<li>
										<span>3</span>
										<div>
											Call <code>verifik_list_catalog</code> and <code>verifik_get_feature</code>.
										</div>
									</li>
									<li>
										<span>4</span>
										<div>Approve any credit-consuming request explicitly.</div>
									</li>
								</ol>
								<div className={styles.aiActions}>
									<Link className={styles.aiLink} to="/ai/mcp">
										Open MCP setup guide
										<ArrowIcon />
									</Link>
									<a className={styles.aiTextLink} href="https://mcp.verifik.co" target="_blank" rel="noreferrer">
										Visit MCP server
									</a>
								</div>
								<p className={styles.aiSafety}>
									<strong>No paid call yet.</strong> A general public sandbox key is not currently published. The MCP flow starts with catalog discovery and requires human confirmation before a live credit-consuming call.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className={styles.section} aria-labelledby="popular-endpoints">
					<div className={styles.wrap}>
						<h2 id="popular-endpoints">Popular endpoints</h2>
						<p className={styles.lede}>Colombia cédula and Mexico INE, in English and Spanish.</p>
						<div className={styles.quickGrid}>
							{QUICK_LINKS.map((item) => (
								<article key={item.href} className={styles.quick}>
									<span className={styles.quickLocale} aria-hidden="true">
										{item.locale}
									</span>
									<Link className={styles.quickAnchor} to={item.href}>
										{item.text}
									</Link>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className={styles.sectionAlt} aria-labelledby="explore-apis">
					<div className={styles.wrap}>
						<h2 id="explore-apis">Explore the APIs</h2>
						<p className={styles.lede}>Guides for the products behind the reference.</p>
						<div className={styles.productGrid}>
							{PRODUCTS.map((product) => (
								<Link key={product.href} className={styles.card} to={product.href}>
									<span className={styles.icon}>
										<ProductIcon name={product.icon} />
									</span>
									<span className={styles.cardTitle}>{product.title}</span>
									<span className={styles.cardText}>{product.text}</span>
								</Link>
							))}
						</div>
					</div>
				</section>
			</main>
		</Layout>
	);
}
