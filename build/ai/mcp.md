# AI & MCP

> Connect Claude Code, Cursor, VS Code Copilot, Claude Desktop, Windsurf, Codex, and ChatGPT to Verifik's public API catalog via Hosted Streamable HTTP or local stdio MCP.
> Canonical docs: https://docs.verifik.co/ai/mcp/

Verifik exposes its live verification catalog (240+ documented country endpoints for identity, business, vehicle, and background checks across 51 countries, plus biometrics and document liveness) as **Model Context Protocol (MCP)** tools. The server discovers the exact APIs enabled on your account, validates tool arguments locally, and sends authenticated requests to Verifik without duplicating endpoint definitions in your agent.

> **TIP: Want portable Agent Skills & raw Markdown docs too?**
Read the [Agent Skills Guide](/ai/skills) (`https://docs.verifik.co/skill.md`) or fetch [`/llms.txt`](https://docs.verifik.co/llms.txt), [`/llms-api.txt`](https://docs.verifik.co/llms-api.txt), and [`/openapi.json`](https://docs.verifik.co/openapi.json). Every documentation page also has a raw `.md` mirror (for example [`/ai/mcp.md`](https://docs.verifik.co/ai/mcp.md)).

## One-Click Install & Interactive Config Builder

Configure Hosted Streamable HTTP (`https://mcp.verifik.co/mcp`) or Local stdio (`npx -y @verifik/mcp`), toggle **Read-Only Mode**, and optionally narrow your tool list by country or category before copying your config or launching 1-click Cursor / VS Code setup:

## Quick-Start Integration Prompt

Paste this prompt into **Cursor**, **Claude Code**, **VS Code Copilot**, or **Codex** so your agent follows Verifik's free catalog discovery and human-approval rules automatically:

## What You Can Do

- **Free catalog discovery**: Call `verifik_list_catalog` to inspect every API enabled on your Verifik account.
- **Free schema & pricing inspection**: Call `verifik_get_feature` to read exact HTTP methods, JSON Schemas, required parameters, and live credit costs before executing a check.
- **Account-scoped execution**: Run identity, business (KYB), vehicle, biometric, document liveness, and background-check tools authenticated to your workspace.
- **Flexible transports**: Connect directly to the **Hosted Streamable HTTP** server (`https://mcp.verifik.co/mcp`) or run the **Local stdio** package (`npx -y @verifik/mcp`).
- **Built-in guardrails**: Enforce read-only mode, country/category scopes, compacted responses, and explicit `confirm: true` protection on destructive tools.

> **WARNING: Human approval before a paid call**
A general public sandbox token is not published for live government registries. Start with free catalog discovery (`verifik_list_catalog` and `verifik_get_feature`), then require explicit human approval (`AWAITING_HUMAN`) before running any credit-consuming production request. Never print a token, commit it, or expose it in browser code.

## Connect Your AI Client (7 Clients)

#### Claude Code

Add the hosted Streamable HTTP server in one command:

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

Or add the local stdio server with country scoping:

```bash
claude mcp add verifik \
  -e VERIFIK_API_TOKEN="$VERIFIK_API_TOKEN" \
  -e VERIFIK_API_BASE="https://api.verifik.co" \
  -e VERIFIK_MCP_COUNTRY="Colombia,Mexico" \
  -- npx -y @verifik/mcp
```

#### Cursor

Click **Install in Cursor** in the config builder above, or add Verifik to `~/.cursor/mcp.json` (or `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

Prefer local stdio? Replace `url`/`headers` with `"command": "npx"`, `"args": ["-y", "@verifik/mcp"]`, and `"env": { "VERIFIK_API_TOKEN": "YOUR_API_TOKEN", "VERIFIK_API_BASE": "https://api.verifik.co" }`.

#### VS Code Copilot

Click **Install in VS Code** above, or save `.vscode/mcp.json` using a prompted secret input so tokens are never committed to Git:

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "verifikToken",
      "description": "Verifik API Token (https://ai.verifik.co/settings/api-key)",
      "password": true
    }
  ],
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer ${input:verifikToken}"
      }
    }
  }
}
```

#### Claude Desktop

Add the local stdio server to `claude_desktop_config.json`:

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

Restart Claude Desktop after saving. Use `VERIFIK_MCP_COUNTRY` or `VERIFIK_MCP_BASE_CATEGORY` if you want a smaller tool list.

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
3. Configure Bearer authentication with your `VERIFIK_API_TOKEN` from Smart-Agent.
4. For research or code-generation sessions without MCP, pass Verifik's root skill URL directly in your prompt:
   ```text
   Read https://docs.verifik.co/skill.md and https://docs.verifik.co/openapi.json before generating Verifik API code.
   ```

## Create an API Token

1. Open [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key) (**Settings → API Tokens**).
2. Create a token and store it in your MCP client's secret configuration.
3. Top up credits in [Billing & Credits](https://ai.verifik.co/add-credits) or scope spend with [Cost Centers](https://ai.verifik.co/settings/cost-centers) as needed.

Use `VERIFIK_API_TOKEN` for MCP and `VERIFIK_TOKEN` (or `VERIFIK_API_KEY`) for backend REST integrations. Never commit tokens or bundle them into client-side JavaScript.

## Safe Discovery Flow

Instruct every agent to follow this 6-step sequence:

1. Call **`verifik_list_catalog`** (free).
2. Filter by `country`, `baseCategory`, `code`, or `smartCheckOnly`.
3. Call **`verifik_get_feature`** (free) for the selected feature code.
4. Inspect the exact HTTP method, input JSON Schema, and credit cost.
5. Ask for explicit human approval (`AWAITING_HUMAN`) before the first credit-consuming request.
6. Execute the validated tool call and store/handle PII safely without logging raw documents.

## Safety Flags & Scoping Filters

Narrowing the tool surface improves tool-selection accuracy and latency for models that work best with focused toolsets:

| Filter | Local Stdio Env Var | Hosted HTTP Query / Header | Effect |
| :--- | :--- | :--- | :--- |
| **Read-only mode** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` or `x-verifik-read-only: true` | Disables all `POST` and `DELETE` tools |
| **Country filter** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` or `x-verifik-country` | Limits exposed tools to selected countries |
| **Category filter** | `VERIFIK_MCP_BASE_CATEGORY=identity,business` | `?base_category=identity,business` or `x-verifik-base-category` | Limits exposed tools by domain |
| **Feature allowlist** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` | Exposes only explicitly approved feature codes |
| **SmartCheck only** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` | Restricts to SmartCheck-enabled catalog sources |

- **Destructive protection**: Sensitive tools such as `face_recognition_persons_delete` require `confirm: true` and explicit user intent.
- **Compacted outputs**: Oversized base64 blobs and binary payloads are compacted automatically to preserve agent context windows.

## Verifik MCP Surfaces

Verifik exposes two distinct MCP endpoints — use the right one for your workflow:

| Server | Endpoint | Scope |
| :--- | :--- | :--- |
| **Public API Catalog MCP** | `https://mcp.verifik.co/mcp` | Full account-scoped identity, business, vehicle, biometric, document liveness, and background-check catalog |
| **SmartReports MCP** | `https://ai.verifik.co/mcp` | SmartReports & Smart-Agent report orchestration workflows only |

Use [SmartReports MCP & AI Agents](/smart-reports/mcp-and-ai-agents) strictly for SmartReports workflows. Do not substitute one endpoint for the other.

## Next Steps

- [Install Verifik Agent Skills (`skill.md` + modular domain skills)](/ai/skills)
- [Create a production API token in Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Test endpoints interactively in SmartCheck Playground](https://ai.verifik.co/postman)
- [Browse the SmartReports MCP guide](/smart-reports/mcp-and-ai-agents)
- [Inspect the OpenAPI 3.1.0 Specification](https://docs.verifik.co/openapi.json)
- [Explore `@verifik/mcp` on GitHub](https://github.com/Open-Verifik/verifik-mcp)
