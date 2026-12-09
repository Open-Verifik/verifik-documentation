import React, { useState } from "react";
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
- Do not guess country query parameters or body fields across 240+ local government registries.
- Before calling any paid country endpoint, inspect its documentation or call MCP tools:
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
- Country & Global Lookups (240+ endpoints): GET /v2/{country}/... (e.g. GET /v2/co/cedula?documentType=CC&documentNumber=..., GET /v2/ofac, GET /v3/co/rues-complete)
- Document Liveness (anti-spoofing): POST /v2/document-liveness — JSON: { image, validateScreenReplay, validatePrintedCopy, validatePortraitSubstitution, validateDigitalManipulation, includeForensicReport }
- Biometrics & Face:
  - POST /v2/face-recognition/liveness — JSON: { os: "DESKTOP"|"IOS"|"ANDROID", image, liveness_min_score }
  - POST /v2/face-recognition/compare — JSON: { probe: [base64], gallery: [base64], search_mode: "FAST"|"ACCURATE", compare_min_score }
  - POST /v2/face-recognition/compare-with-liveness — JSON: { probe, gallery: [base64], search_mode, liveness_min_score, compare_min_score }
  - POST /v2/face-recognition/search — JSON: { images: [base64], min_score, search_mode, collection_id, max_results }
- SmartScan OCR:
  - POST /v3/ocr/scan-studio — JSON: { image, documentType }
  - POST /v2/ocr/scan-gpt — JSON: { image, backImage, documentType, template }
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

## Docs & Discovery
- API Reference Overview: https://docs.verifik.co/api-reference/overview/
- Full Endpoint Index: https://docs.verifik.co/reference/endpoint-doc-index/
- AI & MCP Setup: https://docs.verifik.co/ai/mcp/
- Documentation Index (LLMs): https://docs.verifik.co/llms.txt`;

const LABELS = {
	en: {
		title: "Verifik API & MCP Integration Prompt",
		badge: "AI-ready",
		copy: "Copy prompt",
		copied: "Copied",
		expand: "Expand",
		collapse: "Collapse",
		pasteInto: "Paste into:",
		copiedMsg: "Prompt copied to clipboard",
		copyFallback: "Select the prompt text to copy",
	},
	es: {
		title: "Prompt de integración API y MCP de Verifik",
		badge: "Listo para IA",
		copy: "Copiar prompt",
		copied: "Copiado",
		expand: "Expandir",
		collapse: "Contraer",
		pasteInto: "Pégalo en:",
		copiedMsg: "Prompt copiado al portapapeles",
		copyFallback: "Selecciona el texto del prompt para copiarlo",
	},
	fr: {
		title: "Prompt d'intégration API et MCP Verifik",
		badge: "Prêt pour l'IA",
		copy: "Copier le prompt",
		copied: "Copié",
		expand: "Déplier",
		collapse: "Réduire",
		pasteInto: "Coller dans :",
		copiedMsg: "Prompt copié",
		copyFallback: "Sélectionnez le texte du prompt pour le copier",
	},
	pt: {
		title: "Prompt de integração API e MCP da Verifik",
		badge: "Pronto para IA",
		copy: "Copiar prompt",
		copied: "Copiado",
		expand: "Expandir",
		collapse: "Recolher",
		pasteInto: "Cole em:",
		copiedMsg: "Prompt copiado",
		copyFallback: "Selecione o texto do prompt para copiar",
	},
	ko: {
		title: "Verifik API 및 MCP 통합 프롬프트",
		badge: "AI 지원",
		copy: "프롬프트 복사",
		copied: "복사됨",
		expand: "펼치기",
		collapse: "접기",
		pasteInto: "붙여넣기:",
		copiedMsg: "클립보드에 복사되었습니다",
		copyFallback: "프롬프트 텍스트를 선택하여 복사하세요",
	},
	ja: {
		title: "Verifik API・MCP 統合プロンプト",
		badge: "AI 対応",
		copy: "プロンプトをコピー",
		copied: "コピー済み",
		expand: "展開",
		collapse: "折りたたむ",
		pasteInto: "貼り付け先:",
		copiedMsg: "クリップボードにコピーしました",
		copyFallback: "テキストを選択してコピーしてください",
	},
	"zh-CN": {
		title: "Verifik API 与 MCP 集成提示词",
		badge: "AI 就绪",
		copy: "复制提示词",
		copied: "已复制",
		expand: "展开",
		collapse: "收起",
		pasteInto: "粘贴到：",
		copiedMsg: "提示词已复制到剪贴板",
		copyFallback: "请选中提示词文本进行复制",
	},
};

export function ApiIntegrationPrompt({ locale = "en" }) {
	const t = LABELS[locale] || LABELS.en;
	const [copied, setCopied] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const [status, setStatus] = useState("");

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(VERIFIK_API_PROMPT);
			setCopied(true);
			setStatus(t.copiedMsg);
			setTimeout(() => setCopied(false), 2200);
		} catch {
			setStatus(t.copyFallback);
		}
	};

	return (
		<div className={styles.wrapper}>
			<div className={styles.header}>
				<div className={styles.titleGroup}>
					<Terminal size={16} aria-hidden="true" />
					<span>{t.title}</span>
					<span className={styles.badge}>{t.badge}</span>
				</div>
				<div className={styles.actions}>
					<button
						type="button"
						className={styles.actionBtn}
						onClick={() => setExpanded((prev) => !prev)}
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
				<code>{VERIFIK_API_PROMPT}</code>
			</pre>
			<div className={styles.footer}>
				<div className={styles.clients}>
					{t.pasteInto}
					<span>Cursor</span>
					<span>Claude Code</span>
					<span>VS Code Copilot</span>
					<span>Codex</span>
				</div>
				{status && <span className={styles.status} role="status">{status}</span>}
			</div>
		</div>
	);
}
