# API & MCP Changelog

> Release timeline for Verifik APIs, Document Liveness, Biometrics, SmartReports, SmartAccess OIDC/Passkeys, Verifik MCP, and global country coverage.

> Canonical docs: https://docs.verifik.co/changelog/
const palettes = {
    api: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    biometrics: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    liveness: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.15)", border: "rgba(139, 92, 246, 0.36)" },
    mcp: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    coverage: { accent: "#0ea5e9", bg: "rgba(14, 165, 233, 0.14)", border: "rgba(14, 165, 233, 0.34)" },
  };
  const p = palettes[kind] || palettes.api;
  return (

      {children}

  );
};

# API & MCP Changelog

Track new verification endpoints, biometric anti-spoofing upgrades, SmartReports orchestration features, and AI agent tooling shipped across the Verifik platform.

Dates follow when each page was first published in these docs.

---

## December 2026 — Agent-Native Docs, Skills & Interactive Calibration Lab

MCP
Document Liveness
API

- **Agent-Native Documentation Infrastructure**: Published [`skill.md`](/skill.md), [`llms.txt`](/llms.txt), [`openapi.json`](/openapi.json), and modular [Agent Skills](/ai/skills/) so AI coding agents can read clean Markdown mirrors and exact endpoint schemas without HTML noise.
- **Interactive Document Liveness Simulator**: Added the browser-based [Document Liveness Calibration Lab](/demos/) to test `SOFT` / `REGULAR` / `HARD` thresholds and AI forensic responses before sending live requests.
- **Country-Scoped MCP Prompts**: Added 1-click country-scoped MCP prompt copy buttons across all 51 countries and 2 regional/global scopes in [SmartCheck](/smartcheck/).

---

## December 2026 — Document Liveness v2 & AI Forensic Report

Document Liveness
Biometrics
API

- **Four Independent Anti-Spoofing Pipelines**: `POST /v2/document-liveness` (documented since November 2025) covers **Screen Replay**, **Printed Copy**, **Portrait Substitution**, and **Digital Manipulation** in a single request ([Create a Document Liveness Validation](/resources/create-a-document-liveness/)).
- **Per-Pipeline Calibration (`SOFT` / `REGULAR` / `HARD`)**: Configure independent thresholds (`0.35` / `0.50` / `0.70`) per check, plus advisory crop and grayscale warning controls (`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`).
- **Optional `includeForensicReport`**: Opt in to structured AI `forensicAnalysis` (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) with no separate charge; you pay for the pipelines you enable.
- **Credits returned when the source can't be reached**: if Verifik can't query the main source (validation errors, `503`, timeouts), the credits are returned, so the call costs `$0`. Once the check has been requested from the source, the credits are charged.

---

## December 2026 — Verifik Public MCP Server (`mcp.verifik.co`) & `@verifik/mcp`

MCP
API

- **Hosted Streamable HTTP MCP**: Launched `https://mcp.verifik.co/mcp` with per-request Bearer token isolation for Claude Code, Cursor, VS Code, and custom MCP clients ([AI & MCP Guide](/ai/mcp/)).
- **Local Stdio Package (`@verifik/mcp`)**: Run `npx -y @verifik/mcp` locally with automatic live catalog discovery at startup.
- **Zero-Cost Discovery Tools**: Introduced `verifik_list_catalog` and `verifik_get_feature` so agents inspect exact input parameters, allowed document types, and credit costs before requesting human approval for live calls.

---

## December 2026 — 51-Country Catalog Expansion

Country Coverage

- **Global & LATAM Coverage Milestone**: Expanded canonical English documentation to **51 countries & territories** plus **2 regional/global scopes (LATAM & Global)** across **240+ documented verification pages** in Identity, Business (KYB), Vehicles, Drivers, Background, Health, Legal, and Voting ([SmartCheck Catalog](/smartcheck/)).

---

## November 2026 — SmartAccess OIDC Provider, FIDO2 Passkeys & TOTP MFA

API
Biometrics

- **Standards-Based OAuth 2.0 / OIDC**: Added `/.well-known/openid-configuration`, rotating ES256 JWKS (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`), and refresh token rotation with reuse detection ([OIDC & JWKS](/access/oidc-and-jwks/)).
- **FIDO2 / WebAuthn Passkeys & RFC 6238 TOTP**: Added hardware-backed Face ID / Touch ID / Windows Hello passkeys (`acr: "aal2"`), single-use Magic Links, and authenticator-app MFA with 10 recovery codes ([Passkeys, Magic Links & TOTP MFA](/access/passkeys-magic-links-mfa/)).
- **Unified Auth Directory & Signed Webhooks**: Added per-project user lifecycle APIs, GDPR erasure, session policies, and HMAC-SHA256 signed `auth.*` webhooks ([Users, Sessions & Webhooks](/access/users-sessions-webhooks/)).

---

## November 2026 — SmartReports Headless Run API & Puppeteer PDF Engine

API
Country Coverage

- **All-in-One Headless Execution (`POST /v2/smart-reports/run`)**: Execute multi-step verification presets (`systemKey` or `batchConfigurationId`), compute `verificationScore`, render HTML/PDF dossiers via Puppeteer or PDFKit, email recipients, and dispatch webhooks in one request ([Run a Smart Report](/smart-reports/run-a-smart-report/)).
- **Automatic Sync-to-Async Fallback**: Small runs (`≤ 5` rows) settle synchronously within 90s (`200 OK`), while larger or longer-running batches seamlessly transition to `202 Accepted` with polling URLs and webhook delivery.
- **Expanded Colombia Professional & Registry Endpoints**: Added dedicated verification docs for CPAE, SST, Chemical Engineering, Electrical/Mechanical licenses, and Registraduría validity (vigencia).

---

## August 2026 — Face Image Requirements

Biometrics

- **iBeta Level 2 Face PAD Requirements Guide**: Published detailed capture quality rules (`224×224` face box, `≥ 80px` inter-pupillary distance, `±30°` pose tolerance) and rejection reason codes ([Face Image Requirements](/biometrics/face-image-requirements/)).
