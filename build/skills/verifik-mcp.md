---
name: verifik-mcp
description: Connect Antigravity, Claude Code, Cursor, VS Code, Claude Desktop, Windsurf, Codex, ChatGPT, or Zed to Verifik's Hosted MCP (mcp.verifik.co/mcp) with OAuth 2.1 or Bearer auth, or Local stdio (@verifik/mcp).
docs: https://docs.verifik.co/ai/mcp.md
---

# Verifik MCP Integration Skill

Use this skill when connecting an AI coding assistant or autonomous agent to Verifik's live account-scoped verification catalog, curated KYC/KYB workflows, SmartEnroll + HumanID, SmartScan, Document Liveness, Webhooks, SmartFleet, Unified Plans, and Reports B2C tools.

## Connection Options

1. **Hosted Streamable HTTP with OAuth 2.1 Browser Sign-In (Recommended)**
   - URL: `https://mcp.verifik.co/mcp`
   - Discovery: `/.well-known/oauth-protected-resource` & `/.well-known/oauth-authorization-server` (PKCE + Dynamic Client Registration)
   - Scopes: `mcp:read`, `mcp:verify`, `mcp:sandbox`
   - Claude Code CLI (OAuth 2.1):
     ```bash
     claude mcp add --transport http verifik https://mcp.verifik.co/mcp
     ```
2. **Hosted Streamable HTTP with Bearer API Token**
   - URL: `https://mcp.verifik.co/mcp`
   - Header: `Authorization: Bearer <VERIFIK_API_TOKEN>` (or `x-api-key: <VERIFIK_API_TOKEN>`)
   - Per-request query/header filters:
     - `?read_only=1` or `x-verifik-read-only: true`
     - `?country=Colombia,Mexico` or `x-verifik-country: Colombia,Mexico`
     - `?base_category=identity,business,transit,background_check,verification,OCR` or `x-verifik-base-category`
     - `?codes=code_1,code_2` or `x-verifik-codes: code_1,code_2`
     - `?smartcheck_only=1` or `x-verifik-smartcheck-only: true`
3. **Antigravity Plugin**
   - Install the official **Verifik** plugin from the Antigravity Marketplace for one-click OAuth 2.1 sign-in, KYC/KYB Agent Skills, and interactive Workbench & Vehicle Report MCP Apps (`ui://verifik/workbench.html` and `ui://reports/vehicle-report.html`).
4. **Local Stdio Package**
   - Command: `npx -y @verifik/mcp`
   - Env: `VERIFIK_API_TOKEN`, `VERIFIK_API_BASE=https://api.verifik.co`
5. **SmartReports MCP** (SmartReports workflows only): `https://ai.verifik.co/mcp`

## Filter Environment Variables (Local Stdio)

- `VERIFIK_MCP_READ_ONLY=true` — Disables POST, PUT, PATCH, and DELETE tools.
- `VERIFIK_MCP_COUNTRY=Colombia,Mexico` — Restricts exposed tools to selected countries.
- `VERIFIK_MCP_BASE_CATEGORY=identity,business,transit,background_check,verification,OCR` — Restricts by exact catalog `baseCategory`.
- `VERIFIK_MCP_CODES=feature_code_1,feature_code_2` — Explicit feature allowlist.
- `VERIFIK_MCP_SMARTCHECK_ONLY=true` — Only SmartCheck-enabled endpoints.

## Safe Discovery Sequence

1. Call `verifik_account_status` (**free**) to inspect credits, active unified subscription plan, and sandbox mode.
2. Call `verifik_list_catalog` (**free**) and `verifik_get_feature` (**free**) for candidate feature codes to inspect exact schema & credit cost.
3. Ask the human for explicit approval (`AWAITING_HUMAN`) before executing any credit-consuming call.
4. Destructive tools require `confirm: true` and explicit intent. Never log or commit `VERIFIK_API_TOKEN`.

## Reference Docs (Markdown Mirrors)

- Create an API Token: `https://ai.verifik.co/settings/api-key`
- SmartCheck API Playground: `https://ai.verifik.co/postman`
- AI & MCP Guide + Interactive Config Builder: `https://docs.verifik.co/ai/mcp.md`
- Agent Skills Hub: `https://docs.verifik.co/ai/skills.md`
