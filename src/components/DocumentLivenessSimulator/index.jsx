import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import {
	AlertTriangle,
	Check,
	CheckCircle2,
	Clock,
	Copy,
	Cpu,
	FileCheck2,
	Printer,
	ShieldAlert,
	Smartphone,
	Sparkles,
	UserX,
} from "lucide-react";
import styles from "./styles.module.css";

const CALIBRATION_THRESHOLDS = {
	SOFT: 0.35,
	REGULAR: 0.5,
	HARD: 0.7,
};

const CALIBRATIONS = ["SOFT", "REGULAR", "HARD"];

const CHECKS = [
	{
		id: "screenReplay",
		label: "Screen Replay",
		flagKey: "validateScreenReplay",
		calKey: "screenReplayCalibration",
		probKey: "screenReplayProbability",
	},
	{
		id: "printedCopy",
		label: "Printed Copy",
		flagKey: "validatePrintedCopy",
		calKey: "printedCopyCalibration",
		probKey: "printedCopyProbability",
	},
	{
		id: "portraitSubstitution",
		label: "Portrait Substitution",
		flagKey: "validatePortraitSubstitution",
		calKey: "portraitSubstitutionCalibration",
		probKey: "portraitSubstitutionProbability",
	},
	{
		id: "digitalManipulation",
		label: "Digital Manipulation",
		flagKey: "validateDigitalManipulation",
		calKey: "digitalManipulationCalibration",
		probKey: "digitalManipulationProbability",
	},
];

const SCENARIOS = [
	{
		id: "genuine",
		title: "Genuine Physical ID",
		subtitle: "Natural card surface & intact portrait",
		Icon: FileCheck2,
		scores: {
			screenReplay: 0.9412,
			printedCopy: 0.8841,
			portraitSubstitution: 0.9688,
			digitalManipulation: 0.9521,
		},
		forensic: {
			summary:
				"Document exhibits natural physical card texture, consistent field typography, and an intact portrait region with no signs of screen replay or digital tampering.",
			suspiciousRegions: [],
			visualIndicators: [
				"Natural surface specular response",
				"Uniform typography and baseline alignment",
			],
		},
	},
	{
		id: "screen-replay",
		title: "Phone Screen Replay Attack",
		subtitle: "Captured off an OLED/LCD display",
		Icon: Smartphone,
		scores: {
			screenReplay: 0.085,
			printedCopy: 0.842,
			portraitSubstitution: 0.911,
			digitalManipulation: 0.887,
		},
		forensic: {
			summary:
				"Visible RGB moire interference and dark display bezel along the upper border indicate a photograph of an electronic screen rather than a physical ID card.",
			suspiciousRegions: [
				{
					region: "Upper border",
					finding: "Visible LCD bezel and backlit glow",
					severity: "HIGH",
				},
				{
					region: "Card background",
					finding: "Repeating diagonal subpixel moire grid",
					severity: "HIGH",
				},
			],
			visualIndicators: [
				"LCD subpixel moire grid",
				"Monitor bezel visible at top edge",
			],
		},
	},
	{
		id: "printed-copy",
		title: "Printed Photocopy",
		subtitle: "Score 0.421 — fails REGULAR & HARD",
		Icon: Printer,
		scores: {
			screenReplay: 0.8934,
			printedCopy: 0.421,
			portraitSubstitution: 0.9025,
			digitalManipulation: 0.864,
		},
		forensic: {
			summary:
				"Matte paper fiber reflectance and CMYK halftone dot patterns across security Guilloche lines indicate a color laser printout rather than a laminated ID substrate.",
			suspiciousRegions: [
				{
					region: "Security background",
					finding: "CMYK halftone dot screening on fine microprint",
					severity: "HIGH",
				},
				{
					region: "Card perimeter",
					finding: "Hand-trimmed paper edge without polycarbonate thickness",
					severity: "MEDIUM",
				},
			],
			visualIndicators: [
				"Flat matte reflectance profile",
				"Halftone dot matrix visible in microtext",
			],
		},
	},
	{
		id: "swapped-portrait",
		title: "Swapped Portrait",
		subtitle: "Score 0.612 — caught by HARD calibration",
		Icon: UserX,
		scores: {
			screenReplay: 0.9215,
			printedCopy: 0.867,
			portraitSubstitution: 0.612,
			digitalManipulation: 0.748,
		},
		forensic: {
			summary:
				"Portrait region shows mismatched directional lighting, compressed edge halo along the shoulders, and noise-floor discontinuity relative to the surrounding card.",
			suspiciousRegions: [
				{
					region: "Portrait boundary",
					finding: "Sharp cut-out halo and mismatched ambient lighting",
					severity: "HIGH",
				},
				{
					region: "Security overlay",
					finding: "Holographic seal interrupted across portrait edge",
					severity: "MEDIUM",
				},
			],
			visualIndicators: [
				"Sensor noise mismatch in portrait crop",
				"Interrupted security watermark over face region",
			],
		},
	},
];

function renderHighlightedJson(value) {
	const text = JSON.stringify(value, null, 2);
	const tokenRegex =
		/("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

	const nodes = [];
	let lastIndex = 0;
	let match;
	let idx = 0;

	while ((match = tokenRegex.exec(text)) !== null) {
		if (match.index > lastIndex) {
			nodes.push(
				<span key={`p-${idx++}`} className={styles.tokPunc}>
					{text.slice(lastIndex, match.index)}
				</span>
			);
		}
		const token = match[0];
		let cls = styles.tokNum;
		if (token.startsWith('"')) {
			cls = match[2] ? styles.tokKey : styles.tokStr;
		} else if (token === "true" || token === "false") {
			cls = styles.tokBool;
		} else if (token === "null") {
			cls = styles.tokNull;
		}
		nodes.push(
			<span key={`t-${idx++}`} className={cls}>
				{token}
			</span>
		);
		lastIndex = tokenRegex.lastIndex;
	}

	if (lastIndex < text.length) {
		nodes.push(
			<span key={`p-${idx++}`} className={styles.tokPunc}>
				{text.slice(lastIndex)}
			</span>
		);
	}
	return nodes;
}

export default function DocumentLivenessSimulator() {
	const [scenarioId, setScenarioId] = useState("screen-replay");
	const [enabled, setEnabled] = useState({
		screenReplay: true,
		printedCopy: true,
		portraitSubstitution: true,
		digitalManipulation: true,
	});
	const [calibrations, setCalibrations] = useState({
		screenReplay: "REGULAR",
		printedCopy: "REGULAR",
		portraitSubstitution: "HARD",
		digitalManipulation: "HARD",
	});
	const [includeForensicReport, setIncludeForensicReport] = useState(true);
	const [outputTab, setOutputTab] = useState("response");
	const [copied, setCopied] = useState(false);
	const copyTimerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
		};
	}, []);

	const scenario = useMemo(
		() => SCENARIOS.find((item) => item.id === scenarioId) || SCENARIOS[0],
		[scenarioId]
	);

	const activeChecks = useMemo(
		() => CHECKS.filter((check) => enabled[check.id]),
		[enabled]
	);

	const evaluation = useMemo(() => {
		if (activeChecks.length === 0) {
			return {
				httpStatus: 409,
				isLive: false,
				chargesCount: 0,
				estimatedLatency: "~0.1s",
				failedChecks: [],
				response: {
					code: "Conflict",
					message: "At least one validation must be selected",
				},
			};
		}

		const perCheck = {};
		const failedChecks = [];
		const decisionConfidence = {};
		let minScore = 1;

		for (const check of activeChecks) {
			const prob = scenario.scores[check.id];
			const cal = calibrations[check.id];
			const threshold = CALIBRATION_THRESHOLDS[cal];
			const passed = prob >= threshold;
			perCheck[check.probKey] = prob;
			decisionConfidence[check.id] = Number(Math.min(0.99, Math.max(0.74, passed ? prob : 1 - prob)).toFixed(4));
			if (prob < minScore) minScore = prob;
			if (!passed) failedChecks.push(check.id);
		}

		const isLive = failedChecks.length === 0;
		const overallConfidence = Number(
			Math.min(...Object.values(decisionConfidence)).toFixed(4)
		);
		decisionConfidence.overall = overallConfidence;

		const data = {
			_id: "69001b0d3440483cbaae2d68",
			imageSaved: false,
			validateScreenReplay: enabled.screenReplay,
			validatePrintedCopy: enabled.printedCopy,
			validatePortraitSubstitution: enabled.portraitSubstitution,
			validateDigitalManipulation: enabled.digitalManipulation,
		};

		for (const check of activeChecks) {
			data[check.calKey] = calibrations[check.id];
		}
		Object.assign(data, perCheck);

		data.isLive = isLive;
		data.aggregatedScore = Number(minScore.toFixed(4));
		data.aggregateWarnings = [];
		data.chargesCount = activeChecks.length;
		data.decisionConfidence = decisionConfidence;

		if (includeForensicReport) {
			data.forensicAnalysis = {
				summary: isLive && scenario.id !== "genuine"
					? "Enabled pipelines passed the selected calibration thresholds; consider stricter calibration (REGULAR or HARD) if higher assurance is required."
					: scenario.forensic.summary,
				suspiciousRegions: isLive ? [] : scenario.forensic.suspiciousRegions,
				visualIndicators: scenario.forensic.visualIndicators,
				recommendation: isLive ? "APPROVE" : "REJECT",
			};
		}

		return {
			httpStatus: 200,
			isLive,
			chargesCount: activeChecks.length,
			estimatedLatency: includeForensicReport ? "~6.0s" : "~1.1s",
			failedChecks,
			response: {
				id: isLive ? "DL9X2" : "DL9X3",
				data,
				signature: {
					dateTime: "December 8, 2026 5:30 PM",
					message: "Certified by Verifik.co",
				},
			},
		};
	}, [activeChecks, calibrations, enabled, includeForensicReport, scenario]);

	const requestPayload = useMemo(() => {
		const body = {
			image: "<base64-or-allowlisted-https-url>",
			validateScreenReplay: enabled.screenReplay,
			validatePrintedCopy: enabled.printedCopy,
			validatePortraitSubstitution: enabled.portraitSubstitution,
			validateDigitalManipulation: enabled.digitalManipulation,
		};
		for (const check of activeChecks) {
			body[check.calKey] = calibrations[check.id];
		}
		body.includeForensicReport = includeForensicReport;
		body.saveImage = false;
		return body;
	}, [activeChecks, calibrations, enabled, includeForensicReport]);

	const curlCommand = useMemo(() => {
		const jsonBody = JSON.stringify(requestPayload, null, 2);
		return `curl -X POST "https://api.verifik.co/v2/document-liveness" \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer $VERIFIK_TOKEN" \\\n  -d '${jsonBody}'`;
	}, [requestPayload]);

	const activeCopyText = useMemo(() => {
		if (outputTab === "curl") return curlCommand;
		if (outputTab === "request") return JSON.stringify(requestPayload, null, 2);
		return JSON.stringify(evaluation.response, null, 2);
	}, [curlCommand, evaluation.response, outputTab, requestPayload]);

	const highlightedResponse = useMemo(
		() => renderHighlightedJson(evaluation.response),
		[evaluation.response]
	);
	const highlightedRequest = useMemo(
		() => renderHighlightedJson(requestPayload),
		[requestPayload]
	);

	const handleToggleCheck = useCallback((id) => {
		setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
	}, []);

	const handleSetCalibration = useCallback((id, level) => {
		setCalibrations((prev) => ({ ...prev, [id]: level }));
	}, []);

	const handleCopy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(activeCopyText);
			setCopied(true);
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
			copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
		} catch {
			setCopied(false);
		}
	}, [activeCopyText]);

	const verdictClass =
		evaluation.httpStatus === 409
			? styles.verdictError
			: evaluation.isLive
				? styles.verdictLive
				: styles.verdictSpoof;

	const verdictText =
		evaluation.httpStatus === 409
			? "409 Conflict"
			: evaluation.isLive
				? "LIVE · APPROVE"
				: "SPOOF · REJECT";

	return (
		<section className={styles.simulator} aria-label="Interactive Document Liveness Calibration Simulator">
			<div className={styles.topBar}>
				<div className={styles.topTitleWrap}>
					<span className={styles.topEyebrow}>
						<Cpu size={13} aria-hidden="true" />
						<span>Interactive Calibration Lab · POST /v2/document-liveness</span>
					</span>
					<h3 className={styles.topTitle}>Document Liveness Simulator</h3>
				</div>

				<div className={styles.telemetryRow}>
					<span className={styles.metricPill}>
						<span>Pipelines:</span>
						<strong>{evaluation.chargesCount}</strong>
					</span>
					<span className={styles.metricPill}>
						<Clock size={12} aria-hidden="true" />
						<span>Latency:</span>
						<strong>{evaluation.estimatedLatency}</strong>
					</span>
					<span className={styles.metricPill}>
						<span>Forensic add-on:</span>
						<strong>No extra charge</strong>
					</span>
					<span className={`${styles.verdict} ${verdictClass}`} aria-live="polite">
						{evaluation.httpStatus === 409 ? (
							<AlertTriangle size={13} aria-hidden="true" />
						) : evaluation.isLive ? (
							<CheckCircle2 size={13} aria-hidden="true" />
						) : (
							<ShieldAlert size={13} aria-hidden="true" />
						)}
						<span>{verdictText}</span>
					</span>
				</div>
			</div>

			{/* Test Scenario Selector */}
			<div className={styles.scenarioStrip}>
				<p className={styles.stripLabel}>1. Select a test document scenario</p>
				<div className={styles.scenarioGrid} role="radiogroup" aria-label="Test document scenarios">
					{SCENARIOS.map(({ id, title, subtitle, Icon }) => {
						const active = id === scenario.id;
						return (
							<button
								key={id}
								type="button"
								role="radio"
								aria-checked={active}
								className={`${styles.scenarioCard} ${active ? styles.scenarioCardActive : ""}`}
								onClick={() => setScenarioId(id)}
							>
								<span className={styles.scenarioCardTop}>
									<Icon size={16} aria-hidden="true" />
									<span>{title}</span>
								</span>
								<span className={styles.scenarioCardSub}>{subtitle}</span>
							</button>
						);
					})}
				</div>
			</div>

			{/* 2-Column Workspace */}
			<div className={styles.body}>
				<div className={styles.controlsCol}>
					<p className={styles.stripLabel}>2. Configure anti-spoofing pipelines &amp; calibration</p>

					{CHECKS.map((check) => {
						const isOn = enabled[check.id];
						const cal = calibrations[check.id];
						const threshold = CALIBRATION_THRESHOLDS[cal];
						const score = scenario.scores[check.id];
						const passed = score >= threshold;

						return (
							<div
								key={check.id}
								className={`${styles.checkCard} ${!isOn ? styles.checkCardDisabled : ""}`}
							>
								<div className={styles.checkHeader}>
									<label className={styles.toggleLabel}>
										<input
											type="checkbox"
											className={styles.checkbox}
											checked={isOn}
											onChange={() => handleToggleCheck(check.id)}
										/>
										<span>
											<span className={styles.checkName}>{check.label}</span>
											<span className={styles.checkKey}>{check.flagKey}</span>
										</span>
									</label>

									<span
										className={`${styles.checkStatus} ${
											!isOn
												? styles.checkOff
												: passed
													? styles.checkPass
													: styles.checkFail
										}`}
									>
										{!isOn ? "OFF" : passed ? "PASS" : "SPOOF"}
									</span>
								</div>

								{isOn ? (
									<div className={styles.checkControls}>
										<div className={styles.calGroup} role="group" aria-label={`${check.label} calibration`}>
											{CALIBRATIONS.map((level) => (
												<button
													key={level}
													type="button"
													aria-pressed={cal === level}
													className={`${styles.calBtn} ${cal === level ? styles.calBtnActive : ""}`}
													onClick={() => handleSetCalibration(check.id, level)}
												>
													{level} ({CALIBRATION_THRESHOLDS[level].toFixed(2)})
												</button>
											))}
										</div>

										<div className={styles.meterRow}>
											<div className={styles.meterTrack} aria-hidden="true">
												<div
													className={`${styles.meterFill} ${passed ? styles.meterFillPass : styles.meterFillFail}`}
													style={{ width: `${Math.round(score * 100)}%` }}
												/>
												<span
													className={styles.meterThreshold}
													style={{ left: `${Math.round(threshold * 100)}%` }}
													title={`Threshold: ${threshold.toFixed(2)}`}
												/>
											</div>
											<span className={styles.meterValue}>
												{score.toFixed(3)} / {threshold.toFixed(2)}
											</span>
										</div>
									</div>
								) : null}
							</div>
						);
					})}

					{/* Forensic Report Toggle */}
					<div className={styles.forensicCard}>
						<div className={styles.forensicInfo}>
							<div className={styles.forensicTitleRow}>
								<Sparkles size={14} aria-hidden="true" />
								<span className={styles.forensicTitle}>includeForensicReport</span>
								<span className={styles.freeBadge}>No extra charge</span>
							</div>
							<p className={styles.forensicSub}>
								Attaches structured AI <code>forensicAnalysis</code> (summary, suspicious regions, recommendation). Typical latency: <strong>~1.1s</strong> off vs <strong>~6.0s</strong> on.
							</p>
						</div>

						<button
							type="button"
							role="switch"
							aria-checked={includeForensicReport}
							aria-label="Toggle includeForensicReport"
							className={`${styles.switchBtn} ${includeForensicReport ? styles.switchBtnOn : ""}`}
							onClick={() => setIncludeForensicReport((prev) => !prev)}
						>
							<span className={styles.switchKnob} />
						</button>
					</div>
				</div>

				{/* Right Output Column */}
				<div className={styles.outputCol}>
					<div className={styles.outputBar}>
						<div className={styles.outputTabs} role="tablist" aria-label="Simulator payload view">
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "response"}
								className={`${styles.outputTab} ${outputTab === "response" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("response")}
							>
								Response ({evaluation.httpStatus})
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "request"}
								className={`${styles.outputTab} ${outputTab === "request" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("request")}
							>
								Request JSON
							</button>
							<button
								type="button"
								role="tab"
								aria-selected={outputTab === "curl"}
								className={`${styles.outputTab} ${outputTab === "curl" ? styles.outputTabActive : ""}`}
								onClick={() => setOutputTab("curl")}
							>
								cURL
							</button>
						</div>

						<button
							type="button"
							className={`${styles.copyBtn} ${copied ? styles.copyBtnCopied : ""}`}
							onClick={handleCopy}
						>
							{copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
							<span>{copied ? "Copied" : "Copy"}</span>
						</button>
					</div>

					{includeForensicReport && evaluation.httpStatus === 200 && outputTab === "response" ? (
						<div className={styles.forensicPreview}>
							<div className={styles.forensicPreviewHead}>
								<span>AI Forensic Analysis Preview</span>
								<span>
									Recommendation: {evaluation.response.data.forensicAnalysis.recommendation}
								</span>
							</div>
							<p className={styles.forensicPreviewText}>
								{evaluation.response.data.forensicAnalysis.summary}
							</p>
							{evaluation.response.data.forensicAnalysis.suspiciousRegions.length > 0 ? (
								<div className={styles.regionChips}>
									{evaluation.response.data.forensicAnalysis.suspiciousRegions.map((item) => (
										<span key={item.region} className={styles.regionChip}>
											{item.region}: {item.finding} ({item.severity})
										</span>
									))}
								</div>
							) : null}
						</div>
					) : null}

					<pre className={styles.codeOut}>
						<code>
							{outputTab === "curl"
								? curlCommand
								: outputTab === "request"
									? highlightedRequest
									: highlightedResponse}
						</code>
					</pre>

					<div className={styles.outputFooter}>
						<span>Credits returned if the source can't be reached · Max 8 MB image</span>
						<Link to="/resources/create-a-document-liveness/">
							Full endpoint reference →
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
