# Agent Skills & Machine-Readable Docs

> Give Claude Code, Cursor, Codex, and Antigravity instant mastery of Verifik APIs and MCP safety rules using docs.verifik.co/skill.md, modular domain skills, llms.txt, raw .md mirrors, and OpenAPI 3.1.
> Canonical docs: https://docs.verifik.co/ai/skills/

Verifik publishes a complete **Agent-Native Documentation Layer** so coding agents (Claude Code, Cursor, Codex, VS Code Copilot, Windsurf, Perplexity, and Antigravity) can discover endpoints, inspect exact schemas, respect billing/PII safety rules, and write production-ready integrations in a single turn.

## Canonical Root Skill (`skill.md`)

Point any agent directly at Verifik's canonical root skill:

```text
https://docs.verifik.co/skill.md
```

### One-Line Agent Onboarding Prompt

Copy and paste this prompt into your AI coding assistant to bootstrap Verifik knowledge immediately:

## Modular Domain Skills

Load only the domain skill your task requires to keep your agent's context window fast, clean, and focused:

    }
      title="verifik-kyc-smartenroll.md"
      description="App Registrations, resumable 30m continuation links, populated scores, webhooks, and GDPR/Habeas Data erasure."
      link="https://docs.verifik.co/skills/verifik-kyc-smartenroll.md"
      cta="Open skill (.md)"
    />

    }
      title="verifik-kyb-business.md"
      description="Colombia RUES v3, Mexico SAT/RFC, Brazil CNPJ, Peru SUNAT, Chile SII, UK Companies House, EU VIES, and OFAC screening."
      link="https://docs.verifik.co/skills/verifik-kyb-business.md"
      cta="Open skill (.md)"
    />

    }
      title="verifik-document-liveness.md"
      description="Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation, SOFT/REGULAR/HARD calibrations, and $0.00 AI forensic reports."
      link="https://docs.verifik.co/skills/verifik-document-liveness.md"
      cta="Open skill (.md)"
    />

    }
      title="verifik-biometrics-liveness.md"
      description="Passive face liveness, 1:1 compare, combined compare-with-liveness, 1:N face search, collections, and ZK HumanAuthn."
      link="https://docs.verifik.co/skills/verifik-biometrics-liveness.md"
      cta="Open skill (.md)"
    />

    }
      title="verifik-smartaccess-auth.md"
      description="Passwordless OTP, Passkeys, Magic Links, TOTP MFA, OIDC/JWKS, and action-bound fail-closed Step-Up Authentication."
      link="https://docs.verifik.co/skills/verifik-smartaccess-auth.md"
      cta="Open skill (.md)"
    />

    }
      title="verifik-smartreports-batch.md"
      description="Chained SmartBatch presets, async.verifik.co queue gateway, up to 20,000-row batches, and scored HTML/PDF SmartReports."
      link="https://docs.verifik.co/skills/verifik-smartreports-batch.md"
      cta="Open skill (.md)"
    />

    }
      title="verifik-mcp.md"
      description="Hosted Streamable HTTP vs local stdio setup, read-only & country filters, and mandatory free-discovery safety rules."
      link="https://docs.verifik.co/skills/verifik-mcp.md"
      cta="Open skill (.md)"
    />

## Install Skills in Your Agent

#### Claude Code

Install the canonical Verifik skill directly into your project's `.claude/skills/verifik/` directory:

```bash
mkdir -p .claude/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .claude/skills/verifik/SKILL.md
```

Optionally pull any domain skill alongside it:

```bash
curl -fsSL https://docs.verifik.co/skills/verifik-document-liveness.md \
  -o .claude/skills/verifik/verifik-document-liveness.md
```

#### Cursor

Save the skill as a Cursor project rule so Composer and Agent Mode always follow Verifik's endpoints and billing guardrails:

```bash
mkdir -p .cursor/rules
curl -fsSL https://docs.verifik.co/skill.md -o .cursor/rules/verifik.mdc
```

Pair this with [Verifik MCP in Cursor](/ai/mcp) for live account-scoped schema inspection.

#### Codex

Install into `.agents/skills/verifik/SKILL.md` (workspace-scoped) or `~/.agents/skills/verifik/SKILL.md` (global):

```bash
mkdir -p .agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .agents/skills/verifik/SKILL.md
```

You can also reference `https://docs.verifik.co/skill.md` inside your repository's `AGENTS.md`.

#### Antigravity

Install into your global or workspace Antigravity skills folder:

```bash
mkdir -p ~/.agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o ~/.agents/skills/verifik/SKILL.md
```

Antigravity automatically discovers `SKILL.md` files in `.agents/skills/` and loads them whenever a task involves Verifik KYC, KYB, Document Liveness, Biometrics, or SmartReports.

## Machine-Readable Documentation Endpoints

Every documentation artifact is served with clean `text/markdown; charset=utf-8` (or `application/json; charset=utf-8`) headers and CORS enabled for agent fetchers:

| Artifact | URL | Purpose |
| :--- | :--- | :--- |
| **Root Agent Skill** | [`https://docs.verifik.co/skill.md`](https://docs.verifik.co/skill.md) | Canonical agent skill covering REST, Hosted Flows, Document Liveness, Biometrics, SmartReports, and MCP safety rules |
| **Documentation Index** | [`https://docs.verifik.co/llms.txt`](https://docs.verifik.co/llms.txt) | Structured map of Verifik's entire documentation linking directly to raw `.md` mirrors |
| **Complete Core Bundle** | [`https://docs.verifik.co/llms-full.txt`](https://docs.verifik.co/llms-full.txt) | Single-file clean Markdown bundle of Verifik's core guides, auth, anti-spoofing, and top country APIs |
| **Compact Endpoint Index** | [`https://docs.verifik.co/llms-api.txt`](https://docs.verifik.co/llms-api.txt) | Pipe-delimited cheat-sheet (`METHOD \| PATH \| TITLE \| COUNTRY \| MD_URL`) across all documented endpoints |
| **OpenAPI 3.1.0 Spec** | [`https://docs.verifik.co/openapi.json`](https://docs.verifik.co/openapi.json) | Machine-valid OpenAPI 3.1 specification for flagship Verifik REST APIs with `BearerAuth` security scheme |
| **Per-Page Markdown Mirrors** | `https://docs.verifik.co/<route>.md` | Clean raw Markdown for any page (e.g. [`/intro.md`](https://docs.verifik.co/intro.md), [`/identity/colombia.md`](https://docs.verifik.co/identity/colombia.md), [`/resources/create-a-document-liveness.md`](https://docs.verifik.co/resources/create-a-document-liveness.md)) |

## Next Steps

- [Connect Verifik MCP (`https://mcp.verifik.co/mcp`)](/ai/mcp)
- [Explore the API Reference Overview](/api-reference/overview)
- [Browse the SmartCheck Country Coverage Catalog](/smartcheck)
