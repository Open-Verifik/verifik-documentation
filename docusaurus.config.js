// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

// i18n enabled: en (default), es

import { themes as prismThemes } from "prism-react-renderer";

const { CLIENT_REDIRECTS, SITEMAP_IGNORE_PATTERNS, shouldDropFromSitemap, lastmodByRoutePath, pathnameOf } = require("./src/seo/endpoint-canonicals");

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
	title: "Verifik",
	tagline: "Everything you need to verify & authenticate users faster and easier",
	favicon: "https://cdn.verifik.co/LogoNegroSolo.svg",
	onDuplicateRoutes: "ignore", // Legacy doc trees still overlap. Colombia endpoint duplicates are canonicalized in src/seo/endpoint-canonicals.js.

	// Additional favicon links and SEO metadata
	headTags: [
		{
			tagName: "meta",
			attributes: {
				name: "color-scheme",
				content: "light dark",
			},
		},
		{
			tagName: "link",
			attributes: {
				rel: "icon",
				type: "image/x-icon",
				href: "https://cdn.verifik.co/LogoNegroSolo.svg",
			},
		},
		{
			tagName: "link",
			attributes: {
				rel: "shortcut icon",
				type: "image/x-icon",
				href: "https://cdn.verifik.co/LogoNegroSolo.svg",
			},
		},
		{
			tagName: "link",
			attributes: {
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "https://cdn.verifik.co/LogoNegroSolo.svg",
			},
		},
		// SEO Meta Tags
		{
			tagName: "meta",
			attributes: {
				name: "keywords",
				content:
					"identity verification, KYC, KYB, biometric authentication, facial recognition, database screening, user onboarding, no-code verification, AML compliance, identity validation API, Verifik",
			},
		},
		{
			tagName: "meta",
			attributes: {
				name: "author",
				content: "Verifik",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:site_name",
				content: "Verifik Documentation",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:type",
				content: "website",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:locale",
				content: "en_US",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:locale:alternate",
				content: "es_ES",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:locale:alternate",
				content: "fr_FR",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:locale:alternate",
				content: "pt_BR",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:locale:alternate",
				content: "ko_KR",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:locale:alternate",
				content: "ja_JP",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:locale:alternate",
				content: "zh_CN",
			},
		},
		{
			tagName: "meta",
			attributes: {
				name: "twitter:card",
				content: "summary_large_image",
			},
		},
		{
			tagName: "meta",
			attributes: {
				name: "twitter:site",
				content: "@verifik",
			},
		},
		{
			tagName: "meta",
			attributes: {
				name: "twitter:creator",
				content: "@verifik",
			},
		},
		// Social Card Image (always English - simplified)
		// Using absolute URL to ensure proper social card display
		{
			tagName: "meta",
			attributes: {
				property: "og:image",
				content: "https://docs.verifik.co/img/verifik-social-card-en.jpg",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:image:url",
				content: "https://docs.verifik.co/img/verifik-social-card-en.jpg",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:image:secure_url",
				content: "https://docs.verifik.co/img/verifik-social-card-en.jpg",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:image:type",
				content: "image/jpeg",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:image:width",
				content: "1200",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:image:height",
				content: "630",
			},
		},
		{
			tagName: "meta",
			attributes: {
				property: "og:image:alt",
				content: "Verifik - Identity Verification & KYC Solutions",
			},
		},
		{
			tagName: "meta",
			attributes: {
				name: "twitter:image",
				content: "https://docs.verifik.co/img/verifik-social-card-en.jpg",
			},
		},
		{
			tagName: "meta",
			attributes: {
				name: "twitter:image:alt",
				content: "Verifik - Identity Verification & KYC Solutions",
			},
		},
	],

	// Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
	future: {
		v4: true, // Improve compatibility with the upcoming Docusaurus v4
		// Large multi-plugin docs tree: worker SSG can hang locally; keep other Faster flags.
		faster: {
			ssgWorkerThreads: false,
		},
	},

	// Set the production url of your site here
	url: "https://docs.verifik.co",
	// Set the /<baseUrl>/ pathname under which your site is served
	// For GitHub pages deployment, it is often '/<projectName>/'
	baseUrl: "/",
	trailingSlash: true,

	// GitHub pages deployment config.
	// If you aren't using GitHub pages, you don't need these.
	organizationName: "verifik", // Usually your GitHub org/user name.
	projectName: "verifik-documentation", // Usually your repo name.

	onBrokenLinks: "warn",

	// Docusaurus 3.10+ stricter MDX: keep HTML comments (blog <!-- truncate -->, generated files).
	markdown: {
		mermaid: true,
		mdx1Compat: {
			comments: true,
			admonitions: true,
			headingIds: true,
		},
	},

	// Internationalization configuration REMOVED
	// i18n removed to prevent /es prefix on Spanish routes
	// Spanish docs will be at /verifik-es/ instead of /es/docs-es/
	// Follow-up: move Spanish onto Docusaurus i18n so html lang is native.
	// Until then, src/plugins/hreflang-inject.js sets lang, og:locale, and hreflang.

	presets: [
		[
			"classic",
			/** @type {import('@docusaurus/preset-classic').Options} */
			({
				docs: {
					sidebarPath: "./sidebars.js",
					routeBasePath: "", // Remove /docs prefix for English
					// Please change this to your repo.
					// Remove this to remove the "edit this page" links.
					editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
				},
				blog: {
					showReadingTime: true,
					feedOptions: {
						type: "all",
						title: "Verifik Blog",
						description: "Zero Knowledge Face Proofs and Digital Identity Blog",
						copyright: `Copyright © ${new Date().getFullYear()} Verifik.`,
						language: "en",
					},
				},
				sitemap: {
					// null: the plugin's git-based lastmod overflows on this repo (build/ is committed).
					// createSitemapItems adds YYYY-MM-DD from the source file mtime.
					lastmod: null,
					ignorePatterns: SITEMAP_IGNORE_PATTERNS,
					async createSitemapItems(params) {
						const items = await params.defaultCreateSitemapItems(params);
						const lastmods = lastmodByRoutePath(params.routes);
						const fallback = new Date().toISOString().slice(0, 10);
						return items
							.filter((item) => !shouldDropFromSitemap(item.url))
							.map((item) => ({
								...item,
								lastmod: lastmods.get(pathnameOf(item.url)) || fallback,
							}));
					},
				},
				theme: {
					customCss: ["./src/css/tokens.css", "./src/css/custom.css"],
				},
			}),
		],
	],

	plugins: [
		require.resolve("./src/plugins/locale-theme-strings"),
		[
			"@docusaurus/plugin-client-redirects",
			{
				redirects: CLIENT_REDIRECTS,
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-es",
				path: "docs-es",
				routeBasePath: "verifik-es",
				sidebarPath: "./sidebars-es.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-es-old",
				path: "docs-es-old",
				routeBasePath: "docs-es",
				sidebarPath: "./sidebars-es-old.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-es-old-single",
				path: "docs-es-old-single",
				routeBasePath: "doc-es",
				sidebarPath: "./sidebars-es-old-single.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-fr",
				path: "docs-fr",
				routeBasePath: "verifik-fr",
				sidebarPath: "./sidebars-fr.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-pt",
				path: "docs-pt",
				routeBasePath: "verifik-pt",
				sidebarPath: "./sidebars-pt.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-ko",
				path: "docs-ko",
				routeBasePath: "verifik-ko",
				sidebarPath: "./sidebars-ko.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-ja",
				path: "docs-ja",
				routeBasePath: "verifik-ja",
				sidebarPath: "./sidebars-ja.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-zh",
				path: "docs-zh",
				routeBasePath: "verifik-zh",
				sidebarPath: "./sidebars-zh.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		[
			"@docusaurus/plugin-content-docs",
			{
				id: "docs-old-recursos",
				path: "docs-old-recursos",
				routeBasePath: "recursos",
				sidebarPath: "./sidebars-old-recursos.js",
				editUrl: "https://github.com/Open-Verifik/verifik-documentation/tree/main/",
			},
		],
		// Plugin to generate sitemap_index.xml for SEO requirements
		require.resolve("./src/plugins/sitemap-index.js"),
		// Inject hreflang into built HTML (keeps hreflang-manifest.json out of the client bundle)
		require.resolve("./src/plugins/hreflang-inject.js"),
	],

	themes: [
		"@docusaurus/theme-mermaid",
		[
			// @easyops-cn/docusaurus-search-local with smaller index files
			require.resolve("./src/plugins/compact-search"),
			/** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
			{
				hashed: true,
				indexBlog: true,
				indexPages: false,
				docsRouteBasePath: ["/", "verifik-es", "verifik-fr", "verifik-pt", "verifik-ko", "verifik-ja", "verifik-zh"],
				language: ["en", "es"],
				highlightSearchTermsOnTargetPage: true,
				explicitSearchResultPath: true,
				searchResultLimits: 12,
				searchResultContextMaxLength: 60,
				removeDefaultStopWordFilter: ["en"],
				searchContextByPaths: ["verifik-es", "verifik-fr", "verifik-pt", "verifik-ko", "verifik-ja", "verifik-zh"],
			},
		],
	],

	themeConfig:
		/** @type {import('@docusaurus/preset-classic').ThemeConfig} */
		({
			// SEO: Social card image removed - using headTags instead to avoid duplicate cards
			// image: "img/docusaurus-social-card.jpg", // Removed - using custom Verifik card in headTags
			colorMode: {
				defaultMode: "light",
				disableSwitch: false,
				respectPrefersColorScheme: true,
			},
			mermaid: {
				theme: {
					light: "neutral",
					dark: "dark",
				},
			},
			navbar: {
				logo: {
					alt: "Verifik Logo",
					src: "img/logo.svg",
					srcDark: "img/logo-dark.svg",
				},
				items: [
					{
						type: "dropdown",
						label: "Language",
						position: "left",
						className: "navbar-lang-dropdown",
						items: [
							{
								type: "doc",
								docId: "intro",
								label: "English",
							},
							{
								type: "doc",
								docId: "intro",
								docsPluginId: "docs-es",
								label: "Español",
							},
							{
								type: "doc",
								docId: "intro",
								docsPluginId: "docs-fr",
								label: "Français",
							},
							{
								type: "doc",
								docId: "intro",
								docsPluginId: "docs-pt",
								label: "Português",
							},
							{
								type: "doc",
								docId: "intro",
								docsPluginId: "docs-ko",
								label: "한국어",
							},
							{
								type: "doc",
								docId: "intro",
								docsPluginId: "docs-ja",
								label: "日本語",
							},
							{
								type: "doc",
								docId: "intro",
								docsPluginId: "docs-zh",
								label: "中文",
							},
						],
					},
					{
						type: "search",
						position: "right",
					},
					{
						type: "html",
						position: "right",
						className: "navbar-ask-ai-item",
						value:
							'<button type="button" class="verifik-ask-ai-btn" data-verifik-ask-ai="true" aria-label="Ask Verifik AI (Command+I)"><svg class="verifik-ask-ai-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg><span>Ask AI</span><kbd class="verifik-kbd">⌘I</kbd></button>',
					},
					{
						href: "https://ai.verifik.co/smart-monitor/status-check",
						label: "Status",
						position: "right",
						className: "navbar-status-link",
					},
					{
						href: "https://github.com/Open-Verifik/verifik-documentation",
						label: "GitHub",
						position: "right",
						className: "navbar-github-link",
					},
					{
						href: "https://ai.verifik.co",
						label: "Smart-Agent →",
						position: "right",
						className: "navbar-cta-pill",
					},
				],
				hideOnScroll: false,
			},
			footer: {
				style: "light",
				links: [],
				copyright: `Copyright © ${new Date().getFullYear()} Verifik. All rights reserved.`,
			},
			prism: {
				theme: prismThemes.github,
				darkTheme: prismThemes.dracula,
				additionalLanguages: ["bash", "json", "php", "java", "csharp", "go", "python", "http", "yaml"],
			},
			sidebar: {
				hideable: false,
			},
			docs: {
				sidebar: {
					hideable: false,
				},
			},
		}),
};

export default config;
