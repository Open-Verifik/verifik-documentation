# Capture Guidelines, Pricing, Sandbox & Reliability

> Image input rules, capture UX best practices, advisory quality warnings, per-plan pricing, Sandbox Mode testing, 25s fail-fast guarantees, and data retention for Document Liveness.
> Canonical docs: https://docs.verifik.co/resources/document-liveness/capture-pricing-and-reliability/

Everything your engineering, product, and compliance teams need to configure Document Liveness for high pass rates, predictable billing, and resilient production behavior.

---

## 1. Image input requirements & preprocessing

| Rule | Specification | Error on Violation |
| :--- | :--- | :--- |
| **Input types** | Raw Base64 string, `data:image/...;base64,...` data URI, or allowlisted Verifik HTTPS URL (`cdn.verifik.co`, `storage.verifik.co`, Verifik DigitalOcean Spaces) | `400:invalid_image_url` (non-allowlisted / non-HTTPS URLs are rejected for SSRF protection) |
| **Supported formats** | `JPEG`, `PNG`, `WebP`, `HEIC` / `HEIF` | `400:INVALID_IMAGE_FORMAT` |
| **Maximum payload size** | **`8 MB`** raw decoded image bytes | `413:IMAGE_TOO_LARGE` |
| **Resolution handling** | Images `<= 1536 px` on the longest edge are preserved untouched so fine moiré, halftone, and splice details are not blurred; larger photos are automatically downscaled to `<= 1536 px` | Handled automatically |
| **URL download timeout** | Hard **10-second** cap covering connect, headers, and full response body (0 redirects) | `400:image_fetch_failed` |

### Capture UX best practices

High capture quality minimizes false rejects while keeping fraud catch rates high:

- **Fill 65–85% of the frame** with the document on a flat, matte, contrasting surface (avoid white paper behind a white card).
- **Keep all 4 corners inside the frame** — tightly cropped borders trigger `DOCUMENT_CROPPED` and hide edge-thickness cues needed for printed-copy detection.
- **Use even, diffuse lighting** — avoid direct camera flash over the portrait or hologram area.
- **Avoid messaging-app compression** — send original camera JPEGs directly rather than WhatsApp/Telegram recompressed copies, which blur micro-textures.
- **Never instruct users to photograph a screenshot or PDF on a monitor** — screen-replay detection is explicitly calibrated to catch that.

---

## 2. Advisory quality warnings & ignore flags

Alongside the four fraud checks, Document Liveness evaluates two capture-quality checks:

| Warning Code | Meaning | Suppress Flag |
| :--- | :--- | :--- |
| `DOCUMENT_CROPPED` | One or more corners/edges of the ID card appear cut off or tightly cropped | `ignoreDocumentCroppedValidation: true` |
| `COLORLESS_DOCUMENT` | Image appears monochrome / grayscale (common on B&W photocopies or low-saturation scans) | `ignoreColourLessValidation: true` |
| `FORENSIC_REPORT_UNAVAILABLE` | `includeForensicReport: true` was requested and the liveness decision succeeded, but the forensic report step soft-failed | N/A (informational) |

> **INFO: Warnings are advisory**
`DOCUMENT_CROPPED` and `COLORLESS_DOCUMENT` appear in `aggregateWarnings` and per-pipeline warning arrays, **and do not flip `isLive` to `false` by themselves**. Use them to trigger a gentle recapture prompt in your UI or flag edge cases for reviewers.

---

## 3. Per-document & per-plan pricing

Document Liveness has **one price per document**, which covers all four validation pipelines. Each pipeline you enable costs a quarter of that price (`chargesCount` = `1` to `4`). The price automatically adapts to your active Verifik Smart plan:

| Plan | Price / Document | 1 Pipeline | 2 Pipelines | 3 Pipelines | All 4 Pipelines |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pay-as-you-go (List)** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** *(Monthly / Yearly)* | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** *(Monthly / Yearly)* | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** *(Monthly / Yearly)* | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** *(Monthly / Yearly)* | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

### Billing rules

- **`includeForensicReport: true` has no separate charge**: you pay for the pipelines you enable.
- **Pre-flight balance check**: Before evaluation runs, the API verifies that your account credits (and Sub-Team budget cap, if applicable) cover the price of one full document, even when you enable fewer pipelines. You are only charged for the pipelines you enable. If insufficient, it rejects immediately with `409:insufficient_credits` (`$0` charged).
- **Credits returned when the check can't run**: if Verifik can't query the main source (for example a `503` or the 25s timeout), or the request is rejected before it reaches the source (`400`, `409`, `413`, `422`), the credits are returned, so the call costs `$0`. Once the check has been requested from the source, the credits are charged.
- **At least one pipeline required**: Calling the endpoint with all four `validate*` booleans set to `false` returns `409:At least one validation must be selected`.

---

## 4. Sandbox Mode (zero-cost integration testing)

When your account or token operates in **Sandbox Mode** (`sandboxMode` / `mode: "sandbox"`), `POST /v2/document-liveness` short-circuits deterministically:

- **`$0.00` credit deduction** — no balance required and no credit ledger entry created.
- **Zero database or object-storage writes** — no `DocumentLiveness` document persisted and no image uploaded.
- **Full contract fidelity** — returns realistic `200 OK` scores, calibrations, `chargesCount`, `decisionConfidence`, `rawResponse.sandbox: true`, and a complete structured `forensicAnalysis` payload when `includeForensicReport: true` is passed.
- Still validates required parameters (`image`, at least one `validate*` flag, and allowlisted URL format when an HTTP/HTTPS URL is provided) so your CI tests catch real integration bugs.

---

## 5. Latency, fail-fast bounds & retry strategy

Document Liveness enforces strict wall-clock bounds so a degraded upstream never stalls your checkout or onboarding screen:

| Metric / Bound | Value | Behavior |
| :--- | :--- | :--- |
| **Typical latency (decision only)** | `~0.5–1.5 s` | All enabled pipelines evaluated in one request |
| **Typical latency (with forensic report)** | `~5.0–6.5 s` | Decision call followed by structured forensic analysis |
| **Image URL fetch cap** | `10 s` hard abort | Covers connect, headers, and slow-drip response bodies |
| **End-to-end check deadline** | `25 s` hard ceiling | Stays well below edge proxy timeouts; fails cleanly with `503:document_liveness_unavailable` |
| **Client disconnect protection** | Immediate abort | If your client closes the HTTP connection before completion, persistence and credit deduction are skipped |

### Recommended client retry policy

- **Retry** on `503` (`document_liveness_unavailable`) with jittered exponential backoff (e.g., 1–2 retries after 1s / 3s). Because failed calls are never billed, retrying `503` is safe from double-charging.
- **Do not retry** on `400`, `401`, `403`, `409`, `413`, or `422` — fix the input, image size, token, or credit balance first.
- Set your HTTP client timeout to at least **`15 s`** for standard checks and **`30 s`** when `includeForensicReport: true`.

---

## 6. Privacy, data retention & image storage

- **`saveImage: false` (default)**: The document image is analyzed in memory only and is **never uploaded** to object storage.
- **`saveImage: true`**: The image is uploaded to private object storage **only after evaluation succeeds** (preventing orphaned PII on errors), governed by your account's [Data Retention](/smartenroll/data-retention) policy.
- **Private presigned URLs**: Stored `imageUrl` values are served as time-limited presigned URLs on `GET /v2/document-liveness` and `GET /v2/document-liveness/{id}`.
- **Right to erasure**: Calling [`DELETE /v2/document-liveness/{id}`](/resources/delete-a-document-liveness) deletes both the database record and its stored image object from storage.
- **Tenant & RBAC isolation**: Records are strictly scoped to the owning client (or active flow `appRegistration`). Staff members require the `document-liveness` / SmartEnroll / SmartCheck permission to execute checks.

---

## 7. Using Document Liveness with AI Agents (MCP)

Verifik's hosted MCP server (`https://mcp.verifik.co/mcp`, with OAuth 2.1 or Bearer auth) and local package (`npx -y @verifik/mcp`) expose curated Document Liveness tools with full schema validation and account-scoped pricing metadata:

- **`verifik_document_liveness`**: Run Document Liveness with canonical `screenReplayCalibration`, per-pipeline calibrations (`printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`), quality flags (`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`), `saveImage`, optional `includeForensicReport`, and `documentValidationId` for re-running liveness against an existing SmartScan record.
- **`verifik_list_document_liveness`**, **`verifik_get_document_liveness`**, and **`verifik_delete_document_liveness`**: List historical checks, inspect detailed scores/forensics, or permanently delete a record (`confirm: true`).
- Call `verifik_account_status` and `verifik_get_feature` (`code: "document-liveness"`) for free first to confirm your active plan's price per document and get human approval before executing live calls.

See the [AI & MCP setup guide](/ai/mcp) to connect Antigravity, Cursor, Claude Code, VS Code, or Zed.
