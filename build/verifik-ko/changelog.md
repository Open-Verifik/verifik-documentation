# API 및 MCP 변경 로그

> Verifik API, 문서 진위 검증, 생체인식, SmartReports, SmartAccess OIDC/패스키, Verifik MCP 및 국가별 커버리지 릴리스 타임라인입니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/changelog/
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

# API 및 MCP 변경 로그

Verifik 플랫폼 전반에 배포된 신규 검증 엔드포인트, 생체 위변조 방지 업그레이드, SmartReports 오케스트레이션 및 AI 에이전트 도구를 확인하세요.

날짜는 각 페이지가 이 문서에 처음 게시된 시점을 기준으로 합니다.

---

## 2026-12 — Agent-Native Docs, Skills, 7-Locale Workbench & Calibration Lab

MCP
Document Liveness
API

- **Agent-Native Docs**: [`skill.md`](https://docs.verifik.co/skill.md), [`llms.txt`](https://docs.verifik.co/llms.txt), [`openapi.json`](https://docs.verifik.co/openapi.json), [Agent Skills](/verifik-ko/ai/skills/).
- **Biometrics, HumanID, Document Liveness & OCR Hub**: [Biometrics Hub](/verifik-ko/biometrics/) + full CRUD APIs.
- **Interactive Calibration Lab**: [Demos & Simulators](/verifik-ko/demos/).
- **SmartCheck Coverage**: [SmartCheck](/verifik-ko/smartcheck/).

---

## 2026-12 — Document Liveness v2 & AI Forensic Report

Document Liveness
Biometrics
API

- `POST /v2/document-liveness`, documented since November 2025 (Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation): [Create a Document Liveness Validation](/verifik-ko/resources/create-a-document-liveness/).
- `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`) calibrations + optional `includeForensicReport` (no separate charge). If Verifik can't query the main source (`4xx`/`503`/timeout), the credits are returned ($0); once the check is requested, the credits are charged.

---

## 2026-12 — Verifik Public MCP Server (`mcp.verifik.co`) & `@verifik/mcp`

MCP
API

- Hosted Streamable HTTP (`https://mcp.verifik.co/mcp`) & local stdio (`npx -y @verifik/mcp`): [AI & MCP](/verifik-ko/ai/mcp/).

---

## 2026-11 — SmartAccess OIDC Provider, FIDO2 Passkeys & TOTP MFA

API
Biometrics

- [OIDC & JWKS](/verifik-ko/access/oidc-and-jwks/) · [Passkeys, Magic Links & TOTP MFA](/verifik-ko/access/passkeys-magic-links-mfa/) · [Users, Sessions & Webhooks](/verifik-ko/access/users-sessions-webhooks/).

---

## 2026-11 — SmartReports Headless Run API & Puppeteer PDF Engine

API
Country Coverage

- `POST /v2/smart-reports/run`: [Run a Smart Report](/verifik-ko/smart-reports/run-a-smart-report/).
