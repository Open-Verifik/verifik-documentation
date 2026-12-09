import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "@docusaurus/Link";
import { ArrowUpRight, Check, Copy, ShieldCheck, Terminal } from "lucide-react";
import styles from "./styles.module.css";

const SCENARIOS = [
	{
		id: "colombia-cedula",
		label: "Colombia Cédula",
		method: "GET",
		endpoint: "/v2/co/cedula",
		latency: "380ms",
		status: "200 OK",
		docsHref: "/identity/colombia/",
		docsLabel: "Colombia Cédula docs",
		note: "Direct Registraduría lookup · CC & PPT",
		languages: [
			{
				id: "curl",
				label: "cURL",
				code: `curl -G "https://api.verifik.co/v2/co/cedula" \\
  -H "Accept: application/json" \\
  -H "Authorization: Bearer $VERIFIK_TOKEN" \\
  --data-urlencode "documentType=CC" \\
  --data-urlencode "documentNumber=1121329662"`,
			},
			{
				id: "node",
				label: "Node.js",
				code: `const params = new URLSearchParams({
  documentType: "CC",
  documentNumber: "1121329662",
});

const res = await fetch(\`https://api.verifik.co/v2/co/cedula?\${params}\`, {
  headers: {
    Accept: "application/json",
    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,
  },
});
const result = await res.json();`,
			},
			{
				id: "python",
				label: "Python",
				code: `import os, requests

res = requests.get(
    "https://api.verifik.co/v2/co/cedula",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={"documentType": "CC", "documentNumber": "1121329662"},
    timeout=15,
)
print(res.json())`,
			},
		],
		response: {
			id: "I70IL",
			data: {
				documentType: "CC",
				documentNumber: "1121329662",
				firstName: "JULIO CESAR",
				lastName: "CABANA CONTRERAS",
				fullName: "JULIO CESAR CABANA CONTRERAS",
			},
			signature: {
				dateTime: "October 8, 2025 8:21 PM",
				message: "Certified by Verifik.co",
			},
		},
	},
	{
		id: "document-liveness",
		label: "Document Liveness",
		method: "POST",
		endpoint: "/v2/document-liveness",
		latency: "1.1s",
		status: "200 OK",
		docsHref: "/resources/create-a-document-liveness/",
		docsLabel: "Document Liveness docs",
		note: "4 PAD pipelines + optional $0.00 AI forensic report",
		languages: [
			{
				id: "curl",
				label: "cURL",
				code: `curl -X POST "https://api.verifik.co/v2/document-liveness" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $VERIFIK_TOKEN" \\
  -d '{
    "image": "<base64-or-allowlisted-https-url>",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "portraitSubstitutionCalibration": "HARD",
    "includeForensicReport": true
  }'`,
			},
			{
				id: "node",
				label: "Node.js",
				code: `const res = await fetch("https://api.verifik.co/v2/document-liveness", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,
  },
  body: JSON.stringify({
    image: base64DocumentPhoto,
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    portraitSubstitutionCalibration: "HARD",
    includeForensicReport: true,
  }),
});`,
			},
			{
				id: "python",
				label: "Python",
				code: `import os, requests

res = requests.post(
    "https://api.verifik.co/v2/document-liveness",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    json={
        "image": base64_document_photo,
        "validateScreenReplay": True,
        "validatePrintedCopy": True,
        "validatePortraitSubstitution": True,
        "validateDigitalManipulation": True,
        "portraitSubstitutionCalibration": "HARD",
        "includeForensicReport": True,
    },
    timeout=30,
)`,
			},
		],
		response: {
			id: "DL9X2",
			data: {
				isLive: true,
				aggregatedScore: 0.7764,
				chargesCount: 4,
				screenReplayProbability: 0.9412,
				printedCopyProbability: 0.7764,
				portraitSubstitutionProbability: 0.9688,
				digitalManipulationProbability: 0.9521,
				forensicAnalysis: {
					recommendation: "APPROVE",
					suspiciousRegions: [],
					summary: "Natural physical card texture and intact portrait region.",
				},
			},
			signature: {
				dateTime: "December 8, 2026 5:30 PM",
				message: "Certified by Verifik.co",
			},
		},
	},
	{
		id: "face-liveness",
		label: "Face Liveness",
		method: "POST",
		endpoint: "/v2/face-recognition/liveness",
		latency: "440ms",
		status: "200 OK",
		docsHref: "/biometrics/liveness/",
		docsLabel: "Face Liveness docs",
		note: "iBeta Level 2 · ISO 30107 single-frame PAD",
		languages: [
			{
				id: "curl",
				label: "cURL",
				code: `curl -X POST "https://api.verifik.co/v2/face-recognition/liveness" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $VERIFIK_TOKEN" \\
  -d '{
    "os": "DESKTOP",
    "image": "<base64-or-https-url>",
    "liveness_min_score": 0.6
  }'`,
			},
			{
				id: "node",
				label: "Node.js",
				code: `const res = await fetch("https://api.verifik.co/v2/face-recognition/liveness", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,
  },
  body: JSON.stringify({
    os: "DESKTOP",
    image: selfieBase64,
    liveness_min_score: 0.6,
  }),
});`,
			},
			{
				id: "python",
				label: "Python",
				code: `import os, requests

res = requests.post(
    "https://api.verifik.co/v2/face-recognition/liveness",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    json={
        "os": "DESKTOP",
        "image": selfie_base64,
        "liveness_min_score": 0.6,
    },
    timeout=15,
)`,
			},
		],
		response: {
			id: "JQ4RM",
			data: {
				passed: true,
				min_score: 0.6,
				liveness_score: 0.98,
			},
			signature: {
				dateTime: "January 16, 2024 3:44 PM",
				message: "Certified by Verifik.co",
			},
		},
	},
	{
		id: "smart-reports",
		label: "SmartReports PDF",
		method: "POST",
		endpoint: "/v2/smart-reports/run",
		latency: "3.4s",
		status: "200 OK",
		docsHref: "/smart-reports/run-a-smart-report/",
		docsLabel: "SmartReports Run docs",
		note: "Run checks, score risk, render PDF & email in 1 call",
		languages: [
			{
				id: "curl",
				label: "cURL",
				code: `curl -X POST "https://api.verifik.co/v2/smart-reports/run" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $VERIFIK_JWT" \\
  -d '{
    "systemKey": "co-full-kyc-background",
    "inputs": { "documentType": "CC", "documentNumber": "1032386359" },
    "mode": "sync",
    "generatePdf": true,
    "score": true,
    "emailTo": ["compliance@example.com"]
  }'`,
			},
			{
				id: "node",
				label: "Node.js",
				code: `const res = await fetch("https://api.verifik.co/v2/smart-reports/run", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: \`Bearer \${process.env.VERIFIK_JWT}\`,
  },
  body: JSON.stringify({
    systemKey: "co-full-kyc-background",
    inputs: { documentType: "CC", documentNumber: "1032386359" },
    mode: "sync",
    generatePdf: true,
    score: true,
    emailTo: ["compliance@example.com"],
  }),
});`,
			},
			{
				id: "python",
				label: "Python",
				code: `import os, requests

res = requests.post(
    "https://api.verifik.co/v2/smart-reports/run",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_JWT']}"},
    json={
        "systemKey": "co-full-kyc-background",
        "inputs": {"documentType": "CC", "documentNumber": "1032386359"},
        "mode": "sync",
        "generatePdf": True,
        "score": True,
        "emailTo": ["compliance@example.com"],
    },
)`,
			},
		],
		response: {
			data: {
				mode: "sync",
				report: {
					_id: "6801a2b3c4d5e6f7a8b9c0d1",
					status: "sent",
					externalRefId: "applicant-42",
				},
				batch: {
					status: "completed",
					completedRows: 1,
					creditsSpent: 2,
				},
				pdf: {
					ready: true,
					engine: "puppeteer",
					downloadUrl: "/v2/smart-reports/6801a2b3.../pdf",
				},
			},
		},
	},
	{
		id: "verifik-mcp",
		label: "Verifik MCP",
		method: "MCP",
		endpoint: "verifik_list_catalog → verifik_get_feature",
		latency: "0 credits",
		status: "FREE DISCOVERY",
		docsHref: "/ai/mcp/",
		docsLabel: "Verifik MCP docs",
		note: "Live schema & credit-cost discovery for AI coding agents",
		languages: [
			{
				id: "mcp",
				label: "MCP Flow",
				code: `// 1. Discover available APIs for Colombia (free)
call_tool("verifik_list_catalog", {
  country: "Colombia",
  category: "identity"
})

// 2. Inspect exact schema & credit cost before execution
call_tool("verifik_get_feature", {
  code: "co_cedula"
})`,
			},
			{
				id: "claude",
				label: "Claude Code",
				code: `claude mcp add --transport http verifik https://mcp.verifik.co/mcp \\
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"`,
			},
			{
				id: "cursor",
				label: "Cursor JSON",
				code: `{
  "mcpServers": {
    "verifik": {
      "command": "npx",
      "args": ["-y", "@verifik/mcp"],
      "env": {
        "VERIFIK_API_TOKEN": "YOUR_API_TOKEN",
        "VERIFIK_API_BASE": "https://api.verifik.co"
      }
    }
  }
}`,
			},
		],
		response: {
			tool: "verifik_get_feature",
			cost: 0,
			feature: {
				code: "co_cedula",
				method: "GET",
				path: "/v2/co/cedula",
				requiredParams: ["documentType", "documentNumber"],
				allowedDocumentTypes: ["CC", "PPT"],
				requiresHumanApprovalBeforePaidCall: true,
			},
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

export default function HeroApiShowcase() {
	const [activeScenarioId, setActiveScenarioId] = useState(SCENARIOS[0].id);
	const [activeLangByScenario, setActiveLangByScenario] = useState({});
	const [copied, setCopied] = useState(false);
	const timerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (timerRef.current) clearTimeout(timerRef.current);
		};
	}, []);

	const scenario = useMemo(
		() => SCENARIOS.find((item) => item.id === activeScenarioId) || SCENARIOS[0],
		[activeScenarioId]
	);

	const activeLangId = activeLangByScenario[scenario.id] || scenario.languages[0].id;
	const activeLang = useMemo(
		() => scenario.languages.find((item) => item.id === activeLangId) || scenario.languages[0],
		[scenario, activeLangId]
	);

	const highlightedResponse = useMemo(
		() => renderHighlightedJson(scenario.response),
		[scenario.response]
	);

	const handleSelectScenario = useCallback((id) => {
		setActiveScenarioId(id);
		setCopied(false);
	}, []);

	const handleSelectLang = useCallback(
		(langId) => {
			setActiveLangByScenario((prev) => ({ ...prev, [scenario.id]: langId }));
			setCopied(false);
		},
		[scenario.id]
	);

	const handleCopy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(activeLang.code);
			setCopied(true);
			if (timerRef.current) clearTimeout(timerRef.current);
			timerRef.current = setTimeout(() => setCopied(false), 1800);
		} catch {
			setCopied(false);
		}
	}, [activeLang.code]);

	const methodClass =
		scenario.method === "GET"
			? styles.methodGet
			: scenario.method === "MCP"
				? styles.methodMcp
				: styles.methodPost;

	return (
		<div className={styles.shell} aria-label="Interactive Verifik API showcase">
			<div className={styles.chrome}>
				<div className={styles.dots} aria-hidden="true">
					<span className={`${styles.dot} ${styles.dotRed}`} />
					<span className={`${styles.dot} ${styles.dotYellow}`} />
					<span className={`${styles.dot} ${styles.dotGreen}`} />
				</div>
				<div className={styles.endpointBadge} title={`${scenario.method} ${scenario.endpoint}`}>
					<span className={`${styles.method} ${methodClass}`}>{scenario.method}</span>
					<span>{scenario.endpoint}</span>
				</div>
				<div className={styles.statusPill}>
					<span className={styles.statusDot} aria-hidden="true" />
					<span>{scenario.status}</span>
				</div>
			</div>

			<div className={styles.scenarioBar} role="tablist" aria-label="API scenarios">
				{SCENARIOS.map((item) => {
					const isActive = item.id === scenario.id;
					return (
						<button
							key={item.id}
							type="button"
							role="tab"
							aria-selected={isActive}
							className={`${styles.scenarioTab} ${isActive ? styles.scenarioTabActive : ""}`}
							onClick={() => handleSelectScenario(item.id)}
						>
							{item.label}
						</button>
					);
				})}
			</div>

			<div className={styles.paneBar}>
				<div className={styles.langTabs} role="tablist" aria-label="Request language">
					{scenario.languages.map((lang) => {
						const isActive = lang.id === activeLang.id;
						return (
							<button
								key={lang.id}
								type="button"
								role="tab"
								aria-selected={isActive}
								className={`${styles.langTab} ${isActive ? styles.langTabActive : ""}`}
								onClick={() => handleSelectLang(lang.id)}
							>
								{lang.label}
							</button>
						);
					})}
				</div>
				<button
					type="button"
					className={`${styles.copyBtn} ${copied ? styles.copyBtnCopied : ""}`}
					onClick={handleCopy}
					aria-label={`Copy ${activeLang.label} snippet`}
				>
					{copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
					<span>{copied ? "Copied" : "Copy"}</span>
				</button>
			</div>

			<pre className={styles.codeBlock}>
				<code>{activeLang.code}</code>
			</pre>

			<div className={styles.responseHeader}>
				<span className={styles.responseMeta}>
					<Terminal size={13} aria-hidden="true" />
					<span>Certified JSON Response</span>
				</span>
				<span className={styles.responseMeta}>
					<span>{scenario.latency}</span>
					<span className={styles.certifiedTag}>
						<ShieldCheck size={12} aria-hidden="true" />
						<span>Certified</span>
					</span>
				</span>
			</div>

			<pre className={styles.responseBlock}>
				<code>{highlightedResponse}</code>
			</pre>

			<div className={styles.footer}>
				<span className={styles.footerNote}>{scenario.note}</span>
				<Link className={styles.docsLink} to={scenario.docsHref}>
					<span>{scenario.docsLabel}</span>
					<ArrowUpRight size={14} aria-hidden="true" />
				</Link>
			</div>
		</div>
	);
}
