# AI & MCP

> Connect Antigravity, Claude Code, Cursor, VS Code Copilot, Claude Desktop, Windsurf, Codex, ChatGPT, and Zed to Verifik's verification catalog, SmartEnroll, SmartScan, Document Liveness, Webhooks, and MCP Apps via OAuth 2.1 or Bearer MCP.
> Canonical docs: https://docs.verifik.co/ai/mcp/

Verifik exposes its live verification platform (**240+ documented country endpoints across 51 countries** for identity, business, transit/vehicles, background checks, and OCR — plus **40+ curated & platform domain tools** for SmartEnroll + HumanID, Document Liveness, SmartScan, Webhooks, SmartFleet, Unified Plans, Global Adverse Media, Reports B2C, and interactive MCP Apps) over the **Model Context Protocol (MCP)**.

The MCP server discovers the exact APIs enabled on your account, supports **OAuth 2.1 browser sign-in (PKCE + Dynamic Client Registration)** as well as **Bearer API tokens**, validates tool arguments locally, and enforces confidentiality & safety guardrails automatically.

> **TIP: Want portable Agent Skills & raw Markdown docs too?**
Read the [Agent Skills Guide](/ai/skills) (`https://docs.verifik.co/skill.md`) or fetch [`/llms.txt`](https://docs.verifik.co/llms.txt), [`/llms-api.txt`](https://docs.verifik.co/llms-api.txt), and [`/openapi.json`](https://docs.verifik.co/openapi.json). Every documentation page also has a raw `.md` mirror (for example [`/ai/mcp.md`](https://docs.verifik.co/ai/mcp.md)).

## One-Click Install & Interactive Config Builder

Configure Hosted Streamable HTTP (`https://mcp.verifik.co/mcp`) with **OAuth 2.1 browser sign-in** or **Bearer token**, or Local stdio (`npx -y @verifik/mcp`). Toggle **Read-Only Mode** and narrow your tool list by country or `base_category` before copying your config or launching 1-click setup:

## Quick-Start Integration Prompt

Paste this prompt into **Antigravity**, **Cursor**, **Claude Code**, **VS Code Copilot**, or **Codex** so your agent follows Verifik's free catalog discovery and human-approval rules automatically:

---

## Authentication: OAuth 2.1 (PKCE + DCR) & Bearer Tokens

The hosted MCP endpoint (`https://mcp.verifik.co/mcp`) supports two authentication modes:

### 1. OAuth 2.1 Browser Sign-In (Recommended for Interactive Clients)
Modern MCP clients (Antigravity, Claude Code, Cursor, VS Code, ChatGPT, Zed) can connect directly to `https://mcp.verifik.co/mcp` **without manually pasting an API token**. Verifik publishes standard OAuth 2.1 discovery metadata with PKCE (`S256`) and Dynamic Client Registration (DCR):

- **Protected Resource Metadata**: `GET https://mcp.verifik.co/.well-known/oauth-protected-resource`
- **Authorization Server Metadata**: `GET https://mcp.verifik.co/.well-known/oauth-authorization-server`
- **OAuth Endpoints**: `/oauth/register` (DCR), `/oauth/authorize` (PKCE browser consent), `/oauth/token` (code exchange & refresh)
- **Scopes**:
  - `mcp:read` — Read-only access (catalog discovery, account status, listing projects/scans/webhooks/plans; blocks mutating tools)
  - `mcp:verify` — Full verification & management access (live KYC/KYB lookups, Document Liveness, SmartEnroll/Webhook management)
  - `mcp:sandbox` — Restricts execution to sandbox/non-billable test mode where supported

### 2. Bearer API Token (Headless, CI, & Local Stdio)
For server-to-server agents, CI jobs, or local stdio (`npx -y @verifik/mcp`):
1. Open [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key) (**Settings → API Tokens**) and create a token.
2. Pass `Authorization: Bearer ` (or `x-api-key: `) on hosted HTTP requests, or export `VERIFIK_API_TOKEN` for local stdio.
3. Top up credits in [Billing & Credits](https://ai.verifik.co/add-credits) or scope spend with [Cost Centers](https://ai.verifik.co/settings/cost-centers).

> **WARNING: Human approval before a paid call**
Start with free account and catalog inspection (`verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature`), then obtain explicit human approval (`AWAITING_HUMAN`) before executing any credit-consuming production verification. Never commit or print `VERIFIK_API_TOKEN`.

---

## Connect Your AI Client (9 Clients)

#### Antigravity Plugin

Install the official **Verifik** plugin from the **Antigravity Marketplace** for zero-config setup:
- Pre-wired Hosted MCP (`https://mcp.verifik.co/mcp`) with one-click **OAuth 2.1 browser sign-in**
- Built-in KYC/KYB, Document Liveness, and SDK Integration **Agent Skills**
- Native rendering for both interactive **Verifik MCP Apps** (`ui://verifik/workbench.html` and `ui://reports/vehicle-report.html`)

Or add it manually to your Antigravity MCP configuration:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp"
    }
  }
}
```

#### Claude Code

Connect with OAuth 2.1 browser sign-in in one command:

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp
```

Or pass a Bearer API token with optional country/category filters:

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
claude mcp add --transport http verifik "https://mcp.verifik.co/mcp?country=Colombia,Mexico&base_category=identity,business" \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Cursor

Click **Install in Cursor** in the config builder above, or add Verifik to `~/.cursor/mcp.json` (or `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

To use a Bearer token instead of OAuth 2.1, include `"headers": { "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN" }`, or switch to local stdio (`"command": "npx"`, `"args": ["-y", "@verifik/mcp"]`).

#### VS Code Copilot

Click **Install in VS Code** above, or save `.vscode/mcp.json` (OAuth 2.1 works out of the box with no secret input needed):

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

To authenticate with a Bearer token instead, add a `"promptString"` input for `verifikToken` and `"headers": { "Authorization": "Bearer ${input:verifikToken}" }`.

#### Claude Desktop

Connect via Remote MCP (OAuth 2.1) in **Settings → Connectors** using `https://mcp.verifik.co/mcp`, or configure the local stdio server in `claude_desktop_config.json`:

```json
{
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
}
```

#### Windsurf

Open **Settings → Cascade → MCP Servers** and add Verifik to `mcp_config.json`:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

#### Codex

Register Verifik MCP in `~/.codex/config.toml`:

```toml
[mcp_servers.verifik]
url = "https://mcp.verifik.co/mcp"
bearer_token_env_var = "VERIFIK_API_TOKEN"
```

Or run locally via stdio:

```toml
[mcp_servers.verifik]
command = "npx"
args = ["-y", "@verifik/mcp"]

[mcp_servers.verifik.env]
VERIFIK_API_TOKEN = "YOUR_API_TOKEN"
VERIFIK_API_BASE = "https://api.verifik.co"
```

#### ChatGPT

1. In ChatGPT **Settings → Connectors / Apps** (Developer Mode), click **Create Connector**.
2. Enter the Streamable HTTP MCP Server URL:
   ```text
   https://mcp.verifik.co/mcp
   ```
3. Choose **OAuth** (automatic browser sign-in via PKCE + DCR) or configure **Bearer** authentication with your `VERIFIK_API_TOKEN`.

#### Zed

Add Verifik under `context_servers` in your Zed `settings.json`:

```json
{
  "context_servers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

Or run locally over stdio by setting `"command": { "path": "npx", "args": ["-y", "@verifik/mcp"], "env": { "VERIFIK_API_TOKEN": "YOUR_API_TOKEN" } }`.

---

## Curated & Platform Domain Toolsets

In addition to dynamically proxying your account's **240+ documented country endpoints across 51 countries**, `mcp.verifik.co/mcp` ships dedicated curated and domain toolsets:

| Domain | Tools Exposed | Highlights |
| --- | --- | --- |
| **Account & Catalog Discovery (Free)** | `verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature` | Check active unified subscription tier, credit balance, sandbox mode, exact schemas, and live credit costs |
| **Identity, Company & Adverse Media** | `verifik_verify_citizen`, `verifik_verify_company`, `verifik_adverse_media`, `verifik_compliance_brief` | Guided KYC/KYB screening + Global Adverse Media (`GET /v2/media/google-rss` & Colombia `GET /v2/co/media/adverse`) |
| **Document Liveness & Forensics** | `verifik_document_liveness`, `verifik_list_document_liveness`, `verifik_get_document_liveness`, `verifik_delete_document_liveness` | Canonical `screenReplayCalibration`, per-pipeline calibrations (`printedCopy`, `portraitSubstitution`, `digitalManipulation`), quality flags, and SmartScan re-runs via `documentValidationId` |
| **SmartEnroll & HumanID** | `verifik_list_projects`, `verifik_get_project`, `verifik_create_project`, `verifik_update_project`, `verifik_seed_demo_project`, `verifik_list_project_flows`, `verifik_get_project_flow`, `verifik_update_project_flow`, `verifik_list_app_registrations`, `verifik_get_app_registration`, `verifik_app_registration_stats`, `verifik_sync_app_registration`, `verifik_resend_enrollment_link` | Full programmatic setup of SmartEnroll flows (`documents.documentLiveness`, `humanAuthn`, `liveness.kycType`, `storage.provider`, `onboardingSettings`), `adminOverride`, and enrollment link resend |
| **SmartScan Document History** | `verifik_list_document_scans`, `verifik_document_scans_summary`, `verifik_get_document_scan`, `verifik_manual_verify_scan`, `verifik_manual_name_review` | Search/filter scans by `status`, `documentType`, `hasDocumentLiveness`, `livenessStatus` (`live`/`spoof`/`none`), inspect KPIs, and resolve manual reviews |
| **Core Webhooks & Delivery Logs** | `verifik_list_webhooks`, `verifik_get_webhook`, `verifik_create_webhook`, `verifik_update_webhook`, `verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_test_webhook`, `verifik_list_webhook_events`, `verifik_get_webhook_event`, `verifik_resend_webhook_event` | Manage `/v2/webhooks`, event filters, signed `POST /v2/webhooks/test`, zero-downtime secret rotation, and delivery redelivery |
| **Unified Plans & SmartFleet** | `verifik_list_subscription_plans`, `verifik_get_my_subscription`, `verifik_fleet_list_assets`, `verifik_fleet_list_alerts`, `verifik_fleet_list_watch_rules` | Inspect unified global plans (`SmartBasic`–`SmartEnterprise`), active discounts, and SmartFleet assets/alerts/rules |
| **Reports B2C** | 15 model-facing tools + 4 app-only UI helpers | Search B2C vehicle/person report products, create orders, check status, export PDFs, and render interactive reports |

### Interactive MCP Apps

MCP hosts that support the **MCP Apps UI** specification (such as Antigravity and Claude Desktop) automatically render interactive visual views returned by Verifik tools:

- **Verifik Verification Workbench (`ui://verifik/workbench.html`)**: Interactive inspection panel for KYC/KYB verification cards, Document Liveness forensic pipeline scores, and account status.
- **Vehicle Report Viewer (`ui://reports/vehicle-report.html`)**: Rich interactive vehicle dossier for Reports B2C lookups (registration, insurance, inspections, fines, and shareable PDF export).

---

## Safe Discovery Flow

Instruct every agent to follow this 6-step sequence:

1. Call **`verifik_account_status`** (free) to verify your plan tier, credit balance, and sandbox mode.
2. Call **`verifik_list_catalog`** (free) and filter by `country`, `baseCategory`, `code`, or `smartCheckOnly`.
3. Call **`verifik_get_feature`** (free) for the selected feature code.
4. Inspect the exact HTTP method, input JSON Schema, and credit cost.
5. Ask for explicit human approval (`AWAITING_HUMAN`) before the first credit-consuming request.
6. Execute the validated tool call and handle PII safely without logging raw documents or tokens.

## Safety Flags & Per-Request Scoping Filters

Both **Hosted Streamable HTTP** and **Local stdio** support narrowing the exposed tool surface for faster, more accurate tool selection:

| Filter | Local Stdio Env Var | Hosted HTTP Query / Header | Valid Values / Effect |
| :--- | :--- | :--- | :--- |
| **Read-only mode** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` or `x-verifik-read-only: true` | Disables all mutating (`POST`, `PUT`, `PATCH`, `DELETE`) tools |
| **Country filter** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` or `x-verifik-country` | Limits catalog tools to selected countries |
| **Category filter** | `VERIFIK_MCP_BASE_CATEGORY=identity,transit` | `?base_category=identity,transit` or `x-verifik-base-category` | Exact catalog categories: `identity`, `business`, `transit`, `background_check`, `verification`, `OCR` |
| **Feature allowlist** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` or `x-verifik-codes` | Exposes only explicitly approved feature codes |
| **SmartCheck only** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` or `x-verifik-smartcheck-only: true` | Restricts catalog tools to SmartCheck-enabled sources |

- **Destructive protection**: Destructive tools (`verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_delete_document_liveness`, `face_recognition_persons_delete`) require `confirm: true` and explicit user approval.
- **Compacted outputs**: Oversized base64 blobs and binary payloads are compacted automatically to protect agent context windows.

---

## Verifik MCP Surfaces

Verifik exposes two distinct MCP endpoints — choose the right one for your workflow:

| Server | Endpoint | Scope |
| :--- | :--- | :--- |
| **Verifik Platform & Public Catalog MCP** | `https://mcp.verifik.co/mcp` | OAuth 2.1 + Bearer; 240+ documented country endpoints across 51 countries + SmartEnroll/HumanID, SmartScan, Document Liveness, Webhooks, SmartFleet, Unified Plans, Reports B2C, and MCP Apps |
| **SmartReports MCP** | `https://ai.verifik.co/mcp` | SmartReports & Smart-Agent batch/PDF report orchestration workflows only (11 tools) |

Use [SmartReports MCP & AI Agents](/smart-reports/mcp-and-ai-agents) strictly for SmartReports workflows. Do not substitute one endpoint for the other.

## Next Steps

- [Install Verifik Agent Skills (`skill.md` + modular domain skills)](/ai/skills)
- [Create a production API token in Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Test endpoints interactively in SmartCheck Playground](https://ai.verifik.co/postman)
- [Browse the SmartReports MCP guide](/smart-reports/mcp-and-ai-agents)
- [Inspect the OpenAPI 3.1.0 Specification](https://docs.verifik.co/openapi.json)
- [Explore `@verifik/mcp` on GitHub](https://github.com/Open-Verifik/verifik-mcp)
