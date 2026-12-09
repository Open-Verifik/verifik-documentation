---
name: verifik-mcp
description: Connect Claude Code, Cursor, VS Code, Windsurf, Codex, or ChatGPT to Verifik's Hosted MCP (mcp.verifik.co/mcp) or Local stdio package (@verifik/mcp) with safe discovery rules.
docs: https://docs.verifik.co/ai/mcp.md
---

# Verifik MCP Integration Skill

Use this skill when connecting an AI coding assistant or autonomous agent to Verifik's live account-scoped verification catalog.

## Connection Options

1. **Hosted Streamable HTTP (Recommended)**
   - URL: `https://mcp.verifik.co/mcp`
   - Header: `Authorization: Bearer <VERIFIK_API_TOKEN>`
   - Per-request query/header filters: `?read_only=1` or `x-verifik-read-only: true`
   - Claude Code CLI:
     ```bash
     claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
       --header "Authorization: Bearer $VERIFIK_API_TOKEN"
     ```
2. **Local Stdio Package**
   - Command: `npx -y @verifik/mcp`
   - Env: `VERIFIK_API_TOKEN`, `VERIFIK_API_BASE=https://api.verifik.co`
3. **SmartReports MCP** (SmartReports workflows only): `https://ai.verifik.co/mcp`

## Filter Environment Variables (Scope Tool Surface)

- `VERIFIK_MCP_READ_ONLY=true` — Disables POST and DELETE tools.
- `VERIFIK_MCP_COUNTRY=Colombia,Mexico` — Restricts exposed tools to selected countries.
- `VERIFIK_MCP_BASE_CATEGORY=identity,business,vehicle,background` — Restricts by domain.
- `VERIFIK_MCP_CODES=feature_code_1,feature_code_2` — Explicit feature allowlist.
- `VERIFIK_MCP_SMARTCHECK_ONLY=true` — Only SmartCheck-enabled endpoints.

## Safe Discovery Sequence

1. Call `verifik_list_catalog` (**free**).
2. Call `verifik_get_feature` (**free**) for the candidate feature code to inspect exact schema & credit cost.
3. Ask the human for explicit approval (`AWAITING_HUMAN`) before executing any credit-consuming call.
4. Destructive tools require `confirm: true` and explicit intent. Never log or commit `VERIFIK_API_TOKEN`.

## Reference Docs (Markdown Mirrors)

- Create an API Token: `https://ai.verifik.co/settings/api-key`
- SmartCheck API Playground: `https://ai.verifik.co/postman`
- AI & MCP Guide + Interactive Config Builder: `https://docs.verifik.co/ai/mcp.md`
- Agent Skills Hub: `https://docs.verifik.co/ai/skills.md`
