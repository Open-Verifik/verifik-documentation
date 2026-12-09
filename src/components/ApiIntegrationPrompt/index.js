import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, ChevronUp, Copy, Terminal } from "lucide-react";
import styles from "./styles.module.css";

const VERIFIK_API_PROMPT = `Integrate Verifik APIs into my backend for server-to-server identity, business, vehicle, biometric, and compliance verification.

## Base URLs & Authentication
- Primary REST API: https://api.verifik.co
- Async Queue Gateway: https://async.verifik.co (append any catalog path with type=queue for 202 async processing)
- Hosted MCP Server: https://mcp.verifik.co/mcp (Streamable HTTP) or npx -y @verifik/mcp (stdio)
- Required headers on protected endpoints:
  Authorization: Bearer <VERIFIK_TOKEN>
  Content-Type: application/json
- Optional cost tracking header: x-cost-center: <COST_CENTER_CODE_OR_ID>
- Environment variable: VERIFIK_TOKEN (server-side only; never expose in browser code)

## Safety & Schema Discovery Rule (Important)
- Do not guess country query parameters or body fields across the 240+ documented country endpoints.
- Before calling any paid country endpoint, inspect its documentation (.md mirror) or call MCP tools:
  1. verifik_list_catalog (free metadata)
  2. verifik_get_feature (free schema, method, fields, and credit cost)
- No general public sandbox key is published for live registries; ask for human confirmation before running credit-consuming requests.

## 4 Ways to Integrate Verifik

### 1. Hosted Flows (SmartEnroll KYC & SmartAccess Auth)
- POST /v2/app-registrations — JSON: { project, projectFlow, email | phone + countryCode, fullName, language }. Returns hosted enrollment token & link (120m TTL).
- POST /v2/app-registrations/{id}/resend-link — Mint a fresh 30m hosted continuation URL for incomplete enrollments.
- GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation,informationValidation — Retrieve status and scores.
- PUT /v2/app-registrations/{id}/sync — Sync enrollment state.
- POST /v3/auth/step-up — Create an action-bound AAL2 challenge (Passkey/TOTP) with ES256 JWKS proof tokens.

### 2. Standalone Server-to-Server APIs
- Country & Global Lookups (240+ documented country endpoints): GET /v2/{country}/... (e.g. GET /v2/co/cedula?documentType=CC&documentNumber=..., GET /v2/ofac, GET /v3/co/rues-complete)
- Document Liveness (anti-spoofing): POST /v2/document-liveness — JSON: { image, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, includeForensicReport }
- Biometrics & Face:
  - POST /v2/face-recognition/liveness — JSON: { os: "DESKTOP"|"IOS"|"ANDROID", image, liveness_min_score }
  - POST /v2/face-recognition/compare — JSON: { probe: [base64], gallery: [base64], search_mode: "FAST"|"ACCURATE", compare_min_score }
  - POST /v2/face-recognition/compare-with-liveness — JSON: { probe, gallery: [base64], search_mode, liveness_min_score, compare_min_score }
  - POST /v2/face-recognition/search — JSON: { images: [base64], min_score, search_mode, collection_id, max_results }
- SmartScan OCR:
  - POST /v3/ocr/scan-studio — JSON: { image, documentType }
  - POST /v2/ocr/scan-agent — JSON: { image, backImage, documentType, template }
  - POST /v2/ocr/scan-prompt — JSON: prompt-based legal document extraction
- Communication:
  - POST /v2/communication/email — JSON: { project, validationMethod: "verificationCode"|"manual", email, type }
  - POST /v2/communication/sms — JSON: { phone, countryCode, language }
  - POST /v2/communication/whatsapp — JSON: { phone, countryCode, whatsappTemplate }

### 3. Batch Orchestration & Scored Reports (SmartBatch & SmartReports)
- GET /v2/smart-batch-presets — Discover built-in chained presets and estimatedCreditsPerRow (free).
- POST /v2/smart-reports/run — JSON: { systemKey | batchConfigurationId, inputs | rows, mode: "sync"|"async", generatePdf }. Runs chained checks, computes verificationScore, renders PDF/HTML, and dispatches webhooks.
- Async Queue: send any GET/POST catalog check to https://async.verifik.co/v2/... with type=queue to receive 202 Accepted and webhook/poll via GET /v2/smart-batches/{id}.

### 4. Management, Credits, Usage & Privacy
- Projects & Flows: GET/POST /v3/projects, PUT /v3/project-flows/{id}
- Webhooks: POST /v2/webhooks
- Account & Billing: GET /v2/clients/me, GET /v2/credits, GET /v2/usage?groupBy=country|endpoint|costCenter (free, 60 req/min)
- Cost Centers: POST /v2/cost-centers
- Data Retention & Erasure: GET /v2/data-retention/policy, DELETE /v2/app-registrations/{id}/data, POST /v2/data-retention/erase

## Response Envelope & Error Semantics
- Standard wrapper: { id, data, signature: { dateTime, message } }
- Common statuses: 200 (OK), 202 (Queued async), 401 (Unauthorized), 403 (Forbidden/OTP mismatch), 404 (Record not found), 409 (MissingParameter / conflict / duplicate registration), 429 (Rate limit / OTP cooldown), 504 (Upstream registry timeout).

## Example 1: Colombia National ID Lookup (Node.js)
const params = new URLSearchParams({ documentType: "CC", documentNumber: "123456789" });
const idRes = await fetch(\`https://api.verifik.co/v2/co/cedula?\${params}\`, {
  headers: {
    Accept: "application/json",
    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,
  },
});
const { data } = await idRes.json();

## Example 2: Document Liveness Anti-Spoofing (Node.js)
const liveRes = await fetch("https://api.verifik.co/v2/document-liveness", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: \`Bearer \${process.env.VERIFIK_TOKEN}\`,
  },
  body: JSON.stringify({
    image: base64DocumentImage,
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    includeForensicReport: true,
  }),
});
const liveness = await liveRes.json();

## Agent-Native Docs & Discovery
- Root Agent Skill: https://docs.verifik.co/skill.md
- Documentation Index (LLMs): https://docs.verifik.co/llms.txt
- Compact Endpoint Cheat-Sheet: https://docs.verifik.co/llms-api.txt
- OpenAPI 3.1 Spec: https://docs.verifik.co/openapi.json
- AI & MCP Setup: https://docs.verifik.co/ai/mcp/`;

const VERIFIK_MCP_PROMPT = `Connect this application to Verifik through Verifik MCP (Model Context Protocol).

## MCP Servers & Credentials
- Public API Catalog MCP (Streamable HTTP): https://mcp.verifik.co/mcp
  Header: Authorization: Bearer <VERIFIK_API_TOKEN>
- Local stdio MCP package: npx -y @verifik/mcp
  Env: VERIFIK_API_TOKEN (create at https://ai.verifik.co/settings/api-key) and VERIFIK_API_BASE=https://api.verifik.co
- SmartReports MCP (SmartReports workflows only): https://ai.verifik.co/mcp
- Never print, log, commit, or expose VERIFIK_API_TOKEN or VERIFIK_API_KEY in browser code.

## Safe Discovery & Execution Procedure
1. Inspect the codebase first (entry points, server routes, user model, tests). Do not change unrelated files.
2. Call verifik_list_catalog (free) to inspect the account's live enabled features and filter by country, baseCategory, code, or smartCheckOnly.
3. Call verifik_get_feature (free) for each candidate feature code to read its exact HTTP method, input JSON Schema, and credit cost.
4. Never invent an endpoint path, tool name, or credit cost. If credentials fail, call verifik_get_started to verify setup.
5. No general public sandbox key is published for live registries. Never invent test keys (such as vk_test_ or sk_test_). Ask for explicit human confirmation (mark AWAITING_HUMAN) before calling any credit-consuming production endpoint.
6. Destructive tools (such as face_recognition_persons_delete) require confirm: true and explicit user intent.
7. Test with unit tests and recorded fixtures so automated test runs never spend production credits.

## Useful MCP Filters
- VERIFIK_MCP_READ_ONLY=true — Disable POST and DELETE tools (or pass ?read_only=1 / x-verifik-read-only: true per request)
- VERIFIK_MCP_COUNTRY=Colombia,Mexico — Scope tools to specific countries
- VERIFIK_MCP_BASE_CATEGORY=identity,business,vehicle,background — Scope tools by domain
- VERIFIK_MCP_CODES=feature_code_1,feature_code_2 — Explicit feature allowlist
- VERIFIK_MCP_SMARTCHECK_ONLY=true — Limit to SmartCheck-enabled features

## Agent-Native Docs & Discovery
- Root Agent Skill: https://docs.verifik.co/skill.md
- AI & MCP Guide: https://docs.verifik.co/ai/mcp/
- Agent Skills Hub: https://docs.verifik.co/ai/skills/
- Full Documentation Index: https://docs.verifik.co/llms.txt`;

const LABELS = {
	en: {
		api: {
			title: "Verifik API & MCP Integration Prompt",
			badge: "AI-ready",
		},
		mcp: {
			title: "Verifik MCP Integration Prompt",
			badge: "MCP-ready",
		},
		endpoint: {
			title: "Endpoint AI Integration Prompt",
			badge: "Endpoint",
		},
		copy: "Copy prompt",
		copied: "Copied",
		expand: "Expand",
		collapse: "Collapse",
		pasteInto: "Paste into:",
		copiedMsg: "Prompt copied to clipboard",
		copyFallback: "Select the prompt text to copy",
	},
	es: {
		api: {
			title: "Prompt de integración API y MCP de Verifik",
			badge: "Listo para IA",
		},
		mcp: {
			title: "Prompt de integración MCP de Verifik",
			badge: "MCP",
		},
		endpoint: {
			title: "Prompt IA de integración del endpoint",
			badge: "Endpoint",
		},
		copy: "Copiar prompt",
		copied: "Copiado",
		expand: "Expandir",
		collapse: "Contraer",
		pasteInto: "Pégalo en:",
		copiedMsg: "Prompt copiado al portapapeles",
		copyFallback: "Selecciona el texto del prompt para copiarlo",
	},
	fr: {
		api: {
			title: "Prompt d'intégration API et MCP Verifik",
			badge: "Prêt pour l'IA",
		},
		mcp: {
			title: "Prompt d'intégration MCP Verifik",
			badge: "MCP",
		},
		endpoint: {
			title: "Prompt IA d'intégration de l'endpoint",
			badge: "Endpoint",
		},
		copy: "Copier le prompt",
		copied: "Copié",
		expand: "Déplier",
		collapse: "Réduire",
		pasteInto: "Coller dans :",
		copiedMsg: "Prompt copié",
		copyFallback: "Sélectionnez le texte du prompt pour le copier",
	},
	pt: {
		api: {
			title: "Prompt de integração API e MCP da Verifik",
			badge: "Pronto para IA",
		},
		mcp: {
			title: "Prompt de integração MCP da Verifik",
			badge: "MCP",
		},
		endpoint: {
			title: "Prompt IA de integração do endpoint",
			badge: "Endpoint",
		},
		copy: "Copiar prompt",
		copied: "Copiado",
		expand: "Expandir",
		collapse: "Recolher",
		pasteInto: "Cole em:",
		copiedMsg: "Prompt copiado",
		copyFallback: "Selecione o texto do prompt para copiar",
	},
	ko: {
		api: {
			title: "Verifik API 및 MCP 통합 프롬프트",
			badge: "AI 지원",
		},
		mcp: {
			title: "Verifik MCP 통합 프롬프트",
			badge: "MCP",
		},
		endpoint: {
			title: "엔드포인트 AI 통합 프롬프트",
			badge: "Endpoint",
		},
		copy: "프롬프트 복사",
		copied: "복사됨",
		expand: "펼치기",
		collapse: "접기",
		pasteInto: "붙여넣기:",
		copiedMsg: "클립보드에 복사되었습니다",
		copyFallback: "프롬프트 텍스트를 선택하여 복사하세요",
	},
	ja: {
		api: {
			title: "Verifik API・MCP 統合プロンプト",
			badge: "AI 対応",
		},
		mcp: {
			title: "Verifik MCP 統合プロンプト",
			badge: "MCP",
		},
		endpoint: {
			title: "エンドポイント AI 統合プロンプト",
			badge: "Endpoint",
		},
		copy: "プロンプトをコピー",
		copied: "コピー済み",
		expand: "展開",
		collapse: "折りたたむ",
		pasteInto: "貼り付け先:",
		copiedMsg: "クリップボードにコピーしました",
		copyFallback: "テキストを選択してコピーしてください",
	},
	"zh-CN": {
		api: {
			title: "Verifik API 与 MCP 集成提示词",
			badge: "AI 就绪",
		},
		mcp: {
			title: "Verifik MCP 集成提示词",
			badge: "MCP",
		},
		endpoint: {
			title: "接口 AI 集成提示词",
			badge: "Endpoint",
		},
		copy: "复制提示词",
		copied: "已复制",
		expand: "展开",
		collapse: "收起",
		pasteInto: "粘贴到：",
		copiedMsg: "提示词已复制到剪贴板",
		copyFallback: "请选中提示词文本进行复制",
	},
};

export function ApiIntegrationPrompt({ locale = "en", variant = "api", endpointPrompt, title, badge }) {
	const t = LABELS[locale] || LABELS.en;
	const hasEndpointPrompt = typeof endpointPrompt === "string" && endpointPrompt.trim().length > 0;
	const headerCopy = hasEndpointPrompt ? t.endpoint : t[variant] || t.api;
	const displayTitle = title || headerCopy.title;
	const displayBadge = badge || headerCopy.badge;
	const promptText = hasEndpointPrompt
		? endpointPrompt.trim()
		: variant === "mcp"
			? VERIFIK_MCP_PROMPT
			: VERIFIK_API_PROMPT;

	const [copied, setCopied] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const [status, setStatus] = useState("");
	const timerRef = useRef(null);

	useEffect(() => {
		return () => {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
				timerRef.current = null;
			}
		};
	}, []);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(promptText);
			setCopied(true);
			setStatus(t.copiedMsg);
			if (timerRef.current) clearTimeout(timerRef.current);
			timerRef.current = setTimeout(() => {
				setCopied(false);
				timerRef.current = null;
			}, 2200);
		} catch {
			setStatus(t.copyFallback);
		}
	};

	return (
		<div className={styles.wrapper}>
			<div className={styles.header}>
				<div className={styles.titleGroup}>
					<Terminal size={16} aria-hidden="true" />
					<span>{displayTitle}</span>
					<span className={styles.badge}>{displayBadge}</span>
				</div>
				<div className={styles.actions}>
					<button
						type="button"
						className={styles.actionBtn}
						onClick={() => setExpanded((prev) => !prev)}
						aria-expanded={expanded}
					>
						{expanded ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
						<span>{expanded ? t.collapse : t.expand}</span>
					</button>
					<button
						type="button"
						className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
						onClick={handleCopy}
					>
						{copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
						<span>{copied ? t.copied : t.copy}</span>
					</button>
				</div>
			</div>
			<pre className={`${styles.pre} ${expanded ? "" : styles.preCollapsed}`}>
				<code className={styles.code}>{promptText}</code>
			</pre>
			<div className={styles.footer}>
				<div className={styles.clients}>
					{t.pasteInto}
					<span>Cursor</span>
					<span>Claude Code</span>
					<span>VS Code Copilot</span>
					<span>Codex</span>
				</div>
				{status && (
					<span className={styles.status} role="status" aria-live="polite">
						{status}
					</span>
				)}
			</div>
		</div>
	);
}
