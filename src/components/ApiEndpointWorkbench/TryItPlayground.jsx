import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
	Check,
	Copy,
	Play,
	RotateCcw,
	ShieldCheck,
	Terminal,
	X,
	Zap,
} from "lucide-react";
import { useVerifikAuth } from "@site/src/context/VerifikAuthContext";
import { VerifikAuthBar } from "@site/src/components/VerifikConnectModal";
import { buildRequestUrl, generateCodeSnippet, getWorkbenchStrings } from "./SchemaTree";
import styles from "./styles.module.css";

const PLAYGROUND_LANGS = [
	{ value: "curl", label: "cURL" },
	{ value: "node", label: "Node.js" },
	{ value: "python", label: "Python" },
];

function getMethodClass(method) {
	const upper = String(method || "GET").toUpperCase();
	if (upper === "GET") return styles.methodGET;
	if (upper === "POST") return styles.methodPOST;
	if (upper === "PUT" || upper === "PATCH") return styles.methodPUT;
	if (upper === "DELETE") return styles.methodDELETE;
	return styles.methodGET;
}

function getHttpPillClass(status) {
	const num = Number(status);
	if (num >= 200 && num < 300) return styles.http2xx;
	if (num >= 400 && num < 500) return styles.http4xx;
	return styles.http5xx;
}

function buildInitialObject(params = [], sample = {}) {
	const result = sample && typeof sample === "object" && !Array.isArray(sample) ? { ...sample } : {};
	(Array.isArray(params) ? params : []).forEach((p) => {
		if (!p || !p.name) return;
		if (result[p.name] === undefined) {
			if (p.example !== undefined) {
				result[p.name] = p.example;
			} else if (p.default !== undefined) {
				result[p.name] = p.default;
			}
		}
	});
	return result;
}

function safeDeepClone(obj) {
	try {
		return JSON.parse(JSON.stringify(obj));
	} catch {
		return obj;
	}
}

function buildSimulatedPayload(selectedResponse, { queryValues, bodyValues, method }) {
	let rawBody = selectedResponse?.body;
	if (typeof rawBody === "string") {
		try {
			rawBody = JSON.parse(rawBody);
		} catch {
			rawBody = { raw: rawBody };
		}
	}
	const cloned = safeDeepClone(rawBody || { data: {}, signature: { message: "Certified by Verifik.co" } });
	const status = Number(selectedResponse?.status || 200);
	if (status >= 200 && status < 300 && cloned && typeof cloned === "object" && cloned.data && typeof cloned.data === "object") {
		const source = String(method).toUpperCase() === "GET" ? queryValues : bodyValues;
		if (source && typeof source === "object") {
			["documentNumber", "documentType", "email", "phone", "countryCode", "language", "name", "externalRefId"].forEach(
				(key) => {
					if (source[key] !== undefined && source[key] !== "" && cloned.data[key] !== undefined) {
						cloned.data[key] = source[key];
					}
				}
			);
		}
		if (cloned.signature && typeof cloned.signature === "object") {
			cloned.signature.dateTime = new Date().toLocaleString("en-US", {
				month: "long",
				day: "numeric",
				year: "numeric",
				hour: "numeric",
				minute: "2-digit",
			});
		}
	}
	return cloned;
}

export default function TryItPlayground({
	open,
	onClose,
	method = "GET",
	baseUrl = "https://api.verifik.co",
	path = "",
	headers = [],
	pathParams = [],
	queryParams = [],
	bodyParams = [],
	sampleParams = {},
	sampleQuery = {},
	sampleBody = null,
	responses = [],
	timeoutMs = null,
	locale = "en",
	t = null,
}) {
	const strings = t || getWorkbenchStrings(locale);
	const upperMethod = String(method || "GET").toUpperCase();
	const safePathParams = Array.isArray(pathParams) ? pathParams : [];
	const safeQueryParams = Array.isArray(queryParams) ? queryParams : [];
	const safeBodyParams = Array.isArray(bodyParams) ? bodyParams : [];
	const safeResponses = Array.isArray(responses) ? responses : [];
	const usesBody =
		upperMethod !== "GET" &&
		upperMethod !== "HEAD" &&
		(safeBodyParams.length > 0 || (sampleBody !== null && sampleBody !== undefined));

	const dialogRef = useRef(null);
	const copyTimerRef = useRef(null);
	const simTimerRef = useRef(null);

	const [execMode, setExecMode] = useState("simulated"); // "simulated" | "live"
	const [editorMode, setEditorMode] = useState("form"); // "form" | "json"
	const [snippetLang, setSnippetLang] = useState("curl");

	// Shared in-memory JWT across all TryItPlayground modals & /demos/ (NEVER localStorage/sessionStorage)
	const { token: liveToken = "" } = useVerifikAuth();

	const [pathValues, setPathValues] = useState(() => buildInitialObject(safePathParams, sampleParams));
	const [queryValues, setQueryValues] = useState(() => buildInitialObject(safeQueryParams, sampleQuery));
	const [bodyValues, setBodyValues] = useState(() =>
		usesBody ? buildInitialObject(safeBodyParams, sampleBody || {}) : {}
	);

	const [rawJsonText, setRawJsonText] = useState(() =>
		JSON.stringify(
			usesBody ? buildInitialObject(safeBodyParams, sampleBody || {}) : buildInitialObject(safeQueryParams, sampleQuery),
			null,
			2
		)
	);
	const [jsonParseError, setJsonParseError] = useState(null);

	const [scenarioIdx, setScenarioIdx] = useState(0);
	const [isRunning, setIsRunning] = useState(false);
	const [result, setResult] = useState(null);
	const [copiedTarget, setCopiedTarget] = useState(null);
	const [showHeaders, setShowHeaders] = useState(false);

	// Sync native <dialog> showModal / close
	useEffect(() => {
		const el = dialogRef.current;
		if (!el) return;
		if (open && !el.open) {
			try {
				el.showModal();
			} catch {
				// Fallback if browser disallows showModal in unusual environments
			}
		} else if (!open && el.open) {
			el.close();
		}
	}, [open]);

	// Cleanup timers on unmount
	useEffect(() => {
		return () => {
			if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
			if (simTimerRef.current) window.clearTimeout(simTimerRef.current);
		};
	}, []);

	const activeQuery = useMemo(() => {
		if (!usesBody && editorMode === "json" && !jsonParseError) {
			try {
				return JSON.parse(rawJsonText);
			} catch {
				return queryValues;
			}
		}
		return queryValues;
	}, [usesBody, editorMode, jsonParseError, rawJsonText, queryValues]);

	const activeBody = useMemo(() => {
		if (!usesBody) return null;
		if (editorMode === "json" && !jsonParseError) {
			try {
				return JSON.parse(rawJsonText);
			} catch {
				return bodyValues;
			}
		}
		return bodyValues;
	}, [usesBody, editorMode, jsonParseError, rawJsonText, bodyValues]);

	const liveUrl = useMemo(
		() => buildRequestUrl({ baseUrl, path, pathParams: pathValues, query: activeQuery }),
		[baseUrl, path, pathValues, activeQuery]
	);

	const liveSnippet = useMemo(
		() =>
			generateCodeSnippet({
				language: snippetLang,
				method: upperMethod,
				baseUrl,
				path,
				headers,
				pathParams: pathValues,
				query: activeQuery,
				body: activeBody,
				timeoutMs,
			}),
		[snippetLang, upperMethod, baseUrl, path, headers, pathValues, activeQuery, activeBody, timeoutMs]
	);

	const curlForFallback = useMemo(
		() =>
			generateCodeSnippet({
				language: "curl",
				method: upperMethod,
				baseUrl,
				path,
				headers,
				pathParams: pathValues,
				query: activeQuery,
				body: activeBody,
				timeoutMs,
			}),
		[upperMethod, baseUrl, path, headers, pathValues, activeQuery, activeBody, timeoutMs]
	);

	const handleCopy = useCallback((key, text) => {
		if (typeof navigator !== "undefined" && navigator.clipboard) {
			navigator.clipboard.writeText(text).catch(() => {});
		}
		setCopiedTarget(key);
		if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
		copyTimerRef.current = window.setTimeout(() => setCopiedTarget(null), 1800);
	}, []);

	const handleSwitchEditor = useCallback(
		(nextMode) => {
			if (nextMode === "json") {
				const targetObj = usesBody ? bodyValues : queryValues;
				setRawJsonText(JSON.stringify(targetObj, null, 2));
				setJsonParseError(null);
			} else if (nextMode === "form") {
				try {
					const parsed = JSON.parse(rawJsonText);
					if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
						if (usesBody) setBodyValues(parsed);
						else setQueryValues(parsed);
						setJsonParseError(null);
					}
				} catch {
					// Keep previous form values if JSON was invalid
				}
			}
			setEditorMode(nextMode);
		},
		[usesBody, bodyValues, queryValues, rawJsonText]
	);

	const handleJsonEdit = useCallback(
		(text) => {
			setRawJsonText(text);
			try {
				const parsed = JSON.parse(text);
				if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
					setJsonParseError(null);
					if (usesBody) setBodyValues(parsed);
					else setQueryValues(parsed);
				} else {
					setJsonParseError(strings.rootJsonError);
				}
			} catch (err) {
				setJsonParseError(err.message || strings.invalidJsonError);
			}
		},
		[usesBody, strings.rootJsonError, strings.invalidJsonError]
	);

	const handleReset = useCallback(() => {
		const nextPath = buildInitialObject(safePathParams, sampleParams);
		const nextQuery = buildInitialObject(safeQueryParams, sampleQuery);
		const nextBody = usesBody ? buildInitialObject(safeBodyParams, sampleBody || {}) : {};
		setPathValues(nextPath);
		setQueryValues(nextQuery);
		setBodyValues(nextBody);
		setRawJsonText(JSON.stringify(usesBody ? nextBody : nextQuery, null, 2));
		setJsonParseError(null);
		setResult(null);
	}, [safePathParams, sampleParams, safeQueryParams, sampleQuery, safeBodyParams, sampleBody, usesBody]);

	const handleFieldChange = useCallback((group, name, rawValue, type) => {
		let parsedVal = rawValue;
		if (type === "boolean") {
			parsedVal = Boolean(rawValue);
		} else if (type === "number" || type === "integer") {
			parsedVal = rawValue === "" ? "" : Number(rawValue);
		}

		if (group === "path") {
			setPathValues((prev) => ({ ...prev, [name]: parsedVal }));
		} else if (group === "query") {
			setQueryValues((prev) => {
				const next = { ...prev, [name]: parsedVal };
				if (parsedVal === "") delete next[name];
				return next;
			});
		} else {
			setBodyValues((prev) => {
				const next = { ...prev, [name]: parsedVal };
				if (parsedVal === "" && type !== "boolean") delete next[name];
				return next;
			});
		}
	}, []);

	const handleRunSimulated = useCallback(() => {
		if (jsonParseError && editorMode === "json") return;
		setIsRunning(true);
		const latency = 275 + Math.floor(Math.random() * 85);
		const chosen = safeResponses[scenarioIdx] || safeResponses[0] || { status: 200, label: "200 OK", body: { data: {} } };

		if (simTimerRef.current) window.clearTimeout(simTimerRef.current);
		simTimerRef.current = window.setTimeout(() => {
			const payload = buildSimulatedPayload(chosen, {
				queryValues: activeQuery,
				bodyValues: activeBody,
				method: upperMethod,
			});
			setResult({
				mode: "simulated",
				status: Number(chosen.status || 200),
				statusText: chosen.label || `${chosen.status || 200}`,
				latencyMs: latency,
				body: payload,
				headers: {
					"content-type": "application/json; charset=utf-8",
					"x-verifik-mode": "simulated-fixture",
					"x-credits-charged": "0",
				},
				corsError: false,
			});
			setIsRunning(false);
		}, latency);
	}, [jsonParseError, editorMode, safeResponses, scenarioIdx, activeQuery, activeBody, upperMethod]);

	const handleRunLive = useCallback(async () => {
		if (!liveToken.trim()) return;
		if (jsonParseError && editorMode === "json") return;

		setIsRunning(true);
		setResult(null);
		const startedAt = performance.now();

		const reqHeaders = {
			Accept: "application/json",
			Authorization: `Bearer ${liveToken.trim()}`,
		};
		if (usesBody) {
			reqHeaders["Content-Type"] = "application/json";
		}

		try {
			const fetchOpts = {
				method: upperMethod,
				headers: reqHeaders,
			};
			if (usesBody) {
				fetchOpts.body = JSON.stringify(activeBody || {});
			}

			const res = await fetch(liveUrl, fetchOpts);
			const latencyMs = Math.round(performance.now() - startedAt);
			const resHeaders = {};
			res.headers.forEach((v, k) => {
				resHeaders[k] = v;
			});

			let parsedBody;
			const text = await res.text();
			try {
				parsedBody = JSON.parse(text);
			} catch {
				parsedBody = { raw: text };
			}

			setResult({
				mode: "live",
				status: res.status,
				statusText: res.statusText || String(res.status),
				latencyMs,
				body: parsedBody,
				headers: resHeaders,
				corsError: false,
			});
		} catch (err) {
			const latencyMs = Math.round(performance.now() - startedAt);
			setResult({
				mode: "live",
				status: 0,
				statusText: "Network / CORS Blocked",
				latencyMs,
				body: null,
				headers: {},
				corsError: true,
				errorMessage: err?.message || "Request blocked by browser CORS policy or network error.",
			});
		} finally {
			setIsRunning(false);
		}
	}, [liveToken, jsonParseError, editorMode, usesBody, upperMethod, activeBody, liveUrl]);

	const handleExecute = execMode === "simulated" ? handleRunSimulated : handleRunLive;

	const renderFormField = (param, group, values, idx) => {
		if (!param || !param.name) return null;
		const val = values[param.name];
		const pType = String(param.type || "string").toLowerCase();
		const isBool = pType === "boolean";
		const isEnum = Array.isArray(param.enum) && param.enum.length > 0;
		const isNum = pType === "number" || pType === "integer";
		const isComplex = pType.includes("object") || pType.includes("[]") || pType.includes("array");

		if (isBool) {
			return (
				<label key={`${group}-${param.name}-${idx}`} className={styles.boolToggleRow}>
					<div className={styles.boolInfo}>
						<div className={styles.fieldLabel}>
							<span>{param.name}</span>
							<span className={styles.paramType}>boolean</span>
							{param.required === true && (
								<span className={`${styles.reqPill} ${styles.reqRequired}`}>{strings.required}</span>
							)}
							{param.required === "conditional" && (
								<span className={`${styles.reqPill} ${styles.reqConditional}`}>{strings.conditional}</span>
							)}
						</div>
						{param.description && (
							<div className={styles.fieldHint}>{param.description.replace(/[*`]/g, "").slice(0, 140)}</div>
						)}
					</div>
					<input
						type="checkbox"
						className={styles.boolCheckbox}
						checked={Boolean(val)}
						onChange={(e) => handleFieldChange(group, param.name, e.target.checked, "boolean")}
					/>
				</label>
			);
		}

		const complexText = isComplex
			? typeof val === "string"
				? val
				: val !== undefined
					? JSON.stringify(val, null, 2)
					: ""
			: "";
		const complexRows = isComplex ? Math.min(12, Math.max(4, complexText.split("\n").length + 1)) : 4;

		return (
			<div key={`${group}-${param.name}-${idx}`} className={styles.fieldGroup}>
				<div className={styles.fieldLabelRow}>
					<label htmlFor={`wb-field-${group}-${param.name}`} className={styles.fieldLabel}>
						<span>{param.name}</span>
						<span className={styles.paramType}>{param.type || "string"}</span>
					</label>
					{param.required === true && (
						<span className={`${styles.reqPill} ${styles.reqRequired}`}>{strings.required}</span>
					)}
					{param.required === "conditional" && (
						<span className={`${styles.reqPill} ${styles.reqConditional}`}>{strings.conditional}</span>
					)}
				</div>

				{isEnum ? (
					<select
						id={`wb-field-${group}-${param.name}`}
						className={styles.selectInput}
						value={val ?? ""}
						onChange={(e) => handleFieldChange(group, param.name, e.target.value, "string")}
					>
						{param.required !== true && <option value="">{strings.omitOption}</option>}
						{param.enum.map((opt, optIdx) => (
							<option key={`${String(opt)}-${optIdx}`} value={String(opt)}>
								{String(opt)}
							</option>
						))}
					</select>
				) : isComplex ? (
					<textarea
						id={`wb-field-${group}-${param.name}`}
						className={`${styles.textInput} ${styles.objectTextarea}`}
						rows={complexRows}
						spellCheck={false}
						value={complexText}
						onChange={(e) => {
							const txt = e.target.value;
							try {
								handleFieldChange(group, param.name, JSON.parse(txt), "object");
							} catch {
								handleFieldChange(group, param.name, txt, "string");
							}
						}}
					/>
				) : (
					<input
						id={`wb-field-${group}-${param.name}`}
						type={isNum ? "number" : "text"}
						step={pType === "number" ? "any" : undefined}
						className={styles.textInput}
						value={val ?? ""}
						placeholder={param.example !== undefined ? String(param.example) : param.default !== undefined ? String(param.default) : ""}
						onChange={(e) => handleFieldChange(group, param.name, e.target.value, pType)}
					/>
				)}
			</div>
		);
	};

	const hasAnyFormParams =
		safePathParams.length > 0 || safeQueryParams.length > 0 || (usesBody && safeBodyParams.length > 0);

	return (
		<dialog
			ref={dialogRef}
			className={styles.dialog}
			aria-label={`${strings.tryIt} ${upperMethod} ${path}`}
			onCancel={(e) => {
				e.preventDefault();
				onClose();
			}}
			onClick={(e) => {
				if (e.target === dialogRef.current) onClose();
			}}
		>
			<div className={styles.dialogShell}>
				{/* Modal Header */}
				<div className={styles.dialogHeader}>
					<div className={styles.dialogTitleRow}>
						<span className={`${styles.methodPill} ${getMethodClass(upperMethod)}`}>{upperMethod}</span>
						<span className={styles.dialogUrlPreview} title={liveUrl}>
							{liveUrl}
						</span>
					</div>
					<button
						type="button"
						className={styles.dialogCloseBtn}
						onClick={onClose}
						aria-label={strings.closePlayground}
					>
						<X size={16} aria-hidden="true" />
					</button>
				</div>

				{/* Execution Mode + Send Toolbar */}
				<div className={styles.dialogToolbar}>
					<div className={styles.segmented} role="tablist" aria-label={strings.executionModeAria}>
						<button
							type="button"
							role="tab"
							aria-selected={execMode === "simulated"}
							className={`${styles.segmentBtn} ${execMode === "simulated" ? styles.segmentBtnActive : ""}`}
							onClick={() => setExecMode("simulated")}
						>
							<ShieldCheck size={14} aria-hidden="true" />
							<span>{strings.simulatedMode}</span>
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={execMode === "live"}
							className={`${styles.segmentBtn} ${execMode === "live" ? styles.segmentBtnActive : ""}`}
							onClick={() => setExecMode("live")}
						>
							<Zap size={14} aria-hidden="true" />
							<span>{strings.liveMode}</span>
						</button>
					</div>

					<button
						type="button"
						className={styles.tryItBtn}
						onClick={handleExecute}
						disabled={isRunning || (execMode === "live" && !liveToken.trim()) || (editorMode === "json" && Boolean(jsonParseError))}
						title={execMode === "live" && !liveToken.trim() ? strings.tokenRequiredTitle : undefined}
					>
						{isRunning ? (
							<>
								<span className={styles.spinner} aria-hidden="true" />
								<span>{strings.sending}</span>
							</>
						) : (
							<>
								<Play size={13} fill="currentColor" aria-hidden="true" />
								<span>{execMode === "simulated" ? strings.sendSimulated : strings.sendLive}</span>
							</>
						)}
					</button>
				</div>

				{/* Live Mode Shared Auth Bar (In-Memory Only: ai.verifik.co / Email OTP / Direct JWT) */}
				{execMode === "live" && <VerifikAuthBar compact={true} />}

				{/* Modal Body */}
				<div className={styles.dialogBody}>
					{/* Left: Request Editor */}
					<div className={styles.dialogLeft}>
						{execMode === "simulated" && safeResponses.length > 1 && (
							<div className={styles.scenarioBar}>
								<label htmlFor="wb-sim-scenario" className={styles.scenarioLabel}>
									{strings.simulatedOutcome}:
								</label>
								<select
									id="wb-sim-scenario"
									className={styles.scenarioSelect}
									value={scenarioIdx}
									onChange={(e) => setScenarioIdx(Number(e.target.value))}
								>
									{safeResponses.map((r, idx) => (
										<option key={r.id || `${r.status}-${idx}`} value={idx}>
											{r.label || `HTTP ${r.status}`}
										</option>
									))}
								</select>
							</div>
						)}

						<div className={styles.paneTopRow}>
							<div className={styles.segmented} role="tablist" aria-label={strings.inputModeAria}>
								<button
									type="button"
									role="tab"
									aria-selected={editorMode === "form"}
									className={`${styles.segmentBtn} ${editorMode === "form" ? styles.segmentBtnActive : ""}`}
									onClick={() => handleSwitchEditor("form")}
								>
									{strings.formTab}
								</button>
								<button
									type="button"
									role="tab"
									aria-selected={editorMode === "json"}
									className={`${styles.segmentBtn} ${editorMode === "json" ? styles.segmentBtnActive : ""}`}
									onClick={() => handleSwitchEditor("json")}
								>
									{strings.jsonTab}
								</button>
							</div>
							<button type="button" className={styles.resetLink} onClick={handleReset}>
								<RotateCcw size={12} style={{ marginRight: 4, verticalAlign: "middle" }} />
								{strings.reset}
							</button>
						</div>

						{editorMode === "form" ? (
							<div className={styles.fieldGrid}>
								{safePathParams.length > 0 && (
									<>
										<h4 className={styles.paneHeading}>{strings.pathParameters}</h4>
										{safePathParams.map((p, idx) => renderFormField(p, "path", pathValues, idx))}
									</>
								)}
								{safeQueryParams.length > 0 && (
									<>
										<h4 className={styles.paneHeading}>{strings.queryParameters}</h4>
										{safeQueryParams.map((p, idx) => renderFormField(p, "query", queryValues, idx))}
									</>
								)}
								{usesBody && safeBodyParams.length > 0 && (
									<>
										<h4 className={styles.paneHeading}>{strings.jsonBodyFields}</h4>
										{safeBodyParams.map((p, idx) => renderFormField(p, "body", bodyValues, idx))}
									</>
								)}
								{!hasAnyFormParams && <p className={styles.fieldHint}>{strings.noConfigurableParams}</p>}
							</div>
						) : (
							<div>
								<h4 className={styles.paneHeading} style={{ marginBottom: 8 }}>
									{usesBody ? strings.rawJsonBody : strings.queryParamsJson}
								</h4>
								<textarea
									className={styles.jsonTextarea}
									value={rawJsonText}
									onChange={(e) => handleJsonEdit(e.target.value)}
									spellCheck={false}
									aria-label={strings.rawJsonAria}
								/>
								{jsonParseError && <div className={styles.jsonError}>{jsonParseError}</div>}
							</div>
						)}
					</div>

					{/* Right: Live Snippet + Response Output */}
					<div className={styles.dialogRight}>
						<div className={styles.codeCard}>
							<div className={styles.codeCardHeader}>
								<div className={styles.statusTabs}>
									{PLAYGROUND_LANGS.map((l) => (
										<button
											key={l.value}
											type="button"
											className={`${styles.langTab} ${snippetLang === l.value ? styles.langTabActive : ""}`}
											onClick={() => setSnippetLang(l.value)}
										>
											{l.label}
										</button>
									))}
								</div>
								<button
									type="button"
									className={styles.codeCopyBtn}
									onClick={() => handleCopy("snippet", liveSnippet)}
								>
									{copiedTarget === "snippet" ? <Check size={12} /> : <Copy size={12} />}
									<span>{copiedTarget === "snippet" ? strings.copied : strings.copy}</span>
								</button>
							</div>
							<pre className={styles.snippetPre}>
								<code>{liveSnippet}</code>
							</pre>
						</div>

						<div className={styles.responseBox}>
							<div className={styles.responseStatusBar}>
								<div className={styles.statusBadgeGroup}>
									<span className={styles.codeCardTitle}>{strings.response}</span>
									{result && (
										<>
											<span className={`${styles.httpPill} ${getHttpPillClass(result.status)}`}>
												{result.status ? `${result.status}` : "CORS"}
											</span>
											<span className={styles.latencyBadge}>{result.latencyMs} ms</span>
											<span className={styles.modeTag}>
												{result.mode === "simulated" ? strings.simulatedTag : strings.liveTag}
											</span>
										</>
									)}
								</div>
								{result && result.body && (
									<div style={{ display: "flex", gap: 6 }}>
										<button
											type="button"
											className={styles.codeCopyBtn}
											onClick={() => setShowHeaders((prev) => !prev)}
										>
											<span>{showHeaders ? strings.hideHeaders : strings.headers}</span>
										</button>
										<button
											type="button"
											className={styles.codeCopyBtn}
											onClick={() => handleCopy("response", JSON.stringify(result.body, null, 2))}
										>
											{copiedTarget === "response" ? <Check size={12} /> : <Copy size={12} />}
											<span>{copiedTarget === "response" ? strings.copied : strings.copyJson}</span>
										</button>
									</div>
								)}
							</div>

							{!result ? (
								<div className={styles.emptyResponse}>
									{strings.emptyResponsePrefix}{" "}
									<strong>{execMode === "simulated" ? strings.sendSimulated : strings.sendLive}</strong>{" "}
									{strings.emptyResponseSuffix}
								</div>
							) : result.corsError ? (
								<div className={styles.corsGuide}>
									<p>
										<strong>{strings.corsTitle}</strong> {result.errorMessage}
									</p>
									<p>{strings.corsBody}</p>
									<button
										type="button"
										className={styles.codeCopyBtn}
										onClick={() => handleCopy("cors-curl", curlForFallback)}
									>
										<Terminal size={13} />
										<span>
											{copiedTarget === "cors-curl" ? strings.copiedCurl : strings.copyCurlTerminal}
										</span>
									</button>
								</div>
							) : (
								<>
									{showHeaders && result.headers && (
										<pre
											className={styles.snippetPre}
											style={{ maxHeight: 110, borderBottom: "1px solid rgba(148,163,184,0.16)" }}
										>
											<code>
												{Object.entries(result.headers)
													.map(([k, v]) => `${k}: ${v}`)
													.join("\n")}
											</code>
										</pre>
									)}
									<pre className={styles.snippetPre} style={{ maxHeight: 280 }}>
										<code>{JSON.stringify(result.body, null, 2)}</code>
									</pre>
								</>
							)}
						</div>
					</div>
				</div>
			</div>
		</dialog>
	);
}
