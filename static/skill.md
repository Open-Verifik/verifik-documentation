---
name: verifik
version: "2.0.0"
description: Canonical Verifik Agent Skill for integrating identity (KYC), business (KYB), vehicle, document liveness, iBeta Level 2 biometrics, SmartAccess auth, SmartBatch, SmartReports, and Verifik MCP across 51 countries/regions (240+ documented country endpoints).
homepage: https://docs.verifik.co
docs: https://docs.verifik.co/llms.txt
---

# Verifik — Canonical Agent Skill

Verifik is a unified identity, business, vehicle, biometric, and compliance verification platform covering **240+ documented country endpoints across 51 countries/regions**.

Every successful verification response returns a signed envelope (`{ id, data, signature }`), and MCP calls return `creditsCharged` when `includeCost` is enabled. Invalid inputs are rejected before hitting paid upstream registries.

## 1. Where You Stand (Agent Decision Tree)

1. **Verifik MCP tools are available in your session** (names start with `verifik_` or a country prefix such as `colombia_`):
   - Call `verifik_list_catalog` (**free**) to inspect the account's live enabled features (filter by `country`, `baseCategory`, `code`, or `smartCheckOnly`).
   - Call `verifik_get_feature` (**free**) on each candidate feature code to inspect its exact HTTP method, JSON Schema, and credit cost.
   - Ask for explicit human confirmation (`AWAITING_HUMAN`) before executing any credit-consuming live registry lookup. Never invent a tool name or credit cost.
2. **You are writing backend application code**:
   - Store the token in server-side env `VERIFIK_TOKEN` (or `VERIFIK_API_KEY` for REST / `VERIFIK_API_TOKEN` for MCP).
   - Call `https://api.verifik.co` from the server only with `Authorization: Bearer <token>`.
   - Optionally pass `x-cost-center: <CODE_OR_ID>` to allocate spend by team or customer.
   - There is **no general public sandbox key**. Never fabricate `vk_test_` or `sk_test_` tokens. Use recorded fixtures/mocks in automated tests and require `AWAITING_HUMAN` approval before any live credit-consuming call.
3. **The user wants to connect their AI coding assistant**:
   - **Hosted MCP (recommended — Claude Code, Cursor, VS Code, Windsurf)**: Streamable HTTP at `https://mcp.verifik.co/mcp` with `Authorization: Bearer <VERIFIK_API_TOKEN>`.
   - **Local stdio MCP**: `npx -y @verifik/mcp` with `VERIFIK_API_TOKEN` and `VERIFIK_API_BASE=https://api.verifik.co`.
   - **SmartReports MCP** (SmartReports workflows only): `https://ai.verifik.co/mcp`.
   - Create tokens in Smart-Agent API Tokens: `https://ai.verifik.co/settings/api-key`
   - Test catalog checks interactively: `https://ai.verifik.co/postman` (Playground) · `https://ai.verifik.co/chat` (SmartCheck AI Chat)
   - Guide & interactive config generator: `https://docs.verifik.co/ai/mcp.md`

## 2. Base URLs & Surfaces

| Surface | URL | Purpose |
| :--- | :--- | :--- |
| Primary REST API | `https://api.verifik.co` | Hosted flows, standalone lookups, biometrics, document liveness, OCR, management |
| Async Queue Gateway | `https://async.verifik.co` | Append `?type=queue` on any catalog endpoint for HTTP `202` queued execution |
| Smart-Agent & SmartReports Proxy | `https://ai.verifik.co` | SmartReports / SmartBatch API proxy & SmartReports MCP (`/mcp`) |
| Hosted Catalog MCP | `https://mcp.verifik.co/mcp` | Account-scoped live schema discovery & verification tool execution |

## 3. Core Platform Capabilities

### Hosted Flows (SmartEnroll KYC & SmartAccess Auth)
- **Start KYC onboarding**: `POST /v2/app-registrations` with `{ project, projectFlow, email | phone + countryCode, fullName, language }` -> returns hosted `link` (120m TTL) and enrollment `token`.
- **Resume incomplete enrollment**: `POST /v2/app-registrations/{id}/resend-link` (30m continuation URL; never re-POST the same email/phone or you will get `409 Conflict`).
- **Fetch scores & results**: `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation,informationValidation`.
- **Action-bound Step-Up Auth (AAL2)**: `POST /v3/auth/step-up` -> user completes Passkey/TOTP -> verify ES256 JWKS proof via `POST /v3/auth/step-up/verify` or offline at `https://api.verifik.co/.well-known/jwks.json`.

### 3-Layer Anti-Fraud Stack (HumanID & Biometrics -> Document Liveness -> OCR / SmartScan)
Read the unified overview hub at `https://docs.verifik.co/biometrics.md`:

1. **Layer 1 — HumanID & Face Biometrics**:
   - **HumanID (ZK Face Proofs)**: `POST /v2/human-id/encrypt`, `POST /v2/human-id/encrypt-qr-code`, `POST /v2/human-id/decrypt`, `POST /v2/human-id/preview`
   - **Face Recognition (iBeta Level 2)**: `POST /v2/face-recognition/liveness`, `POST /v2/face-recognition/liveness-score`, `POST /v2/face-recognition/compare`, `POST /v2/face-recognition/compare-live`, `POST /v2/face-recognition/compare-with-liveness`, `POST /v2/face-recognition/search`, `POST /v2/face-recognition/search-live-face`, `POST /v2/face-recognition/search-active-user`, `POST /v2/face-recognition/search/crops`, `POST /v2/face-recognition/verify`, `POST /v2/face-recognition/face-validation`
   - **Persons CRUD**: `POST /v2/face-recognition/persons`, `POST /v2/face-recognition/persons/search-live-face`, `GET /v2/face-recognition/persons`, `GET /v2/face-recognition/persons/lookup`, `GET /v2/face-recognition/persons/{id}`, `PUT /v2/face-recognition/persons/{id}`, `DELETE /v2/face-recognition/persons/{id}`
   - **Collections CRUD**: `POST /v2/face-recognition/collections`, `GET /v2/face-recognition/collections`, `GET /v2/face-recognition/collections/{id}`, `PUT /v2/face-recognition/collections/{id}`, `DELETE /v2/face-recognition/collections/{id}`
   - **Biometric Validations CRUD**: `POST /v2/biometric-validations`, `GET /v2/biometric-validations`, `GET /v2/biometric-validations/{id}`, `PUT /v2/biometric-validations/{id}`, `DELETE /v2/biometric-validations/{id}`
2. **Layer 2 — Document Liveness (Anti-Spoofing)**:
   - **Create**: `POST /v2/document-liveness` — pipelines (at least one `true` required): `validateScreenReplay`, `validatePrintedCopy`, `validatePortraitSubstitution`, `validateDigitalManipulation`; calibrations `SOFT` (>=0.35) / `REGULAR` (>=0.50) / `HARD` (>=0.70); `includeForensicReport: true` has no separate charge (~1s -> ~6s); if Verifik can't query the main source (`4xx`, `503`, timeouts) the credits are returned, and once the check is requested they are charged.
   - **CRUD (immutable forensic records — no `PUT`)**: `GET /v2/document-liveness`, `GET /v2/document-liveness/{id}`, `DELETE /v2/document-liveness/{id}`.
3. **Layer 3 — Document Scanning & OCR (SmartScan)**:
   - **OCR Engines**: `POST /v3/ocr/scan-studio`, `POST /v2/ocr/scan-agent` (canonical Scan Agent; legacy `/v2/ocr/scan-gpt` alias), `POST /v2/ocr/scan-prompt`
   - **Scan Prompt Templates CRUD**: `POST /v2/ocr/scan-prompt/template`, `GET /v2/ocr/scan-prompt/templates`, `PUT /v2/ocr/scan-prompt/template/{id}`, `DELETE /v2/ocr/scan-prompt/template/{id}`
   - **Document Validations CRUD**: `POST /v2/document-validations`, `POST /v2/document-validations/app-registration`, `GET /v2/document-validations`, `GET /v2/document-validations/{id}`, `PUT /v2/document-validations/{id}`, `PUT /v2/document-validations/{id}/validate`, `DELETE /v2/document-validations/{id}`

### SmartBatch & SmartReports
- **Inspect presets (free)**: `GET /v2/smart-batch-presets` (returns schema + `estimatedCreditsPerRow`)
- **Run chained dossier**: `POST /v2/smart-reports/run` (`systemKey` or `batchConfigurationId`, `inputs`/`rows`, `mode`: `sync`|`async`, `generatePdf`)

### Common Country & Compliance Checks
Confirm exact fields and credit costs via `verifik_get_feature` or the endpoint's `.md` mirror before calling:

| Need | MCP Tool | REST Endpoint | Required Params |
| :--- | :--- | :--- | :--- |
| Colombia Cédula | `colombia_api_identity_lookup` | `GET /v2/co/cedula` | `documentType` (`CC`,`CE`,`PPT`,`NIT`,`PEP`), `documentNumber` |
| Colombia Business (RUES v3) | `colombia_rues_complete_v3` | `GET /v3/co/rues-complete` | `documentType` (`NIT`/`CC`), `documentNumber` |
| Mexico CURP | `mexico_identity_lookup` | `GET /v2/mx/curp` | `documentType` (`CURP`), `documentNumber` |
| Mexico INE | `mexico_ine_lookup` | `GET /v2/mx/ine` | `documentType` (`INE`), `documentNumber` (CIC/OCR/clave; timeout >=60s) |
| Peru DNI | `peru_identity_lookup_v3` | `GET /v3/pe/cedula` | `documentType` (`DNI`), `documentNumber` |
| Chile RUN | `chile_api_identity_lookup` | `GET /v2/cl/cedula` | `documentType` (`RUN`), `documentNumber` |
| Brazil CPF | `brazil_api_identity_lookup` | `GET /v2/br/cedula` | `documentType` (`CPF`), `documentNumber`, `dateOfBirth` (`DD/MM/YYYY`) |
| Colombia Vehicle (RUNT) | `colombia_api_vehicle` | `GET /v2/co/runt/vehiculo` | `plate` |
| Global OFAC | `world_api_ofac` | `GET /v2/ofac` | `query` (full name or entity) |

## 4. Mandatory Safety & Operational Rules

- **Never call Verifik from browser JS.** Never log, print, or commit `VERIFIK_TOKEN`, `VERIFIK_API_KEY`, or `VERIFIK_API_TOKEN`. Never log raw PII or ID images.
- **Free discovery first:** Always call `verifik_list_catalog` and `verifik_get_feature` before running a paid lookup. Read credit cost from live metadata; never guess prices.
- **Human approval:** Require explicit human confirmation (`AWAITING_HUMAN`) before executing credit-consuming production lookups or destructive operations.
- **Destructive ops:** Tools like `face_recognition_persons_delete` require `confirm: true` and explicit user intent. Respect `VERIFIK_MCP_READ_ONLY=true`.
- **Image URLs:** Must be `https://` (for Document Liveness: raw Base64, data URI, or allowlisted Verifik HTTPS URLs). Never pass `http://` or private network URLs.
- **Error handling:**
  - `401`: Missing/expired token (call `verifik_get_started` if available in MCP).
  - `402`: Insufficient credits — stop immediately.
  - `404`: Record not found in registry (not a transport error).
  - `409`: Missing parameter (`MissingParameter`), duplicate enrollment, or validation conflict — fix input.
  - `429`: Rate limit / OTP cooldown — back off and respect `Retry-After` when it is present.
  - `5xx` / `504`: Upstream registry timeout — retry with exponential backoff or enqueue via `https://async.verifik.co/...?type=queue`.

## 5. Modular Domain Skills

Load only the domain skill you need to keep context focused:

- **Verifik KYC & SmartEnroll**: `https://docs.verifik.co/skills/verifik-kyc-smartenroll.md` — Hosted and self-hosted KYC onboarding, App Registrations, resumable links, document + face verification, webhooks, and admin KYC review.
- **Verifik KYB & Business Verification**: `https://docs.verifik.co/skills/verifik-kyb-business.md` — Company registry lookups across Colombia (RUES v3, DIAN), Mexico (SAT/RFC), Brazil (CNPJ), Peru (SUNAT), Chile (SII), UK Companies House, EU VIES VAT, and GLEIF LEI.
- **Verifik Document Liveness (Anti-Spoofing)**: `https://docs.verifik.co/skills/verifik-document-liveness.md` — Real-time document presentation attack detection (Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation), calibrations, and AI forensic analysis.
- **Verifik Biometrics & Face Recognition**: `https://docs.verifik.co/skills/verifik-biometrics-liveness.md` — iBeta Level 2 passive face liveness, 1:1 compare, combined compare-with-liveness, 1:N face search, collections, persons, and ZK HumanAuthn proofs.
- **Verifik SmartAccess & Step-Up Auth**: `https://docs.verifik.co/skills/verifik-smartaccess-auth.md` — Passwordless OTP, passkeys, magic links, TOTP MFA, OIDC, JWKS, and action-bound fail-closed AAL2 Step-Up Authentication.
- **Verifik SmartReports & SmartBatch**: `https://docs.verifik.co/skills/verifik-smartreports-batch.md` — Chained multi-source verification recipes, async queue gateway (async.verifik.co), scored HTML/PDF compliance dossiers, and SmartReports MCP.
- **Verifik MCP Integration & Safety**: `https://docs.verifik.co/skills/verifik-mcp.md` — Connect Claude Code, Cursor, VS Code, Codex, Windsurf, and ChatGPT to Hosted MCP (mcp.verifik.co/mcp) or Local stdio (@verifik/mcp) with safe catalog discovery.

## 6. Machine-Readable Indexes

- Full doc map: `https://docs.verifik.co/llms.txt`
- Single-file core docs: `https://docs.verifik.co/llms-full.txt`
- Compact API endpoint cheat-sheet: `https://docs.verifik.co/llms-api.txt`
- OpenAPI 3.1.0 spec: `https://docs.verifik.co/openapi.json`
- Raw Markdown mirror for any page: append `.md` to any `docs.verifik.co` route
