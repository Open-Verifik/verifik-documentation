import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Lock, Server, SlidersHorizontal, Terminal } from "lucide-react";
import styles from "./styles.module.css";

const COUNTRIES = [
	"Colombia",
	"Mexico",
	"Peru",
	"Chile",
	"Brazil",
	"Argentina",
	"USA",
	"Spain",
];

const CATEGORIES = [
	{ id: "identity", label: "Identity (KYC)" },
	{ id: "business", label: "Business (KYB)" },
	{ id: "vehicle", label: "Vehicle" },
	{ id: "background", label: "Background / AML" },
];

const OUTPUT_TABS = [
	{ id: "mcpJson", label: "mcp.json (Cursor / Windsurf)" },
	{ id: "claudeCli", label: "Claude Code CLI" },
	{ id: "vsCode", label: "VS Code (.vscode/mcp.json)" },
];

const BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

// SSR-safe UTF-8 to Base64 encoder (works identically in Node SSG and browser)
function encodeBase64Utf8(str) {
	const bytes = [];
	for (let i = 0; i < str.length; i += 1) {
		let code = str.charCodeAt(i);
		if (code < 0x80) {
			bytes.push(code);
		} else if (code < 0x800) {
			bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
		} else {
			bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
		}
	}
	let result = "";
	for (let i = 0; i < bytes.length; i += 3) {
		const b0 = bytes[i];
		const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
		const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
		const triplet = (b0 << 16) | (b1 << 8) | b2;
		result += BASE64_CHARS[(triplet >> 18) & 0x3f];
		result += BASE64_CHARS[(triplet >> 12) & 0x3f];
		result += i + 1 < bytes.length ? BASE64_CHARS[(triplet >> 6) & 0x3f] : "=";
		result += i + 2 < bytes.length ? BASE64_CHARS[triplet & 0x3f] : "=";
	}
	return result;
}

export function McpConfigBuilder() {
	const [transport, setTransport] = useState("hosted"); // "hosted" | "local"
	const [readOnly, setReadOnly] = useState(false);
	const [selectedCountries, setSelectedCountries] = useState([]);
	const [selectedCategories, setSelectedCategories] = useState([]);
	const [activeTab, setActiveTab] = useState("mcpJson");
	const [copied, setCopied] = useState(false);

	const timerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
				timerRef.current = null;
			}
		};
	}, []);

	const toggleCountry = useCallback((country) => {
		setSelectedCountries((prev) =>
			prev.includes(country) ? prev.filter((item) => item !== country) : [...prev, country],
		);
	}, []);

	const toggleCategory = useCallback((cat) => {
		setSelectedCategories((prev) =>
			prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat],
		);
	}, []);

	const resetFilters = useCallback(() => {
		setReadOnly(false);
		setSelectedCountries([]);
		setSelectedCategories([]);
	}, []);

	const generated = useMemo(() => {
		const countryCsv = selectedCountries.join(",");
		const categoryCsv = selectedCategories.join(",");

		// Build Hosted Streamable HTTP URL & headers
		const queryParams = [];
		if (readOnly) queryParams.push("read_only=1");
		if (countryCsv) queryParams.push(`country=${encodeURIComponent(countryCsv)}`);
		if (categoryCsv) queryParams.push(`base_category=${encodeURIComponent(categoryCsv)}`);
		const hostedUrl = queryParams.length
			? `https://mcp.verifik.co/mcp?${queryParams.join("&")}`
			: "https://mcp.verifik.co/mcp";

		const hostedHeaders = {
			Authorization: "Bearer YOUR_VERIFIK_API_TOKEN",
		};
		if (readOnly) hostedHeaders["x-verifik-read-only"] = "true";
		if (countryCsv) hostedHeaders["x-verifik-country"] = countryCsv;
		if (categoryCsv) hostedHeaders["x-verifik-base-category"] = categoryCsv;

		const localEnv = {
			VERIFIK_API_TOKEN: "YOUR_VERIFIK_API_TOKEN",
			VERIFIK_API_BASE: "https://api.verifik.co",
		};
		if (readOnly) localEnv.VERIFIK_MCP_READ_ONLY = "true";
		if (countryCsv) localEnv.VERIFIK_MCP_COUNTRY = countryCsv;
		if (categoryCsv) localEnv.VERIFIK_MCP_BASE_CATEGORY = categoryCsv;

		// 1. mcp.json (Cursor / Windsurf / Claude Desktop)
		const cursorServerObj =
			transport === "hosted"
				? {
						url: hostedUrl,
						headers: hostedHeaders,
					}
				: {
						command: "npx",
						args: ["-y", "@verifik/mcp"],
						env: localEnv,
					};

		const mcpJson = JSON.stringify(
			{
				mcpServers: {
					verifik: cursorServerObj,
				},
			},
			null,
			2,
		);

		// 2. Claude Code CLI
		let claudeCli = "";
		if (transport === "hosted") {
			const headerFlags = [
				`  --header "Authorization: Bearer $VERIFIK_API_TOKEN"`,
				...(readOnly ? [`  --header "x-verifik-read-only: true"`] : []),
				...(countryCsv ? [`  --header "x-verifik-country: ${countryCsv}"`] : []),
				...(categoryCsv ? [`  --header "x-verifik-base-category: ${categoryCsv}"`] : []),
			];
			claudeCli = `claude mcp add --transport http verifik "${hostedUrl}" \\\n${headerFlags.join(" \\\n")}`;
		} else {
			const envFlags = [
				`-e VERIFIK_API_TOKEN="$VERIFIK_API_TOKEN"`,
				`-e VERIFIK_API_BASE="https://api.verifik.co"`,
				...(readOnly ? [`-e VERIFIK_MCP_READ_ONLY="true"`] : []),
				...(countryCsv ? [`-e VERIFIK_MCP_COUNTRY="${countryCsv}"`] : []),
				...(categoryCsv ? [`-e VERIFIK_MCP_BASE_CATEGORY="${categoryCsv}"`] : []),
			];
			claudeCli = `claude mcp add verifik ${envFlags.join(" ")} -- npx -y @verifik/mcp`;
		}

		// 3. VS Code (.vscode/mcp.json)
		const vsCodeServerObj =
			transport === "hosted"
				? {
						type: "http",
						url: hostedUrl,
						headers: {
							...hostedHeaders,
							Authorization: "Bearer ${input:verifikToken}",
						},
					}
				: {
						type: "stdio",
						command: "npx",
						args: ["-y", "@verifik/mcp"],
						env: {
							...localEnv,
							VERIFIK_API_TOKEN: "${input:verifikToken}",
						},
					};

		const vsCode = JSON.stringify(
			{
				inputs: [
					{
						type: "promptString",
						id: "verifikToken",
						description: "Verifik API Token (ai.verifik.co -> Settings -> API Tokens)",
						password: true,
					},
				],
				servers: {
					verifik: vsCodeServerObj,
				},
			},
			null,
			2,
		);

		// Deep links for Cursor and VS Code
		const cursorDeeplink = `cursor://anysphere.cursor-deeplink/mcp/install?name=verifik&config=${encodeURIComponent(
			encodeBase64Utf8(JSON.stringify(cursorServerObj)),
		)}`;

		const vsCodeDeeplink = `vscode:mcp/install?${encodeURIComponent(
			JSON.stringify({
				name: "verifik",
				...vsCodeServerObj,
			}),
		)}`;

		return {
			mcpJson,
			claudeCli,
			vsCode,
			cursorDeeplink,
			vsCodeDeeplink,
		};
	}, [transport, readOnly, selectedCountries, selectedCategories]);

	const activeSnippet = generated[activeTab] || generated.mcpJson;
	const hasFilters = readOnly || selectedCountries.length > 0 || selectedCategories.length > 0;

	const handleCopy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(activeSnippet);
			setCopied(true);
			if (timerRef.current) clearTimeout(timerRef.current);
			timerRef.current = setTimeout(() => {
				setCopied(false);
				timerRef.current = null;
			}, 2200);
		} catch {
			// Ignore clipboard permission errors
		}
	}, [activeSnippet]);

	return (
		<section className={styles.builder} aria-label="Interactive Verifik MCP Config Builder">
			<div className={styles.topBar}>
				<div className={styles.titleRow}>
					<SlidersHorizontal size={16} aria-hidden="true" />
					<h3 className={styles.heading}>Interactive MCP Config Builder</h3>
					<span className={styles.pill}>Live generator</span>
				</div>
				<div className={styles.installLinks}>
					<a href={generated.cursorDeeplink} className={styles.installBtn}>
						<Terminal size={13} aria-hidden="true" />
						<span>Install in Cursor</span>
						<ExternalLink size={11} aria-hidden="true" />
					</a>
					<a href={generated.vsCodeDeeplink} className={styles.installBtn}>
						<Terminal size={13} aria-hidden="true" />
						<span>Install in VS Code</span>
						<ExternalLink size={11} aria-hidden="true" />
					</a>
				</div>
			</div>

			<div className={styles.controlsGrid}>
				<div className={styles.controlGroup}>
					<span className={styles.label}>
						<Server size={13} aria-hidden="true" /> Transport
					</span>
					<div className={styles.segmented} role="radiogroup" aria-label="MCP transport mode">
						<button
							type="button"
							role="radio"
							aria-checked={transport === "hosted"}
							className={`${styles.segBtn} ${transport === "hosted" ? styles.segBtnActive : ""}`}
							onClick={() => setTransport("hosted")}
						>
							Hosted Streamable HTTP
						</button>
						<button
							type="button"
							role="radio"
							aria-checked={transport === "local"}
							className={`${styles.segBtn} ${transport === "local" ? styles.segBtnActive : ""}`}
							onClick={() => setTransport("local")}
						>
							Local stdio (npx)
						</button>
					</div>
				</div>

				<div className={styles.controlGroup}>
					<span className={styles.label}>
						<Lock size={13} aria-hidden="true" /> Safety Guardrail
					</span>
					<label className={styles.toggleRow}>
						<input
							type="checkbox"
							checked={readOnly}
							onChange={(e) => setReadOnly(e.target.checked)}
							className={styles.checkbox}
						/>
						<span>
							<strong>Read-only mode</strong> (disables POST &amp; DELETE tools)
						</span>
					</label>
				</div>

				<div className={styles.controlGroupFull}>
					<div className={styles.labelRow}>
						<span className={styles.label}>Country Scope (optional — narrows tool surface)</span>
						{hasFilters && (
							<button type="button" className={styles.resetBtn} onClick={resetFilters}>
								Reset filters
							</button>
						)}
					</div>
					<div className={styles.chipWrap}>
						{COUNTRIES.map((country) => {
							const active = selectedCountries.includes(country);
							return (
								<button
									key={country}
									type="button"
									aria-pressed={active}
									className={`${styles.chip} ${active ? styles.chipActive : ""}`}
									onClick={() => toggleCountry(country)}
								>
									{country}
								</button>
							);
						})}
					</div>
				</div>

				<div className={styles.controlGroupFull}>
					<span className={styles.label}>Category Scope (optional)</span>
					<div className={styles.chipWrap}>
						{CATEGORIES.map((cat) => {
							const active = selectedCategories.includes(cat.id);
							return (
								<button
									key={cat.id}
									type="button"
									aria-pressed={active}
									className={`${styles.chip} ${active ? styles.chipActive : ""}`}
									onClick={() => toggleCategory(cat.id)}
								>
									{cat.label}
								</button>
							);
						})}
					</div>
				</div>
			</div>

			<div className={styles.outputShell}>
				<div className={styles.outputTabs} role="tablist" aria-label="Generated MCP configuration format">
					<div className={styles.tabGroup}>
						{OUTPUT_TABS.map((tab) => (
							<button
								key={tab.id}
								type="button"
								role="tab"
								aria-selected={activeTab === tab.id}
								className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ""}`}
								onClick={() => setActiveTab(tab.id)}
							>
								{tab.label}
							</button>
						))}
					</div>
					<button type="button" className={styles.copyBtn} onClick={handleCopy}>
						{copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
						<span>{copied ? "Copied" : "Copy config"}</span>
					</button>
				</div>
				<pre className={styles.codeBlock}>
					<code className={styles.codeInner}>{activeSnippet}</code>
				</pre>
			</div>
		</section>
	);
}

export default McpConfigBuilder;
