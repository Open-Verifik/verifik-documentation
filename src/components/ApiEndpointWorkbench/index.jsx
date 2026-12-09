import React, { useState, useMemo, useCallback, useRef, useEffect, Suspense } from "react";
import CodeBlock from "@theme/CodeBlock";
import { useLanguage } from "@site/src/contexts/CodeLanguageContext";
import {
	Check,
	Copy,
	Play,
	ShieldCheck,
	Sparkles,
	Clock,
	Info,
	Terminal,
} from "lucide-react";
import SchemaTree, {
	WORKBENCH_LANGUAGES,
	normalizeLanguageKey,
	generateCodeSnippet,
	buildEndpointAiPrompt,
} from "./SchemaTree";
import styles from "./styles.module.css";

const LazyTryItPlayground = React.lazy(() => import("./TryItPlayground"));

function getMethodClass(method) {
	const upper = String(method || "GET").toUpperCase();
	if (upper === "GET") return styles.methodGET;
	if (upper === "POST") return styles.methodPOST;
	if (upper === "PUT" || upper === "PATCH") return styles.methodPUT;
	if (upper === "DELETE") return styles.methodDELETE;
	return styles.methodGET;
}

function getStatusDotClass(status) {
	const num = Number(status);
	if (num >= 200 && num < 300) return styles.dot2xx;
	if (num >= 400 && num < 500) return styles.dot4xx;
	return styles.dot5xx;
}

function getBadgeToneClass(tone) {
	if (tone === "success") return styles.badgeSuccess;
	if (tone === "info") return styles.badgeInfo;
	if (tone === "warning") return styles.badgeWarning;
	return "";
}

function renderBadgeIcon(tone) {
	if (tone === "success") return <ShieldCheck size={13} aria-hidden="true" />;
	if (tone === "warning") return <Clock size={13} aria-hidden="true" />;
	if (tone === "info") return <Sparkles size={13} aria-hidden="true" />;
	return <Info size={13} aria-hidden="true" />;
}

function renderHighlightedPath(path) {
	const normalized = path.startsWith("/") ? path : `/${path}`;
	const segments = normalized.split(/(\{[^}]+\}|:[A-Za-z0-9_]+)/g);
	return segments.map((seg, idx) => {
		if ((seg.startsWith("{") && seg.endsWith("}")) || seg.startsWith(":")) {
			return (
				<span key={idx} className={styles.urlParam}>
					{seg}
				</span>
			);
		}
		return (
			<span key={idx} className={styles.urlPath}>
				{seg}
			</span>
		);
	});
}

function useSafeLanguage() {
	try {
		return useLanguage();
	} catch {
		return { selectedLanguage: "curl", updateLanguage: null };
	}
}

export default function ApiEndpointWorkbench({
	method = "GET",
	baseUrl = "https://api.verifik.co",
	path = "",
	title = "",
	summary = "",
	badges = [],
	billingBadge = null,
	headers = [],
	pathParams = [],
	queryParams = [],
	bodyParams = [],
	paramFootnote = null,
	sampleParams = {},
	sampleQuery = {},
	sampleBody = null,
	responses = [],
	timeoutMs = null,
	aiNotes = [],
	mcpTool = null,
}) {
	const upperMethod = String(method || "GET").toUpperCase();
	const cleanBase = String(baseUrl || "https://api.verifik.co").replace(/\/+$/, "");
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	const canonicalUrl = `${cleanBase}${cleanPath}`;

	const { selectedLanguage, updateLanguage } = useSafeLanguage();
	const [localLang, setLocalLang] = useState("curl");
	const activeLang = normalizeLanguageKey(updateLanguage ? selectedLanguage : localLang);

	const [activeRespIdx, setActiveRespIdx] = useState(0);
	const [copiedKey, setCopiedKey] = useState(null);
	const [playgroundMounted, setPlaygroundMounted] = useState(false);
	const [playgroundOpen, setPlaygroundOpen] = useState(false);

	const copyTimerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
		};
	}, []);

	const triggerCopy = useCallback((key, text) => {
		if (typeof navigator !== "undefined" && navigator.clipboard) {
			navigator.clipboard.writeText(text).catch(() => {});
		}
		setCopiedKey(key);
		if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
		copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1900);
	}, []);

	const handleSelectLanguage = useCallback(
		(langValue) => {
			if (updateLanguage) {
				updateLanguage(langValue);
			} else {
				setLocalLang(langValue);
			}
		},
		[updateLanguage]
	);

	const handleOpenPlayground = useCallback(() => {
		setPlaygroundMounted(true);
		setPlaygroundOpen(true);
	}, []);

	const handleClosePlayground = useCallback(() => {
		setPlaygroundOpen(false);
	}, []);

	const normalizedBadges = useMemo(() => {
		const list = Array.isArray(badges) ? [...badges] : [];
		if (billingBadge) {
			if (typeof billingBadge === "string") {
				list.unshift({ label: billingBadge, tone: "success" });
			} else if (billingBadge.label) {
				list.unshift(billingBadge);
			}
		}
		return list;
	}, [badges, billingBadge]);

	const activeLangMeta = useMemo(
		() => WORKBENCH_LANGUAGES.find((l) => l.value === activeLang) || WORKBENCH_LANGUAGES[0],
		[activeLang]
	);

	const requestCode = useMemo(
		() =>
			generateCodeSnippet({
				language: activeLang,
				method: upperMethod,
				baseUrl: cleanBase,
				path: cleanPath,
				headers,
				pathParams: sampleParams,
				query: sampleQuery,
				body: sampleBody,
				timeoutMs,
			}),
		[activeLang, upperMethod, cleanBase, cleanPath, headers, sampleParams, sampleQuery, sampleBody, timeoutMs]
	);

	const safeRespIdx = activeRespIdx < responses.length ? activeRespIdx : 0;
	const activeResponse = responses[safeRespIdx] || null;

	const responseJson = useMemo(() => {
		if (!activeResponse) return "";
		if (typeof activeResponse.body === "string") return activeResponse.body;
		return JSON.stringify(activeResponse.body ?? {}, null, 2);
	}, [activeResponse]);

	const aiPromptText = useMemo(
		() =>
			buildEndpointAiPrompt({
				title,
				method: upperMethod,
				baseUrl: cleanBase,
				path: cleanPath,
				summary,
				headers,
				pathParams,
				queryParams,
				bodyParams,
				sampleQuery,
				sampleBody,
				responses,
				timeoutMs,
				aiNotes,
				mcpTool,
			}),
		[
			title,
			upperMethod,
			cleanBase,
			cleanPath,
			summary,
			headers,
			pathParams,
			queryParams,
			bodyParams,
			sampleQuery,
			sampleBody,
			responses,
			timeoutMs,
			aiNotes,
			mcpTool,
		]
	);

	const headerSchemaItems = useMemo(
		() =>
			(headers || []).map((h) => ({
				name: h.name,
				value: h.value,
				required: h.required !== false,
				description: h.description || "",
			})),
		[headers]
	);

	return (
		<div className={styles.workbench}>
			{/* Above-the-fold Endpoint Command Bar */}
			<div className={styles.commandBar}>
				<div className={styles.endpointGroup}>
					<span className={`${styles.methodPill} ${getMethodClass(upperMethod)}`}>{upperMethod}</span>
					<div className={styles.urlContainer}>
						<code className={styles.urlCode}>
							<span className={styles.urlBase}>{cleanBase}</span>
							{renderHighlightedPath(cleanPath)}
						</code>
						<button
							type="button"
							className={`${styles.iconCopyBtn} ${copiedKey === "url" ? styles.iconCopyBtnCopied : ""}`}
							onClick={() => triggerCopy("url", canonicalUrl)}
							aria-label="Copy endpoint URL"
							title={copiedKey === "url" ? "Copied URL!" : "Copy endpoint URL"}
						>
							{copiedKey === "url" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
						</button>
					</div>
				</div>

				<div className={styles.commandActions}>
					<button
						type="button"
						className={styles.aiPromptBtn}
						onClick={() => triggerCopy("ai", aiPromptText)}
						title="Copy endpoint-specific AI integration prompt with schema and MCP safety rules"
					>
						{copiedKey === "ai" ? (
							<Check size={14} aria-hidden="true" />
						) : (
							<Sparkles size={14} aria-hidden="true" />
						)}
						<span>{copiedKey === "ai" ? "Prompt Copied" : "Copy AI Prompt"}</span>
					</button>

					<button type="button" className={styles.tryItBtn} onClick={handleOpenPlayground}>
						<span>Try it</span>
						<Play size={12} fill="currentColor" aria-hidden="true" />
					</button>
				</div>
			</div>

			{/* Badges & Endpoint Summary */}
			{(normalizedBadges.length > 0 || summary) && (
				<div className={styles.metaStrip}>
					{normalizedBadges.length > 0 && (
						<div className={styles.badgeRow}>
							{normalizedBadges.map((b, idx) => (
								<span key={`${b.label}-${idx}`} className={`${styles.microBadge} ${getBadgeToneClass(b.tone)}`}>
									{renderBadgeIcon(b.tone)}
									<span>{b.label}</span>
								</span>
							))}
						</div>
					)}
					{summary && <p className={styles.summaryText}>{summary}</p>}
				</div>
			)}

			{/* Wide 2-Pane Split Workbench (3-column experience with left DocSidebar) */}
			<div className={styles.splitGrid}>
				{/* Left Pane: Interactive Parameter Trees */}
				<div className={styles.leftPane}>
					<SchemaTree title="Headers" items={headerSchemaItems} />
					<SchemaTree title="Path Parameters" items={pathParams} />
					<SchemaTree title="Query Parameters" items={queryParams} footnote={!bodyParams?.length ? paramFootnote : null} />
					<SchemaTree
						title="Body Parameters"
						items={bodyParams}
						badgeText="application/json"
						footnote={paramFootnote}
					/>
				</div>

				{/* Right Sticky Pane: Request & Response Cards */}
				<div className={styles.rightPane}>
					{/* Request Card */}
					<div className={styles.codeCard}>
						<div className={styles.codeCardHeader}>
							<div className={styles.codeCardTitle}>
								<Terminal size={13} aria-hidden="true" />
								<span>Request</span>
							</div>
							<button
								type="button"
								className={styles.codeCopyBtn}
								onClick={() => triggerCopy("request", requestCode)}
							>
								{copiedKey === "request" ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
								<span>{copiedKey === "request" ? "Copied" : "Copy"}</span>
							</button>
						</div>

						<div className={styles.langTabs} role="tablist" aria-label="Request code language">
							{WORKBENCH_LANGUAGES.map((lang) => (
								<button
									key={lang.value}
									type="button"
									role="tab"
									aria-selected={activeLang === lang.value}
									className={`${styles.langTab} ${activeLang === lang.value ? styles.langTabActive : ""}`}
									onClick={() => handleSelectLanguage(lang.value)}
								>
									{lang.label}
								</button>
							))}
						</div>

						<div className={styles.codeBody}>
							<CodeBlock language={activeLangMeta.prism}>{requestCode}</CodeBlock>
						</div>
					</div>

					{/* Response Card */}
					{responses.length > 0 && activeResponse && (
						<div className={styles.codeCard}>
							<div className={styles.codeCardHeader}>
								<div className={styles.codeCardTitle}>
									<span className={`${styles.statusDot} ${getStatusDotClass(activeResponse.status)}`} />
									<span>Response</span>
								</div>
								<button
									type="button"
									className={styles.codeCopyBtn}
									onClick={() => triggerCopy("response", responseJson)}
								>
									{copiedKey === "response" ? (
										<Check size={12} aria-hidden="true" />
									) : (
										<Copy size={12} aria-hidden="true" />
									)}
									<span>{copiedKey === "response" ? "Copied" : "Copy"}</span>
								</button>
							</div>

							<div className={styles.statusTabsBar} role="tablist" aria-label="Response status examples">
								{responses.map((resp, idx) => (
									<button
										key={resp.id || `${resp.status}-${idx}`}
										type="button"
										role="tab"
										aria-selected={safeRespIdx === idx}
										className={`${styles.statusTab} ${safeRespIdx === idx ? styles.statusTabActive : ""}`}
										onClick={() => setActiveRespIdx(idx)}
									>
										<span className={`${styles.statusDot} ${getStatusDotClass(resp.status)}`} />
										<span>{resp.label || String(resp.status)}</span>
									</button>
								))}
							</div>

							{activeResponse.description && (
								<div className={styles.responseMeta}>{activeResponse.description}</div>
							)}

							<div className={styles.responseBody}>
								<CodeBlock language="json">{responseJson}</CodeBlock>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Lazy-loaded Try It Playground (<dialog>) */}
			{playgroundMounted && (
				<Suspense fallback={null}>
					<LazyTryItPlayground
						open={playgroundOpen}
						onClose={handleClosePlayground}
						method={upperMethod}
						baseUrl={cleanBase}
						path={cleanPath}
						headers={headers}
						pathParams={pathParams}
						queryParams={queryParams}
						bodyParams={bodyParams}
						sampleParams={sampleParams}
						sampleQuery={sampleQuery}
						sampleBody={sampleBody}
						responses={responses}
						timeoutMs={timeoutMs}
					/>
				</Suspense>
			)}
		</div>
	);
}
