import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, ExternalLink, KeyRound, Lock, Server, SlidersHorizontal, Terminal } from "lucide-react";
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
	{ id: "identity", label: { en: "Identity (KYC)", es: "Identidad (KYC)", fr: "Identité (KYC)", pt: "Identidade (KYC)", ko: "신원 (KYC)", ja: "本人確認 (KYC)", zh: "身份 (KYC)" } },
	{ id: "business", label: { en: "Business (KYB)", es: "Empresas (KYB)", fr: "Entreprises (KYB)", pt: "Empresas (KYB)", ko: "기업 (KYB)", ja: "企業 (KYB)", zh: "企业 (KYB)" } },
	{ id: "transit", label: { en: "Transit & Vehicles", es: "Tránsito y Vehículos", fr: "Circulation et véhicules", pt: "Trânsito e veículos", ko: "교통 및 차량", ja: "交通と車両", zh: "交通与车辆" } },
	{ id: "background_check", label: { en: "Background / AML", es: "Antecedentes / AML", fr: "Antécédents / AML", pt: "Antecedentes / AML", ko: "신원 조회 / AML", ja: "身元調査 / AML", zh: "背景调查 / AML" } },
	{ id: "verification", label: { en: "Verification", es: "Verificación", fr: "Vérification", pt: "Verificação", ko: "검증", ja: "検証", zh: "验证" } },
	{ id: "OCR", label: { en: "OCR & Scanning", es: "OCR y Escaneo", fr: "OCR et numérisation", pt: "OCR e digitalização", ko: "OCR 및 스캔", ja: "OCR とスキャン", zh: "OCR 与扫描" } },
];

const OUTPUT_TABS = [
	{ id: "antigravity", label: "Antigravity Plugin" },
	{ id: "mcpJson", label: "mcp.json (Cursor / Windsurf)" },
	{ id: "claudeCli", label: "Claude Code CLI" },
	{ id: "vsCode", label: "VS Code (.vscode/mcp.json)" },
	{ id: "zed", label: "Zed (settings.json)" },
];

const COPY = {
	en: {
		ariaLabel: "Interactive Verifik MCP Config Builder",
		heading: "Interactive MCP Config Builder",
		pill: "Live generator",
		installCursor: "Install in Cursor",
		installVsCode: "Install in VS Code",
		transport: "Transport",
		hosted: "Hosted Streamable HTTP",
		local: "Local stdio (npx)",
		authMode: "Authentication",
		oauth: "OAuth 2.1 (Browser Sign-In)",
		bearer: "Bearer Token (API Key)",
		guardrail: "Safety Guardrail",
		readOnlyStrong: "Read-only mode",
		readOnlyDesc: "(disables POST & DELETE tools)",
		countryScope: "Country Scope (optional — narrows tool surface)",
		categoryScope: "Category Scope (optional — base_category)",
		resetFilters: "Reset filters",
		copied: "Copied",
		copyConfig: "Copy config",
	},
	es: {
		ariaLabel: "Generador Interactivo de Configuración MCP de Verifik",
		heading: "Generador Interactivo de Configuración MCP",
		pill: "En vivo",
		installCursor: "Instalar en Cursor",
		installVsCode: "Instalar en VS Code",
		transport: "Transporte",
		hosted: "HTTP Transmitible Alojado",
		local: "Stdio local (npx)",
		authMode: "Autenticación",
		oauth: "OAuth 2.1 (Inicio en navegador)",
		bearer: "Bearer Token (API Key)",
		guardrail: "Control de Seguridad",
		readOnlyStrong: "Modo solo lectura",
		readOnlyDesc: "(desactiva herramientas POST y DELETE)",
		countryScope: "Alcance por País (opcional — acota las herramientas)",
		categoryScope: "Alcance por Categoría (opcional — base_category)",
		resetFilters: "Restablecer filtros",
		copied: "Copiado",
		copyConfig: "Copiar config",
	},
	fr: {
		ariaLabel: "Générateur interactif de configuration MCP de Verifik",
		heading: "Générateur interactif de configuration MCP",
		pill: "En direct",
		installCursor: "Installer dans Cursor",
		installVsCode: "Installer dans VS Code",
		transport: "Transport",
		hosted: "HTTP diffusable hébergé",
		local: "Stdio local (npx)",
		authMode: "Authentification",
		oauth: "OAuth 2.1 (connexion dans le navigateur)",
		bearer: "Bearer Token (clé API)",
		guardrail: "Protection",
		readOnlyStrong: "Mode lecture seule",
		readOnlyDesc: "(désactive les outils POST et DELETE)",
		countryScope: "Pays (facultatif, réduit la liste d'outils)",
		categoryScope: "Catégories (facultatif, base_category)",
		resetFilters: "Réinitialiser les filtres",
		copied: "Copié",
		copyConfig: "Copier la config",
	},
	pt: {
		ariaLabel: "Gerador interativo de configuração MCP da Verifik",
		heading: "Gerador interativo de configuração MCP",
		pill: "Ao vivo",
		installCursor: "Instalar no Cursor",
		installVsCode: "Instalar no VS Code",
		transport: "Transporte",
		hosted: "HTTP transmissível hospedado",
		local: "Stdio local (npx)",
		authMode: "Autenticação",
		oauth: "OAuth 2.1 (login no navegador)",
		bearer: "Bearer Token (chave de API)",
		guardrail: "Proteção",
		readOnlyStrong: "Modo somente leitura",
		readOnlyDesc: "(desativa as ferramentas POST e DELETE)",
		countryScope: "Países (opcional, reduz a lista de ferramentas)",
		categoryScope: "Categorias (opcional, base_category)",
		resetFilters: "Limpar filtros",
		copied: "Copiado",
		copyConfig: "Copiar config",
	},
	ko: {
		ariaLabel: "Verifik 대화형 MCP 설정 생성기",
		heading: "대화형 MCP 설정 생성기",
		pill: "실시간",
		installCursor: "Cursor에 설치",
		installVsCode: "VS Code에 설치",
		transport: "전송 방식",
		hosted: "호스팅된 스트리밍 HTTP",
		local: "로컬 stdio (npx)",
		authMode: "인증",
		oauth: "OAuth 2.1 (브라우저 로그인)",
		bearer: "Bearer 토큰 (API 키)",
		guardrail: "안전 설정",
		readOnlyStrong: "읽기 전용 모드",
		readOnlyDesc: "(POST 및 DELETE 도구 비활성화)",
		countryScope: "국가 범위 (선택 사항, 도구 목록 축소)",
		categoryScope: "카테고리 범위 (선택 사항, base_category)",
		resetFilters: "필터 초기화",
		copied: "복사됨",
		copyConfig: "설정 복사",
	},
	ja: {
		ariaLabel: "Verifik 対話型 MCP 設定ジェネレーター",
		heading: "対話型 MCP 設定ジェネレーター",
		pill: "リアルタイム",
		installCursor: "Cursor にインストール",
		installVsCode: "VS Code にインストール",
		transport: "接続方式",
		hosted: "ホスト型ストリーミング HTTP",
		local: "ローカル stdio (npx)",
		authMode: "認証",
		oauth: "OAuth 2.1 (ブラウザでサインイン)",
		bearer: "Bearer トークン (API キー)",
		guardrail: "安全設定",
		readOnlyStrong: "読み取り専用モード",
		readOnlyDesc: "(POST と DELETE のツールを無効化)",
		countryScope: "国の範囲 (任意、ツールを絞り込み)",
		categoryScope: "カテゴリの範囲 (任意、base_category)",
		resetFilters: "絞り込みをリセット",
		copied: "コピーしました",
		copyConfig: "設定をコピー",
	},
	zh: {
		ariaLabel: "Verifik 交互式 MCP 配置生成器",
		heading: "交互式 MCP 配置生成器",
		pill: "实时",
		installCursor: "安装到 Cursor",
		installVsCode: "安装到 VS Code",
		transport: "传输方式",
		hosted: "托管的流式 HTTP",
		local: "本地 stdio (npx)",
		authMode: "认证",
		oauth: "OAuth 2.1（浏览器登录）",
		bearer: "Bearer 令牌（API 密钥）",
		guardrail: "安全设置",
		readOnlyStrong: "只读模式",
		readOnlyDesc: "（禁用 POST 和 DELETE 工具）",
		countryScope: "国家范围（可选，缩小工具列表）",
		categoryScope: "类别范围（可选，base_category）",
		resetFilters: "重置筛选",
		copied: "已复制",
		copyConfig: "复制配置",
	},
};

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

export function McpConfigBuilder({ locale = "en" }) {
	const lang = COPY[locale] ? locale : "en";
	const t = COPY[lang];

	const [transport, setTransport] = useState("hosted"); // "hosted" | "local"
	const [authMode, setAuthMode] = useState("oauth"); // "oauth" | "bearer" (hosted only)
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
		const useOAuth = transport === "hosted" && authMode === "oauth";

		// Build Hosted Streamable HTTP URL & headers
		const queryParams = [];
		if (readOnly) queryParams.push("read_only=1");
		if (countryCsv) queryParams.push(`country=${encodeURIComponent(countryCsv)}`);
		if (categoryCsv) queryParams.push(`base_category=${encodeURIComponent(categoryCsv)}`);
		const hostedUrl = queryParams.length
			? `https://mcp.verifik.co/mcp?${queryParams.join("&")}`
			: "https://mcp.verifik.co/mcp";

		const hostedHeaders = {};
		if (!useOAuth) {
			hostedHeaders.Authorization = "Bearer YOUR_VERIFIK_API_TOKEN";
		}
		if (readOnly) hostedHeaders["x-verifik-read-only"] = "true";
		if (countryCsv) hostedHeaders["x-verifik-country"] = countryCsv;
		if (categoryCsv) hostedHeaders["x-verifik-base-category"] = categoryCsv;
		const hasHostedHeaders = Object.keys(hostedHeaders).length > 0;

		const localEnv = {
			VERIFIK_API_TOKEN: "YOUR_VERIFIK_API_TOKEN",
			VERIFIK_API_BASE: "https://api.verifik.co",
		};
		if (readOnly) localEnv.VERIFIK_MCP_READ_ONLY = "true";
		if (countryCsv) localEnv.VERIFIK_MCP_COUNTRY = countryCsv;
		if (categoryCsv) localEnv.VERIFIK_MCP_BASE_CATEGORY = categoryCsv;

		// 1. Antigravity Plugin
		const antigravity = useOAuth
			? [
					"# Install the official Verifik plugin from the Antigravity Marketplace",
					"# (includes hosted MCP + OAuth 2.1 browser sign-in + KYC/KYB Agent Skills + Workbench MCP App)",
					"",
					"# Or configure manually in your Antigravity MCP config:",
					JSON.stringify(
						{
							mcpServers: {
								verifik: {
									serverUrl: hostedUrl,
									...(hasHostedHeaders ? { headers: hostedHeaders } : {}),
								},
							},
						},
						null,
						2,
					),
				].join("\n")
			: transport === "hosted"
				? JSON.stringify(
						{
							mcpServers: {
								verifik: {
									serverUrl: hostedUrl,
									headers: hostedHeaders,
								},
							},
						},
						null,
						2,
					)
				: JSON.stringify(
						{
							mcpServers: {
								verifik: {
									command: "npx",
									args: ["-y", "@verifik/mcp"],
									env: localEnv,
								},
							},
						},
						null,
						2,
					);

		// 2. mcp.json (Cursor / Windsurf / Claude Desktop)
		const cursorServerObj =
			transport === "hosted"
				? {
						url: hostedUrl,
						...(hasHostedHeaders ? { headers: hostedHeaders } : {}),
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

		// 3. Claude Code CLI
		let claudeCli = "";
		if (transport === "hosted") {
			const headerFlags = [
				...(!useOAuth ? [`  --header "Authorization: Bearer $VERIFIK_API_TOKEN"`] : []),
				...(readOnly ? [`  --header "x-verifik-read-only: true"`] : []),
				...(countryCsv ? [`  --header "x-verifik-country: ${countryCsv}"`] : []),
				...(categoryCsv ? [`  --header "x-verifik-base-category: ${categoryCsv}"`] : []),
			];
			claudeCli = headerFlags.length
				? `claude mcp add --transport http verifik "${hostedUrl}" \\\n${headerFlags.join(" \\\n")}`
				: `claude mcp add --transport http verifik "${hostedUrl}"`;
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

		// 4. VS Code (.vscode/mcp.json)
		const vsCodeServerObj =
			transport === "hosted"
				? {
						type: "http",
						url: hostedUrl,
						...(!useOAuth
							? {
									headers: {
										...hostedHeaders,
										Authorization: "Bearer ${input:verifikToken}",
									},
								}
							: hasHostedHeaders
								? { headers: hostedHeaders }
								: {}),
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

		const vsCodePayload = useOAuth
			? {
					servers: {
						verifik: vsCodeServerObj,
					},
				}
			: {
					inputs: [
						{
							type: "promptString",
							id: "verifikToken",
							description: "Verifik API Token (https://ai.verifik.co/settings/api-key)",
							password: true,
						},
					],
					servers: {
						verifik: vsCodeServerObj,
					},
				};

		const vsCode = JSON.stringify(vsCodePayload, null, 2);

		// 5. Zed (settings.json)
		const zedServerObj =
			transport === "hosted"
				? {
						url: hostedUrl,
						...(hasHostedHeaders ? { headers: hostedHeaders } : {}),
					}
				: {
						command: {
							path: "npx",
							args: ["-y", "@verifik/mcp"],
							env: localEnv,
						},
					};

		const zed = JSON.stringify(
			{
				context_servers: {
					verifik: zedServerObj,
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
			antigravity,
			mcpJson,
			claudeCli,
			vsCode,
			zed,
			cursorDeeplink,
			vsCodeDeeplink,
		};
	}, [transport, authMode, readOnly, selectedCountries, selectedCategories]);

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
		<section className={styles.builder} aria-label={t.ariaLabel}>
			<div className={styles.topBar}>
				<div className={styles.titleRow}>
					<SlidersHorizontal size={16} aria-hidden="true" />
					<h3 className={styles.heading}>{t.heading}</h3>
					<span className={styles.pill}>{t.pill}</span>
				</div>
				<div className={styles.installLinks}>
					<a href={generated.cursorDeeplink} className={styles.installBtn}>
						<Terminal size={13} aria-hidden="true" />
						<span>{t.installCursor}</span>
						<ExternalLink size={11} aria-hidden="true" />
					</a>
					<a href={generated.vsCodeDeeplink} className={styles.installBtn}>
						<Terminal size={13} aria-hidden="true" />
						<span>{t.installVsCode}</span>
						<ExternalLink size={11} aria-hidden="true" />
					</a>
				</div>
			</div>

			<div className={styles.controlsGrid}>
				<div className={styles.controlGroup}>
					<span className={styles.label}>
						<Server size={13} aria-hidden="true" /> {t.transport}
					</span>
					<div className={styles.segmented} role="radiogroup" aria-label={t.transport}>
						<button
							type="button"
							role="radio"
							aria-checked={transport === "hosted"}
							className={`${styles.segBtn} ${transport === "hosted" ? styles.segBtnActive : ""}`}
							onClick={() => setTransport("hosted")}
						>
							{t.hosted}
						</button>
						<button
							type="button"
							role="radio"
							aria-checked={transport === "local"}
							className={`${styles.segBtn} ${transport === "local" ? styles.segBtnActive : ""}`}
							onClick={() => setTransport("local")}
						>
							{t.local}
						</button>
					</div>
				</div>

				{transport === "hosted" ? (
					<div className={styles.controlGroup}>
						<span className={styles.label}>
							<KeyRound size={13} aria-hidden="true" /> {t.authMode}
						</span>
						<div className={styles.segmented} role="radiogroup" aria-label={t.authMode}>
							<button
								type="button"
								role="radio"
								aria-checked={authMode === "oauth"}
								className={`${styles.segBtn} ${authMode === "oauth" ? styles.segBtnActive : ""}`}
								onClick={() => setAuthMode("oauth")}
							>
								{t.oauth}
							</button>
							<button
								type="button"
								role="radio"
								aria-checked={authMode === "bearer"}
								className={`${styles.segBtn} ${authMode === "bearer" ? styles.segBtnActive : ""}`}
								onClick={() => setAuthMode("bearer")}
							>
								{t.bearer}
							</button>
						</div>
					</div>
				) : (
					<div className={styles.controlGroup}>
						<span className={styles.label}>
							<Lock size={13} aria-hidden="true" /> {t.guardrail}
						</span>
						<label className={styles.toggleRow}>
							<input
								type="checkbox"
								checked={readOnly}
								onChange={(e) => setReadOnly(e.target.checked)}
								className={styles.checkbox}
							/>
							<span>
								<strong>{t.readOnlyStrong}</strong> {t.readOnlyDesc}
							</span>
						</label>
					</div>
				)}

				{transport === "hosted" && (
					<div className={styles.controlGroupFull}>
						<span className={styles.label}>
							<Lock size={13} aria-hidden="true" /> {t.guardrail}
						</span>
						<label className={styles.toggleRow}>
							<input
								type="checkbox"
								checked={readOnly}
								onChange={(e) => setReadOnly(e.target.checked)}
								className={styles.checkbox}
							/>
							<span>
								<strong>{t.readOnlyStrong}</strong> {t.readOnlyDesc}
							</span>
						</label>
					</div>
				)}

				<div className={styles.controlGroupFull}>
					<div className={styles.labelRow}>
						<span className={styles.label}>{t.countryScope}</span>
						{hasFilters && (
							<button type="button" className={styles.resetBtn} onClick={resetFilters}>
								{t.resetFilters}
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
					<span className={styles.label}>{t.categoryScope}</span>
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
									{cat.label[lang]}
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
						<span>{copied ? t.copied : t.copyConfig}</span>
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
