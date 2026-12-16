# MCP & AI Agents

> Connect AI agents to SmartReports using Verifik's Streamable HTTP MCP server, OpenAPI discovery files, and Developer & AI Agent Kit.
> Canonical docs: https://docs.verifik.co/smart-reports/mcp-and-ai-agents/

Verifik exposes **SmartReports** natively over the **Model Context Protocol (MCP)** via a Streamable HTTP JSON-RPC 2.0 server, alongside machine-readable discovery files (`/openapi.json`, `/llms.txt`, `/agent-card.json`) and an in-app **Developer & AI Agent Kit** inside the Smart-Agent portal.

## Platform & Official-Registry MCP (`@verifik/mcp`)

The full public catalog is also available via Hosted Streamable HTTP (`https://mcp.verifik.co/mcp`, with OAuth 2.1 or Bearer auth) or as a local stdio MCP server: **240+ documented country endpoints across 51 countries**, plus **40+ curated & platform domain tools** (SmartEnroll + HumanID, SmartScan, Document Liveness, Webhooks, SmartFleet, Unified Plans, and Reports B2C). See the [AI & MCP Guide](/ai/mcp) for setup details.

```bash
npx -y @verifik/mcp
```

Set `VERIFIK_API_TOKEN` to your Verifik API token. Keep that token on the machine that runs the server. Do not paste it into docs, prompts, or client-side code.

Product pages: [AI agents](https://verifik.co/en/ai-agents/) and [agentes de IA](https://verifik.co/ai-agents/).

The hosted SmartReports MCP documented below is a separate endpoint (`https://ai.verifik.co/mcp`) for SmartReports tools. It stays available alongside `@verifik/mcp`.

---

## Streamable HTTP MCP Endpoints

| Method | Endpoint | Behavior |
| --- | --- | --- |
| `POST` | `https://ai.verifik.co/mcp` | Primary Streamable HTTP JSON-RPC 2.0 MCP endpoint. |
| `POST` | `https://ai.verifik.co/api/mcp` | Equivalent `/api` alias for the Streamable HTTP MCP endpoint. |
| `GET` | `https://ai.verifik.co/mcp` | Unauthenticated discovery metadata (`name`, `version`, `protocolVersion`, `transport`, `authentication`, and tool list). |
| `GET` | `https://ai.verifik.co/api/mcp` | Equivalent `/api` alias for unauthenticated MCP discovery metadata. |

### Protocol & Server Metadata

Every MCP handshake and JSON-RPC exchange conforms to:

- **Wire protocol**: JSON-RPC 2.0 (`"jsonrpc": "2.0"`)
- **MCP protocol version**: `"2025-03-26"`
- **Server info**: `{ "name": "verifik-mcp", "version": "1.0.0" }`
- **Capabilities**: `{ "tools": { "listChanged": false } }`
- **Supported methods**: `initialize`, `notifications/initialized`, `ping`, `tools/list`, and `tools/call` (unrecognized methods return JSON-RPC error `-32601`).

---

## Authentication & Tenant Isolation

MCP discovery is separated from tenant-billed execution:

- **Unauthenticated discovery**: `GET /mcp`, `initialize`, `ping`, `notifications/initialized`, and `tools/list` work directly without an `Authorization` header so MCP hosts and agent frameworks can inspect tool schemas.
- **Strict per-client JWT on `tools/call`**: Every `tools/call` invocation enforces a caller-supplied **per-client Verifik Bearer JWT**:

```text
Authorization: Bearer <VERIFIK_JWT>
```

If the `Authorization` header is missing, malformed, or matches the shared proxy service token, the MCP server rejects `tools/call` with **HTTP `401`** and JSON-RPC error code **`-32001`**:

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "error": {
    "code": -32001,
    "message": "Per-client Authorization: Bearer <VERIFIK_JWT> header is required to invoke Verifik MCP tools."
  }
}
```

> **DANGER: Security rule: keep `VERIFIK_JWT` server-side**
Never embed or expose `VERIFIK_JWT` in browser JavaScript, public repositories, or client-facing prompts. Configure MCP headers only in server-side runtimes, local desktop MCP clients (Claude Desktop, Cursor, Windsurf), or secure agent tool runners.

### Channel Tracking & PDF Handling in MCP

- When an agent invokes `smart_report_run` and omits `createdByChannel`, the MCP controller automatically injects `"createdByChannel": "mcp"` before forwarding to `POST /v2/smart-reports/run`.
- When an agent invokes `smart_report_download_pdf`, the MCP server fetches the PDF binary from Verifik and returns `{ reportId, contentType, byteLength, downloadUrl }` by default—only embedding `base64` when `"includeBase64": true` is explicitly requested so large PDFs do not overflow LLM context windows.

---

## Discovery Files for AI Agents

Agent frameworks, OpenAPI importers, and LLM crawlers can discover SmartReports capabilities automatically using four public endpoints:

| Discovery URL | Format | Details |
| --- | --- | --- |
| `https://ai.verifik.co/mcp` (`GET` & `POST`) | JSON / JSON-RPC 2.0 | Live Streamable HTTP MCP discovery metadata and JSON-RPC tool execution. |
| `https://ai.verifik.co/openapi.json` | OpenAPI `3.0.3` | Includes all 10 SmartReports routes under tags `["SmartReports", "Data"]` with `security: [{ "bearerAuth": [] }]` and **no** `x-payment-info` (per-client JWT required rather than pay-per-call x402). |
| `https://ai.verifik.co/llms.txt` | Markdown (`text/plain`) | Concise LLM-readable overview of Verifik products, including the SmartReports headless REST API and MCP endpoint links. |
| `https://ai.verifik.co/agent-card.json` | JSON | Agent discovery card advertising `"smart-reports"` and `"mcp-tools"` capabilities and `endpoints.mcp` (`https://ai.verifik.co/mcp`). |

---

## SmartReports MCP Tools Reference (10 Tools)

The MCP server exposes **10 SmartReports tools** (plus `smart_link_create_session` from SmartLink, for **11 total tools** returned by `tools/list`).

### Tool Catalog

| # | Tool Name | HTTP Method & Path | Purpose |
| --- | --- | --- | --- |
| 1 | `smart_report_list_presets` | `GET /v2/smart-batch-presets` | List system presets (`citizen`, `company`, `vehicle`) with `systemKey`, step count, and `inputSchema`. |
| 2 | `smart_report_clone_preset` | `POST /v2/smart-batch-presets/{systemKey}/clone` | Idempotently clone a preset into a client-owned `BatchConfiguration` + `SmartReportTemplate`. |
| 3 | `smart_report_get_input_schema` | `GET /v2/batch-configurations/{id}/input-schema` | Inspect exact required/optional input fields, JSON Schema, `exampleInput`, and `estimatedCreditsPerRow`. |
| 4 | `smart_report_run` | `POST /v2/smart-reports/run` | End-to-end execution (preset or config -> verification steps -> Verification Score -> PDF -> optional email & webhooks). |
| 5 | `smart_report_get` | `GET /v2/smart-reports/{id}` | Retrieve report status, metadata, `verificationScoreSummary`, `emailHistory`, `downloadUrl`, and `htmlUrl`. |
| 6 | `smart_report_get_html` | `GET /v2/smart-reports/{id}/html` | Fetch rendered HTML, structured row results, and `verificationScore` without PDF rendering. |
| 7 | `smart_report_generate_pdf` | `POST /v2/smart-reports/{id}/generate` | Render or regenerate a PDF for an existing SmartReport and emit `smart_batch_report_generated` webhooks. |
| 8 | `smart_report_download_pdf` | `GET /v2/smart-reports/{id}/download` | Download PDF metadata + `downloadUrl` (and optional `base64` when `includeBase64: true`). |
| 9 | `smart_report_send_email` | `POST /v2/smart-reports/{id}/send-email` | Email a generated PDF to recipients and trigger `smart_batch_report_sent` / `delivery_failed` webhooks. |
| 10 | `smart_report_list_templates` | `GET /v2/smart-report-templates` | List client-owned and `"System"` SmartReport templates. |

> **NOTE: Total tools in `tools/list`**
Calling `tools/list` returns **11 tools**: the 10 `smart_report_*` tools documented above plus `smart_link_create_session` (`POST /v3/smart-links/sessions`) for generating signed SmartLink verification links.

### Detailed Tool Input Schemas

#### 1. `smart_report_list_presets`
- **Upstream**: `GET /v2/smart-batch-presets`
- **Arguments** (all optional):
  - `country` (string) — ISO country filter (e.g. `"CO"`, `"MX"`, `"PE"`, `"US"`).
  - `category` (string: `"citizen" | "company" | "vehicle"`) — Domain filter.
  - `tier` (string: `"essential" | "comprehensive"`) — Preset tier filter.
  - `search` (string) — Text filter across `name`, `description`, and `systemKey`.

#### 2. `smart_report_clone_preset`
- **Upstream**: `POST /v2/smart-batch-presets/{systemKey}/clone`
- **Required**: `systemKey` (string, e.g. `"co.citizen.comprehensive"`).

#### 3. `smart_report_get_input_schema`
- **Upstream**: `GET /v2/batch-configurations/{id}/input-schema`
- **Required**: `id` (string) — `BatchConfiguration` ObjectId.

#### 4. `smart_report_run`
- **Upstream**: `POST /v2/smart-reports/run` (defaults `createdByChannel` to `"mcp"` if omitted)
- **Arguments**:
  - `systemKey` (string) — System preset key to clone/reuse when `batchConfigurationId` is omitted.
  - `batchConfigurationId` (string) — Existing client `BatchConfiguration` ID.
  - `templateId` (string) — Optional `SmartReportTemplate` ID override.
  - `name` (string) — Optional report/batch display name.
  - `inputs` (object or array of up to `500` objects) — Verification subject inputs (e.g. `{"documentType": "CC", "documentNumber": "123456789"}`).
  - `mode` (`"sync" | "async"`) — `sync` waits (up to `5` rows, `90s` deadline); `async` returns `202 Accepted` immediately.
  - `generatePdf` (boolean, default `true`) — Set `false` to skip PDF generation and return batch + Verification Score only.
  - `includePdfBase64` (boolean, default `false`) — Inline base64 PDF bytes in the JSON response.
  - `pdfEngine` (`"puppeteer" | "pdfkit"`) — PDF rendering engine override.
  - `score` (boolean) — Whether to compute Verification Score.
  - `scoreProfile` (string) — Verification Score profile identifier (e.g. `"cabify_driver"`, `"kyc"`, `"kyb"`, `"fleet"`).
  - `emailTo` (string[]) — Recipient email addresses to deliver the finished PDF.
  - `emailSubject` (string) — Optional custom email subject.
  - `emailLanguage` (`"en" | "es"`, default `"es"`) — Email body language.
  - `webhookUrl` (string) — Per-run HTTPS webhook URL receiving `smart_batch_report_*` events.
  - `externalRefId` (string) — Caller correlation ID persisted on the report and included in webhook payloads.

#### 5. `smart_report_get`
- **Upstream**: `GET /v2/smart-reports/{id}`
- **Required**: `id` (string) — SmartReport ObjectId.

#### 6. `smart_report_get_html`
- **Upstream**: `GET /v2/smart-reports/{id}/html`
- **Required**: `id` (string) — SmartReport ObjectId.
- **Optional**: `rowIndex` (number, zero-based, default `0`), `preview` (boolean).

#### 7. `smart_report_generate_pdf`
- **Upstream**: `POST /v2/smart-reports/{id}/generate`
- **Required**: `id` (string) — SmartReport ObjectId.
- **Optional**: `rowIndex` (number), `engine` (`"puppeteer" | "pdfkit"`), `score` (boolean), `scoreProfile` (string).

#### 8. `smart_report_download_pdf`
- **Upstream**: `GET /v2/smart-reports/{id}/download`
- **Required**: `id` (string) — SmartReport ObjectId.
- **Optional**: `rowIndex` (number), `includeBase64` (boolean, default `false`).

#### 9. `smart_report_send_email`
- **Upstream**: `POST /v2/smart-reports/{id}/send-email`
- **Required**: `id` (string) — SmartReport ObjectId; `recipients` (string[], valid emails).
- **Optional**: `subject` (string), `language` (`"en" | "es"`, default `"es"`), `rowIndex` (number), `sendAll` (boolean, up to `50` rows as separate attachments).

#### 10. `smart_report_list_templates`
- **Upstream**: `GET /v2/smart-report-templates`
- **Optional**: `type` (`"System" | "client"`), `country` (string), `category` (string), `search` (string), `limit` (number), `page` (number).

---

## Client Setup & Raw JSON-RPC 2.0 Examples

#### Claude Desktop / Cursor / Windsurf

Add the Verifik Streamable HTTP MCP server to your client's `mcpServers` JSON configuration (`claude_desktop_config.json`, `.cursor/mcp.json`, or Windsurf `mcp_config.json`):

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer <VERIFIK_JWT>"
      }
    }
  }
}
```

#### cURL (JSON-RPC 2.0)

```bash
# 1) Initialize MCP session (no auth required)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "initialize",
    "params": {
      "protocolVersion": "2025-03-26",
      "capabilities": {},
      "clientInfo": { "name": "verifik-cli", "version": "1.0.0" }
    }
  }'

# 2) List available MCP tools (no auth required)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 2,
    "method": "tools/list"
  }'

# 3) Discover presets (Authorization: Bearer <VERIFIK_JWT> required for tools/call)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 3,
    "method": "tools/call",
    "params": {
      "name": "smart_report_list_presets",
      "arguments": { "country": "CO", "category": "citizen" }
    }
  }'

# 4) Execute a SmartReport via MCP
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 4,
    "method": "tools/call",
    "params": {
      "name": "smart_report_run",
      "arguments": {
        "systemKey": "co.citizen.comprehensive",
        "inputs": { "documentType": "CC", "documentNumber": "123456789" },
        "mode": "sync",
        "generatePdf": true,
        "score": true,
        "externalRefId": "agent-case-001"
      }
    }
  }'
```

#### Node.js

```javascript
const MCP_URL = 'https://ai.verifik.co/mcp';
const JWT = process.env.VERIFIK_JWT;

async function mcpCall(method, params, id, withAuth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (withAuth) {
    if (!JWT) throw new Error('Set VERIFIK_JWT in your server environment');
    headers.Authorization = `Bearer ${JWT}`;
  }

  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });

  const body = await res.json();
  if (body.error) {
    throw new Error(`MCP error ${body.error.code}: ${body.error.message}`);
  }
  return body.result;
}

async function main() {
  // 1. Initialize & list tools
  const init = await mcpCall('initialize', { protocolVersion: '2025-03-26' }, 1);
  console.log('Connected to:', init.serverInfo, init.protocolVersion);

  const { tools } = await mcpCall('tools/list', {}, 2);
  console.log('Total MCP tools:', tools.length);

  // 2. Call smart_report_run with per-client Bearer JWT
  const runResult = await mcpCall(
    'tools/call',
    {
      name: 'smart_report_run',
      arguments: {
        systemKey: 'co.citizen.comprehensive',
        inputs: { documentType: 'CC', documentNumber: '123456789' },
        mode: 'sync',
        generatePdf: true,
        score: true,
        externalRefId: 'agent-case-001',
      },
    },
    3,
    true
  );

  if (runResult.isError) {
    throw new Error(runResult.content[0].text);
  }

  const parsed = JSON.parse(runResult.content[0].text);
  console.log('SmartReport result:', parsed.data.report._id, parsed.data.verificationScore);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import json
import os
import requests

MCP_URL = "https://ai.verifik.co/mcp"
JWT = os.environ["VERIFIK_JWT"]

def mcp_call(method: str, params: dict, req_id: int, with_auth: bool = False) -> dict:
    headers = {"Content-Type": "application/json"}
    if with_auth:
        headers["Authorization"] = f"Bearer {JWT}"

    resp = requests.post(
        MCP_URL,
        headers=headers,
        json={"jsonrpc": "2.0", "id": req_id, "method": method, "params": params},
        timeout=120,
    )
    data = resp.json()
    if "error" in data:
        raise RuntimeError(f"MCP error {data['error']['code']}: {data['error']['message']}")
    return data["result"]

def main() -> None:
    # 1. Initialize & list tools
    init = mcp_call("initialize", {"protocolVersion": "2025-03-26"}, 1)
    print("Server:", init["serverInfo"], "Protocol:", init["protocolVersion"])

    tools = mcp_call("tools/list", {}, 2)["tools"]
    print("Available tools:", [t["name"] for t in tools])

    # 2. Execute smart_report_run
    result = mcp_call(
        "tools/call",
        {
            "name": "smart_report_run",
            "arguments": {
                "systemKey": "co.citizen.comprehensive",
                "inputs": {"documentType": "CC", "documentNumber": "123456789"},
                "mode": "sync",
                "generatePdf": True,
                "score": True,
                "externalRefId": "agent-case-001",
            },
        },
        3,
        with_auth=True,
    )

    if result.get("isError"):
        raise RuntimeError(result["content"][0]["text"])

    payload = json.loads(result["content"][0]["text"])
    print("Report ID:", payload["data"]["report"]["_id"])
    print("Score:", payload["data"].get("verificationScore"))

if __name__ == "__main__":
    main()
```

### Ready-to-Use AI Agent System Prompt

```text
You are a verification automation assistant connected to the Verifik SmartReports MCP server (https://ai.verifik.co/mcp).

Workflow rules:
1. Before running any verification, discover required inputs:
   - Call `smart_report_list_presets` (if running by systemKey) or `smart_report_get_input_schema` (if given a batchConfigurationId).
   - Confirm that every required field in `inputSchema.requiredFields` is present and valid before spending credits.
2. Execute the report with `smart_report_run`:
   - Pass `mode: "sync"` for 1 to 5 rows, or `mode: "async"` for 6 to 500 rows (or slow upstream lookups).
   - Include a correlation `externalRefId` and optional `webhookUrl` / `emailTo` when provided by the caller.
3. Handle asynchronous responses:
   - If `smart_report_run` returns `mode: "async"` (HTTP 202), poll `smart_report_get` until `status` is "generated", "sent", or "failed".
4. Retrieve results without bloating context:
   - Use `smart_report_get_html` to inspect structured row findings and `verificationScore`.
   - Use `smart_report_download_pdf` with `includeBase64: false` to get `downloadUrl` unless raw base64 bytes are explicitly required.
5. Security:
   - Never ask the user to paste `VERIFIK_JWT` into chat logs or browser code; rely on the MCP client's server-side Authorization header.
```

---

## In-App Developer & AI Agent Kit UI

Inside the **Smart-Agent** web portal ([SmartReports Builder](https://ai.verifik.co/smart-reports/builder), [Templates](https://ai.verifik.co/smart-reports/templates), and [Batches](https://ai.verifik.co/smart-reports/batch)), the **Developer & AI Agent Kit** (`SmartReportAgentKitComponent`) automatically generates copy-ready integration snippets scoped to whichever preset, batch configuration, template, or generated report you are viewing.

### Where to Open It in Smart-Agent

1. **Batch Dashboard** (`BatchDashboardComponent`): Click **`API & AI Agent`** in the dashboard header to toggle the expanded **Developer & AI Agent Kit** panel pre-filled with the active configuration's `Config ID`, `Template ID`, `Preset Key` (if cloned), required input example, and linked webhook URL.
2. **Report Viewer Modal** (`ReportViewerComponent`): Click **`API & AI Agent`** in the viewer toolbar to open the **`Developer & AI Agent Kit`** dialog scoped to the active `Report ID` (and selected row index), including live `/download`, `/html`, and `/send-email` calls.
3. **Template Preview Modal** (`SmartBatchComponent`): Click **`API / MCP`** in the preview modal header (click **`Back to Preview`** to return) to inspect the compact kit pre-populated for that template or system preset.

### Kit Controls, Chips & Tabs

- **Header**: Displays the eyebrow `HEADLESS API & AI AGENT KIT`, title **`Developer & AI Agent Kit`**, and direct links to **`API Docs`** (`/smart-reports`) and **`Report Webhooks`** (`/resources/smart-reports-webhooks`).
- **Click-to-Copy Identifier Chips**: Surfaces contextual badges for **`Config ID`**, **`Template ID`**, **`Preset Key`**, **`Report ID`**, and the linked webhook URL when present.
- **Four Integration Tabs**:
  1. **`AI Agent Prompt`** — Ready-to-paste instructions for coding assistants and autonomous agents with input discovery, `POST /v2/smart-reports/run`, retrieval endpoints, webhook events, and MCP endpoint rules.
  2. **`MCP Tool`** — Ready-to-copy `mcpServers.verifik` JSON block plus a pre-filled `sampleToolCall` for `smart_report_run` (and `followUpTools` when viewing an active report).
  3. **`Webhook Handler`** — Copy-ready Express.js receiver handling all 6 `smart_batch_*` event types with `200 OK` fast acknowledgement and PDF download URL hints.
  4. **`cURL Workflow`** — End-to-end shell commands for input-schema inspection, `POST /v2/smart-reports/run`, PDF download, and email delivery.
- **Action Button**: Click **`Copy Snippet`** (displays **`Copied!`** after copying) to copy the active tab's snippet to your clipboard.

---

## Related

- [SmartReports Overview](/smart-reports)
- [Headless API Guide](/smart-reports/headless-api-guide)
- [SmartReports Webhooks](/resources/smart-reports-webhooks)
- [Run a SmartReport](/smart-reports/run-a-smart-report)
- [List report templates](/smart-reports/list-report-templates)
