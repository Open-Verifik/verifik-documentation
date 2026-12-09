# AI & MCP

> Connect Cursor, Claude, VS Code, and other MCP clients to Verifik's public API catalog.
> Canonical docs: https://docs.verifik.co/verifik-ja/ai/mcp/

Verifik exposes its public verification catalog as Model Context Protocol (MCP) tools. The server discovers the APIs available to your account, validates tool arguments, and sends authenticated requests to Verifik without duplicating endpoint definitions in the agent.

## What you can do

- Discover the account's available APIs with **`verifik_list_catalog`**.
- Read an endpoint's fields, method, schema, and credit cost with **`verifik_get_feature`**.
- Run identity, business, vehicle, biometric, document, and background-check tools exposed by your account.
- Use a hosted Streamable HTTP server or a local stdio package.
- Keep the server in read-only mode or require confirmation for destructive calls.

Both catalog tools are free: they inspect MCP metadata and do not call a paid verification endpoint.

> **WARNING: Human approval before a paid call**
A general public sandbox token is not currently documented. Start with catalog discovery, then ask for explicit approval before any credit-consuming production request. Never print a token, commit it, or send it to a browser bundle.

## Choose a connection

#### Hosted MCP

Use the public Streamable HTTP endpoint:

```text
https://mcp.verifik.co/mcp
```

Every request must include a Verifik token:

```text
Authorization: Bearer <VERIFIK_API_TOKEN>
```

Claude Code example:

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

The hosted service receives a token per request. It does not use a process-wide token, so separate clients retain separate account scopes.

#### Local package

Run the local stdio server:

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
export VERIFIK_API_BASE="https://api.verifik.co"
npx -y @verifik/mcp
```

The package discovers the catalog at startup and refreshes tool schemas without requiring a package update whenever the Verifik account catalog changes.

## Create a token

1. Sign in to [Smart-Agent](https://ai.verifik.co/settings/api-key).
2. Open [**Settings → API Tokens**](https://ai.verifik.co/settings/api-key).
3. Create a token and store it in your MCP client's secret configuration.

Use the environment variable `VERIFIK_API_TOKEN` for MCP. Backend REST integrations commonly use `VERIFIK_API_KEY`; neither value should be exposed to client-side JavaScript.

## Safe discovery flow

Tell the agent to follow this sequence:

1. Call `verifik_list_catalog`.
2. Filter by country, category, or feature code if needed.
3. Call `verifik_get_feature` for the selected feature.
4. Read the input schema and credit cost.
5. Ask for human approval before the first credit-consuming request.
6. Call the selected endpoint with validated arguments.

Use the copyable **Verifik MCP Integration Prompt** at the top of this page to configure Cursor, Claude Code, VS Code Copilot, or Codex with these guardrails.

## Cursor

Add the local package to `mcp.json`:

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

## VS Code and GitHub Copilot

Configure the hosted server as a Streamable HTTP MCP connection:

```json
{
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

Store the token through your client's secret or input mechanism. Do not place a real token in a committed workspace configuration.

## Safety and filters

The MCP server supports:

- **Read-only mode:** `VERIFIK_MCP_READ_ONLY=true`.
- **Country filtering:** `VERIFIK_MCP_COUNTRY=Colombia,Mexico`.
- **Category filtering:** `VERIFIK_MCP_BASE_CATEGORY=identity,transit`.
- **Feature allowlist:** `VERIFIK_MCP_CODES=feature_code_1,feature_code_2`.
- **Destructive protection:** affected tools require `confirm: true`.
- **Result limits:** oversized base64 data and tool output are compacted.

Narrowing the tool list can improve model performance for clients that do not handle hundreds of tools efficiently.

## MCP products

Verifik currently exposes two different MCP surfaces:

| Server | Endpoint | Scope |
| --- | --- | --- |
| Public API catalog MCP | `https://mcp.verifik.co/mcp` | The account's identity, business, vehicle, background-check, document, and biometric catalog. |
| SmartReports MCP | `https://ai.verifik.co/mcp` | SmartReports-specific operations and a smaller Smart-Agent tool surface. |

Use [SmartReports MCP & AI Agents](/smart-reports/mcp-and-ai-agents) only for SmartReports workflows. Do not substitute one endpoint for the other.

## Next steps

- [Create a production API token](https://ai.verifik.co/settings/api-key)
- [Browse the SmartReports MCP guide](/smart-reports/mcp-and-ai-agents)
- [Open the public MCP server](https://mcp.verifik.co)
- [Read the `@verifik/mcp` package](https://github.com/Open-Verifik/verifik-mcp)
