# API & MCP 変更履歴

> Verifik API、書類真贋判定、生体認証、SmartReports、SmartAccess OIDC/パスキー、Verifik MCP、および国別カバレッジのリリース履歴。

> Canonical docs: https://docs.verifik.co/verifik-ja/changelog/
const palettes = {
    api: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    biometrics: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    liveness: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.15)", border: "rgba(139, 92, 246, 0.36)" },
    mcp: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    coverage: { accent: "#0ea5e9", bg: "rgba(14, 165, 233, 0.14)", border: "rgba(14, 165, 233, 0.34)" },
  };
  const pal = palettes[kind] || palettes.api;
  return (

      {children}

  );
};

# API & MCP 変更履歴

Verifik プラットフォームで公開された新しい検証エンドポイント、生体なりすまし防止アップデート、SmartReports 機能、AI エージェントツールを追跡できます。

日付は各ページがこのドキュメントで最初に公開された時期に基づきます。

---

## 2026-12 — Agent-Native Docs, Skills, 7-Locale Workbench & Calibration Lab

MCP
Document Liveness
API

- **Agent-Native Docs**: [`skill.md`](https://docs.verifik.co/skill.md), [`llms.txt`](https://docs.verifik.co/llms.txt), [`openapi.json`](https://docs.verifik.co/openapi.json), [Agent Skills](/verifik-ja/ai/skills/).
- **Biometrics, HumanID, Document Liveness & OCR Hub**: [Biometrics Hub](/verifik-ja/biometrics/) + full CRUD APIs.
- **Interactive Calibration Lab**: [Demos & Simulators](/verifik-ja/demos/).
- **SmartCheck Coverage**: [SmartCheck](/verifik-ja/smartcheck/).

---

## 2026-12 — Document Liveness v2 & AI Forensic Report

Document Liveness
Biometrics
API

- `POST /v2/document-liveness`, documented since November 2025 (Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation): [Create a Document Liveness Validation](/verifik-ja/resources/create-a-document-liveness/).
- `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`) calibrations + optional `includeForensicReport` (no separate charge). If Verifik can't query the main source (`4xx`/`503`/timeout), the credits are returned ($0); once the check is requested, the credits are charged.

---

## 2026-12 — Verifik Public MCP Server (`mcp.verifik.co`) & `@verifik/mcp`

MCP
API

- Hosted Streamable HTTP (`https://mcp.verifik.co/mcp`) & local stdio (`npx -y @verifik/mcp`): [AI & MCP](/verifik-ja/ai/mcp/).

---

## 2026-11 — SmartAccess OIDC Provider, FIDO2 Passkeys & TOTP MFA

API
Biometrics

- [OIDC & JWKS](/verifik-ja/access/oidc-and-jwks/) · [Passkeys, Magic Links & TOTP MFA](/verifik-ja/access/passkeys-magic-links-mfa/) · [Users, Sessions & Webhooks](/verifik-ja/access/users-sessions-webhooks/).

---

## 2026-11 — SmartReports Headless Run API & Puppeteer PDF Engine

API
Country Coverage

- `POST /v2/smart-reports/run`: [Run a Smart Report](/verifik-ja/smart-reports/run-a-smart-report/).
