# Headless API Guide

> Run SmartReports 100% without the UI using one-shot preset execution, async webhooks and polling, custom recipes, and full error handling.
> Canonical docs: https://docs.verifik.co/smart-reports/headless-api-guide/

You can automate **SmartReports** 100% from your backend, worker queue, or CI pipeline without ever opening the Smart-Agent web UI. Every operation is exposed over HTTPS on both `https://api.verifik.co` and `https://ai.verifik.co` using identical `/v2/...` paths.

> **WARNING: Per-client Bearer JWT required**
Every request in this guide requires your own Verifik account token:

```text
Authorization: Bearer <VERIFIK_JWT>
```

Never expose `VERIFIK_JWT` in browser or client-side code. Requests sent without a per-client Bearer JWT through `https://ai.verifik.co` are rejected by `smartReportAuthGuard` with `403 Forbidden`.

---

## Choosing a Workflow

| Workflow | Entry Endpoint | Row Limit | Best For |
| --- | --- | --- | --- |
| **1. One-Shot Preset Run (Sync)** | `POST /v2/smart-reports/run` (`mode: "sync"`) | `1–5` rows | Immediate verification + PDF + Verification Score in a single HTTP request (`90s` deadline with automatic async fallback). |
| **2. Asynchronous Run + Webhooks / Polling** | `POST /v2/smart-reports/run` (`mode: "async"`) | `1–500` rows | Multi-subject batches (`> 5` rows) or slow government sources driven by `smart_batch_*` webhooks or polling. |
| **3. Custom Reusable Recipe** | `POST /v2/smart-batch-presets/{systemKey}/clone` or `POST /v2/batch-configurations` + `/v2/smart-batches` | Up to `20,000` rows (`SMART_BATCH_MAX_ROWS`) | Custom branding/layouts, AI-generated sections, CSV/XLSX/JSONL file uploads, and per-row report generation. |

---

## Workflow 1: One-Shot Preset Run (Fastest Path)

The fastest way to integrate SmartReports is to run a built-in Verifik preset by its `systemKey`. `POST /v2/smart-reports/run` automatically clones or reuses your client preset configuration, validates required inputs, executes the chained verification steps server-side, computes the `verificationScore`, renders the PDF, optionally emails recipients, and fires webhooks.

### Step 1: Discover Presets and Required Inputs

Query `GET /v2/smart-batch-presets` (zero credit cost) to inspect available presets, step counts, availability, and derived `inputSchema`:

```http
GET https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen
Authorization: Bearer <VERIFIK_JWT>
```

Key fields returned per preset:

- `systemKey`: Stable identifier to pass to `POST /v2/smart-reports/run` (for example `"co.citizen.comprehensive"`).
- `available` and `unavailableFeatureCodes`: Confirms all preset endpoints are available in the environment.
- `inputSchema`:
  - `stepCount` & `estimatedCreditsPerRow`: Total verification steps and estimated credit spend per input row.
  - `requiredFields` & `optionalFields`: Exact field names, types, enums, defaults, and `requiredWhen` conditions.
  - `jsonSchema` & `exampleInput`: Ready-to-use JSON Schema and sample input object.

### Step 2: Run Synchronously (`mode: "sync"`)

Send `POST /v2/smart-reports/run` with `systemKey`, `inputs`, and `mode: "sync"` (default when sending `1–5` rows):

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": {
    "documentType": "CC",
    "documentNumber": "123456789"
  },
  "mode": "sync",
  "generatePdf": true,
  "includePdfBase64": false,
  "score": true,
  "emailTo": ["compliance@yourcompany.com"],
  "emailLanguage": "en",
  "externalRefId": "applicant-9841"
}
```

#### Sync Execution & Automatic `202` Fallback

- **Row cap**: Sync execution accepts at most **`5` rows** (`MAX_SYNC_ROWS = 5`). Sending more than `5` rows with `mode: "sync"` returns `409 Conflict` (`sync_row_limit_exceeded`).
- **`90s` execution deadline**: Sync execution waits up to **`90` seconds** (`SYNC_DEADLINE_MS = 90000`) for upstream registries to settle. If any upstream source is still running when `90s` elapses, Verifik marks the report for background finalization (`asyncFinalize: true`) and seamlessly returns **HTTP `202 Accepted`** (`mode: "async"`) with `pollUrl`, `downloadUrl`, and `htmlUrl`—your run and spent progress are never lost.
- **Inlining PDF bytes**: Set `"includePdfBase64": true` to include `data.pdf.buffer` (base64 PDF bytes) directly in the `200 OK` JSON response. Leave it `false` (default) to keep payloads lightweight and fetch the binary PDF from `downloadUrl`.

### Step 3: Inspect the `200 OK` Response

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6740a1b2c3d4e5f678901234",
      "name": "Colombia Citizen Comprehensive — 2026-11-24",
      "status": "sent",
      "smartBatch": "6740a1b2c3d4e5f678901111",
      "template": "6740a1b2c3d4e5f678902222",
      "pdfSize": 184320,
      "pdfEngine": "puppeteer",
      "externalRefId": "applicant-9841",
      "createdByChannel": "api",
      "verificationScoreSummary": {
        "score": 0.9625,
        "verdict": "approve",
        "coverage": 1,
        "profile": "cabify_driver"
      }
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678901111",
      "status": "completed",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 6,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "123456789"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {
      "version": "1.1.0",
      "profile": "cabify_driver",
      "score": 0.9625,
      "score100": 96,
      "decision": "approve",
      "coverage": 1
    },
    "pdf": {
      "size": 184320,
      "engine": "puppeteer",
      "generationDurationMs": 1420,
      "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
      "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@yourcompany.com"],
      "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
      "messageId": "<msg-123@verifik.co>"
    }
  }
}
```

---

## Workflow 2: Asynchronous Headless Run + Webhooks + Polling

Use `mode: "async"` whenever you submit **more than `5` rows** (up to **`500` rows** per `POST /v2/smart-reports/run` call), or whenever you prefer immediate `202 Accepted` queuing even for `1–5` rows.

### Step 1: Enqueue with `mode: "async"`

Pass `mode: "async"`, an optional per-run `webhookUrl` override, `externalRefId` for correlation, and optional `emailTo`:

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": [
    { "documentType": "CC", "documentNumber": "123456789" },
    { "documentType": "CC", "documentNumber": "987654321" }
  ],
  "mode": "async",
  "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports",
  "externalRefId": "onboarding-batch-42",
  "emailTo": ["ops@yourcompany.com"],
  "emailLanguage": "en"
}
```

Verifik immediately returns **HTTP `202 Accepted`**:

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6740a1b2c3d4e5f678909999",
      "status": "generating",
      "smartBatch": "6740a1b2c3d4e5f678908888",
      "externalRefId": "onboarding-batch-42",
      "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports"
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678908888",
      "status": "processing",
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0
    },
    "pollUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/html"
  }
}
```

### Step 2: Receive Webhooks or Poll Status

Once `FeatureRunner` completes the batch in the background, Verifik automatically renders the PDF, computes `verificationScore`, sends `emailTo` (if provided), and delivers typed webhook events:

- **Webhook-driven (recommended)**: Listen for `smart_batch_report_generated` (PDF ready), `smart_batch_report_generation_failed`, `smart_batch_report_sent`, and `smart_batch_report_delivery_failed` on your `webhookUrl` (or `batchConfiguration.notification.webhookUrl`). See [SmartReports Webhooks](/resources/smart-reports-webhooks) for exact payloads and retry rules.
- **Polling fallback**: Poll `GET /v2/smart-reports/{id}` (the `pollUrl` returned in `202`) until `data.status` transitions out of `"generating"` (`"generated"`, `"sent"`, or `"failed"`).

### Step 3: Download PDF or Retrieve HTML + Score

- **Binary PDF download**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/download
Authorization: Bearer <VERIFIK_JWT>
```

Returns `application/pdf` with `Content-Disposition: attachment; filename="Consulta_1.pdf"`. Pass `?rowIndex=1` to render and download a single row from a multi-row batch.

- **Structured HTML + Verification Score JSON (no Chromium PDF launch)**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/html?rowIndex=0&preview=false&score=true
Authorization: Bearer <VERIFIK_JWT>
```

Returns `{ data: { reportId, batchId, templateId, rowIndex, html, verificationScore, row } }`.

---

## Workflow 3: Custom Reusable Recipe

When you want custom branding, custom section layouts, edited step chains, or spreadsheet ingestion above `500` rows, manage the configuration, template, and batch resources explicitly.

### Step 1: Clone a Preset or Create a Configuration

- **Clone a preset (idempotent)**:

```http
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
Authorization: Bearer <VERIFIK_JWT>
```

Returns `{ data: { batchConfiguration, template, reused } }`. If your client already has an active clone for that `systemKey` (without extra client-added steps beyond the preset), Verifik reuses and aligns it (`reused: true`) instead of duplicating configurations.

- **Or create a custom configuration**:

```http
POST https://api.verifik.co/v2/batch-configurations
Authorization: Bearer <VERIFIK_JWT>
Content-Type: application/json
```

Specify `name`, `country`, `steps[]` (ordered `sequence`, `appFeature`, optional `parameterDefaults`, `queryMode`, `inputFieldMapping`), `mergeStrategy`, `preferredReportTemplate`, and `notification` (`webhookUrl`, `emailOnCompletion`).

### Step 2: Inspect the Exact Input Schema

Before building CSV headers or submitting rows, query:

```http
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
Authorization: Bearer <VERIFIK_JWT>
```

This returns the exact `requiredFields`, `optionalFields`, `estimatedCreditsPerRow`, `jsonSchema`, and `exampleInput` resolved across all enabled steps (excluding fields already supplied via `parameterDefaults` or `{{results.N.*}}` step chains).

### Step 3: Preview and Customize the Report Template

Client-owned templates (`type: "client"`) can be inspected, generated, previewed at zero credit cost, and updated via API:

1. **Discover available data paths**: `POST /v2/smart-report-templates/introspect` with `{ "sampleData": { ... } }` returns the flat/nested field palette (`dot paths`) for template binding.
2. **AI-generate or edit layout sections**: `POST /v2/smart-report-templates/generate-layout` with `{ "prompt": "...", "previewData": { ... }, "mode": "create" | "edit" | "append" }` generates `sections[]` (or modifies a single `selectedSection`).
3. **Render fast live HTML preview**: `POST /v2/smart-report-templates/preview-html` renders an unsaved template + `sampleData` in memory without opening Chromium or persisting to MongoDB, returning `{ data: { html, verificationScore } }`.
4. **Persist updates**: `PUT /v2/smart-report-templates/{id}` saves `sections`, `reportTheme`, `logo`, `watermark`, `signature`, `security` (PDF password), or `pdfEngine` on your client template.

> **NOTE: Built-in System templates are read-only**
Attempting to `PUT` or `DELETE` a built-in `"System"` template fails with `403 Forbidden` (`system_template_readonly`). Clone a preset first (`POST /v2/smart-batch-presets/{systemKey}/clone`) or create a new template (`POST /v2/smart-report-templates`).

### Step 4: Create & Run Large Batches (Up to `20,000` Rows)

For large batches beyond the `500`-row limit of `/v2/smart-reports/run`:

- **From JSON rows**: `POST /v2/smart-batches` with `{ "batchConfiguration": "", "name": "Monthly Onboarding", "rows": [ ... ] }`, then start execution with `POST /v2/smart-batches/{id}/start`.
- **From CSV / XLSX / JSONL files**: `POST /v2/smart-batches/from-file` parses raw text or base64 data URLs server-side and validates every row against step dependencies before spending credits (default cap `SMART_BATCH_MAX_ROWS = 20000` rows):

```json
{
  "batchConfiguration": "6740a1b2c3d4e5f678901111",
  "name": "Q4 Driver Screening",
  "format": "csv",
  "autoStart": true,
  "content": "documentType,documentNumber\nCC,123456789\nCC,987654321"
}
```

### Step 5: Generate, Email, and Download Row Reports

Once the batch completes (`GET /v2/smart-batches/{id}/progress` or `smart_batch_batch_completed` webhook):

1. Inspect a single row's composed report data model: `GET /v2/smart-batches/{id}/rows/{rowIndex}/report`.
2. Create a SmartReport record bound to your template and batch: `POST /v2/smart-reports` with `{ "template": "", "smartBatch": "", "rowIndex": 0, "externalRefId": "row-0", "webhookUrl": "https://..." }`.
3. Render the PDF and Verification Score: `POST /v2/smart-reports/{id}/generate` (supports `rowIndex`, `engine`, `score`, `scoreProfile`).
4. Email one row or up to `50` rows as separate PDF attachments: `POST /v2/smart-reports/{id}/send-email` (`{ "recipients": ["client@example.com"], "language": "en", "rowIndex": 0 }` or `"sendAll": true`).
5. Download the PDF: `GET /v2/smart-reports/{id}/download` (with optional `?rowIndex=0`).

---

## Complete End-to-End Code Examples

The examples below list presets, execute `POST /v2/smart-reports/run`, handle both `200` sync and `202` async responses (polling `GET /v2/smart-reports/{id}` until settled), inspect `verificationScore`, and download the finished PDF.

#### Node.js

```javascript
import fs from 'node:fs/promises';

const BASE_URL = 'https://api.verifik.co';
const JWT = process.env.VERIFIK_JWT;

if (!JWT) {
  throw new Error('Set VERIFIK_JWT in your server environment');
}

const headers = {
  Authorization: `Bearer ${JWT}`,
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers || {}) },
  });
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${payload.code}): ${payload.message}`);
  }
  return { status: res.status, data: payload.data };
}

async function runHeadlessReport() {
  // 1. Discover presets and required input schema
  const { data: presets } = await apiFetch('/v2/smart-batch-presets?country=CO&category=citizen');
  const preset = presets.find((p) => p.systemKey === 'co.citizen.comprehensive' && p.available);
  if (!preset) throw new Error('Preset co.citizen.comprehensive is not available');

  console.log('Estimated credits/row:', preset.inputSchema.estimatedCreditsPerRow);
  console.log('Required fields:', preset.inputSchema.requiredFields.map((f) => f.field));

  // 2. Run verification + score + PDF generation in one call
  const runRes = await apiFetch('/v2/smart-reports/run', {
    method: 'POST',
    body: JSON.stringify({
      systemKey: preset.systemKey,
      inputs: {
        documentType: 'CC',
        documentNumber: '123456789',
      },
      mode: 'sync',
      generatePdf: true,
      score: true,
      externalRefId: 'case-12345',
      // Optional per-run webhook override:
      // webhookUrl: 'https://api.yourcompany.com/webhooks/verifik-reports',
    }),
  });

  let report = runRes.data.report;
  const reportId = report._id;

  // 3. If 202 async (or >90s fallback), poll GET /v2/smart-reports/{id}
  if (runRes.status === 202 || runRes.data.mode === 'async') {
    console.log('Queued async report, polling:', runRes.data.pollUrl);
    for (let attempt = 0; attempt < 30; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      const polled = await apiFetch(`/v2/smart-reports/${reportId}`);
      report = polled.data;
      if (['generated', 'sent', 'failed'].includes(report.status)) break;
    }
    if (report.status === 'failed') {
      throw new Error(`Report failed: ${report.error?.message}`);
    }
  }

  console.log('Report ID:', reportId);
  console.log('Verification Score:', report.verificationScoreSummary);

  // 4. Download the rendered PDF binary
  const pdfRes = await fetch(`${BASE_URL}/v2/smart-reports/${reportId}/download`, {
    headers: { Authorization: `Bearer ${JWT}` },
  });
  if (!pdfRes.ok) throw new Error(`Download failed: HTTP ${pdfRes.status}`);

  const pdfBuffer = Buffer.from(await pdfRes.arrayBuffer());
  await fs.writeFile(`smart-report-${reportId}.pdf`, pdfBuffer);
  console.log(`Saved smart-report-${reportId}.pdf (${pdfBuffer.length} bytes)`);
}

runHeadlessReport().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import os
import time
import requests

BASE_URL = "https://api.verifik.co"
JWT = os.environ["VERIFIK_JWT"]

HEADERS = {
    "Authorization": f"Bearer {JWT}",
    "Content-Type": "application/json",
    "Accept": "application/json",
}

def run_headless_report() -> None:
    # 1. Discover presets and required fields
    presets_resp = requests.get(
        f"{BASE_URL}/v2/smart-batch-presets",
        params={"country": "CO", "category": "citizen"},
        headers=HEADERS,
        timeout=30,
    )
    presets_resp.raise_for_status()
    presets = presets_resp.json()["data"]
    preset = next((p for p in presets if p["systemKey"] == "co.citizen.comprehensive" and p["available"]), None)
    if not preset:
        raise RuntimeError("Preset co.citizen.comprehensive is not available")

    print("Estimated credits/row:", preset["inputSchema"]["estimatedCreditsPerRow"])

    # 2. Execute report headlessly
    run_resp = requests.post(
        f"{BASE_URL}/v2/smart-reports/run",
        headers=HEADERS,
        json={
            "systemKey": preset["systemKey"],
            "inputs": {
                "documentType": "CC",
                "documentNumber": "123456789",
            },
            "mode": "sync",
            "generatePdf": True,
            "score": True,
            "externalRefId": "case-12345",
        },
        timeout=120,
    )
    if run_resp.status_code >= 400:
        raise RuntimeError(f"Run error {run_resp.status_code}: {run_resp.text}")

    payload = run_resp.json()["data"]
    report = payload["report"]
    report_id = report["_id"]

    # 3. Poll if 202 Accepted (async mode or >90s fallback)
    if run_resp.status_code == 202 or payload.get("mode") == "async":
        print("Polling async report:", payload["pollUrl"])
        for _ in range(30):
            time.sleep(4)
            poll_resp = requests.get(f"{BASE_URL}/v2/smart-reports/{report_id}", headers=HEADERS, timeout=30)
            poll_resp.raise_for_status()
            report = poll_resp.json()["data"]
            if report["status"] in ("generated", "sent", "failed"):
                break
        if report["status"] == "failed":
            raise RuntimeError(f"Report generation failed: {report.get('error')}")

    print("Report ID:", report_id)
    print("Verification Score Summary:", report.get("verificationScoreSummary"))

    # 4. Download the PDF file
    pdf_resp = requests.get(
        f"{BASE_URL}/v2/smart-reports/{report_id}/download",
        headers={"Authorization": f"Bearer {JWT}"},
        timeout=60,
    )
    pdf_resp.raise_for_status()
    filename = f"smart-report-{report_id}.pdf"
    with open(filename, "wb") as f:
        f.write(pdf_resp.content)
    print(f"Saved {filename} ({len(pdf_resp.content)} bytes)")

if __name__ == "__main__":
    run_headless_report()
```

#### cURL

```bash
# 1) List presets and inspect required fields
curl -sS "https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Accept: application/json"

# 2) Run SmartReport headlessly (sync for 1-5 rows)
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "123456789"
    },
    "mode": "sync",
    "generatePdf": true,
    "score": true,
    "externalRefId": "case-12345"
  }'

# 3) Poll status if HTTP 202 (async) was returned
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 4) Retrieve structured HTML + Verification Score JSON
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/html" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 5) Download PDF binary
curl -sS -L "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/download" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  --output smart-report.pdf

# 6) Email the PDF to recipients
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/send-email" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{"recipients":["client@example.com"],"language":"en"}'
```

---

## Enterprise Governance: CECO Attribution, Team API Keys & Signed Links

When running SmartReports inside a multi-country or multi-business-unit organization:

- **Cost Center (CECO) Attribution**: Pass `x-cost-center: ` on `POST /v2/smart-reports/run`, `POST /v2/smart-batches`, or `POST /v2/smart-reports/:id/send-email` (or rely on a sub-team's `defaultCostCenter`). Both API lookups and metered SmartReport credits reconcile in `GET /v2/usage/cost-center-statement?period=YYYY-MM&format=xlsx`.
- **Team-Scoped API Keys**: Authenticating with a Team API Key (`POST /v2/teams/:id/api-keys`) stamps `team` ownership onto generated reports/batches, enforces that sub-team's monthly credit cap and `endpointPolicy`, and rejects unscoped keys when `requireTeamApiKeys: true`.
- **Short-Lived Signed PDF Links**: Call `POST /v2/smart-reports/:id/signed-link` (body `{ "ttlSeconds": 3600 }`, max `86400`s) to mint an HMAC-SHA256 pre-signed download URL (`/v2/smart-reports/:id/download?exp=...&sig=...`) safe for portals or email alerts. Delivery webhooks also include `signedDownloadUrl`.
- **MCP Automation**: AI assistants connected to `https://ai.verifik.co/mcp` can mint links via `smart_report_create_signed_link`, pull statements via `usage_cost_center_statement`, and audit events via `staff_audit_logs_list`.

---

## Error Handling Guide

SmartReports endpoints validate request schemas with Joi before execution and enforce tenant ownership and runtime invariants during processing. Errors follow `{ "message": "...", "code": "..." }`.

### Error Reference Table

| HTTP Status | `code` | `message` / Cause | Resolution |
| --- | --- | --- | --- |
| `401` | `Unauthorized` | Missing, expired, or invalid `Authorization: Bearer ` header. | Refresh or issue a valid per-client JWT (`POST /v2/auth/...`). |
| `403` | `Forbidden` | Returned by Smart-Agent's `smartReportAuthGuard` when a SmartReports/Batch/Template/Preset route is called without a per-client Bearer JWT (shared x402 service execution is blocked). | Pass your own client `Authorization: Bearer `. |
| `403` | `Forbidden` | `system_template_readonly` — attempted `PUT`, `DELETE`, or `type: "System"` write against a built-in System template. | Clone a preset (`POST /v2/smart-batch-presets/{systemKey}/clone`) or create a client template (`POST /v2/smart-report-templates`). |
| `404` | `NotFound` | `batch_configuration_not_found`, `preset_not_found`, `template_not_found`, `batch_not_found`, or `not_found`. | Verify the ID or `systemKey` belongs to your client account (or is an active `"System"` preset/template). |
| `409` | `MissingParameter` | Joi schema validation failed (missing `systemKey`/`batchConfigurationId`, missing `inputs`/`rows`, invalid `mode`, or `> 500` rows in `POST /v2/smart-reports/run`). | Fix request structure to match the endpoint schema. |
| `409` | `Conflict` | `client_context_required` — token lacks a tenant `clientId` context. | Authenticate with a Verifik client account JWT. |
| `409` | `Conflict` | `sync_row_limit_exceeded` — `mode: "sync"` requested with `> 5` rows. | Switch to `"mode": "async"` or use `/v2/smart-batches`. |
| `409` | `Conflict` | `missing_required_inputs (<fields>)` — one or more input rows omit required fields from `inputSchema.requiredFields`. | Inspect `GET /v2/smart-batch-presets` or `GET /v2/batch-configurations/{id}/input-schema` and supply all required fields. |
| `409` | `Conflict` | `endpoints_not_in_account <codes>` — one or more steps in the configuration/preset are not enabled for your client account. | Enable the listed feature codes on your Verifik client account or remove them from your custom configuration. |
| `409` | `Conflict` | `send_all_limit` or `no_pdf_attachments` on `POST /v2/smart-reports/{id}/send-email`. | `sendAll: true` supports at most `50` rows per email; specify `rowIndex` for larger batches. |
| `422` | `UnprocessableEntity` | Mongoose schema or uniqueness validation failed when persisting a template, configuration, batch, or report. | Check field length/enum constraints in the returned `message`. |

### Sample Error Responses

#### 403 Proxy Guard

```json
{
  "code": "Forbidden",
  "message": "SmartReports, SmartReportTemplates, BatchConfigurations, and SmartBatches require your own per-client Verifik Bearer JWT. They are not available through the shared x402 account."
}
```

#### 403 System Template

```json
{
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"value\" must contain at least one of [systemKey, batchConfigurationId]",
  "code": "MissingParameter"
}
```

#### 409 Conflict (Runtime)

```json
{
  "message": "missing_required_inputs (documentType, documentNumber)",
  "code": "Conflict"
}
```

---

## Related

- [SmartReports Overview](/smart-reports)
- [MCP & AI Agents](/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/resources/smart-reports-webhooks)
- [Run a SmartReport](/smart-reports/run-a-smart-report)
- [List report templates](/smart-reports/list-report-templates)
- [SmartBatch](/smart-batch)
