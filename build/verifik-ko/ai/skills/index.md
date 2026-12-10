# 에이전트 스킬 및 머신 리더블 문서

> docs.verifik.co/skill.md, 도메인별 모듈 스킬, llms.txt, 원본 .md 미러 및 OpenAPI 3.1로 Claude Code, Cursor, Codex, Antigravity가 Verifik API와 MCP 안전 규칙을 즉시 활용하도록 설정하세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/ai/skills/

Verifik은 코딩 에이전트(Claude Code, Cursor, Codex, VS Code Copilot, Windsurf, Perplexity, Antigravity)가 엔드포인트를 탐색하고 정확한 스키마와 과금/개인정보 보호 규칙을 준수하며 한 번에 프로덕션 코드를 작성할 수 있도록 완전한 **에이전트 네이티브 문서 계층**을 제공합니다.

## 표준 루트 스킬 (`skill.md`)

```text
https://docs.verifik.co/skill.md
```

### 원라인 에이전트 온보딩 프롬프트

## 모듈형 도메인 스킬

    - [verifik-kyc-smartenroll.md](https://docs.verifik.co/skills/verifik-kyc-smartenroll.md): App Registrations, resumable continuation links, webhooks, and GDPR/Habeas Data erasure.

    - [verifik-kyb-business.md](https://docs.verifik.co/skills/verifik-kyb-business.md): Colombia RUES v3, Mexico SAT/RFC, Brazil CNPJ, Peru SUNAT, Chile SII, UK Companies House, EU VIES, and OFAC.

    - [verifik-document-liveness.md](https://docs.verifik.co/skills/verifik-document-liveness.md): Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation, SOFT/REGULAR/HARD calibrations, and optional AI forensic reports.

    - [verifik-biometrics-liveness.md](https://docs.verifik.co/skills/verifik-biometrics-liveness.md): Passive face liveness, 1:1 compare, compare-with-liveness, 1:N face search, collections, persons, and ZK HumanID.

    - [verifik-smartaccess-auth.md](https://docs.verifik.co/skills/verifik-smartaccess-auth.md): Passwordless OTP, Passkeys, Magic Links, TOTP MFA, OIDC/JWKS, and action-bound Step-Up Authentication.

    - [verifik-smartreports-batch.md](https://docs.verifik.co/skills/verifik-smartreports-batch.md): Chained SmartBatch presets, async.verifik.co queue gateway, and scored HTML/PDF SmartReports.

    - [verifik-mcp.md](https://docs.verifik.co/skills/verifik-mcp.md): Hosted Streamable HTTP vs local stdio setup, read-only & country filters, and free-discovery safety rules.

## 에이전트에 스킬 설치하기

#### Claude Code

```bash
mkdir -p .claude/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .claude/skills/verifik/SKILL.md
```

#### Cursor

```bash
mkdir -p .cursor/rules
curl -fsSL https://docs.verifik.co/skill.md -o .cursor/rules/verifik.mdc
```

#### Codex

```bash
mkdir -p .agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .agents/skills/verifik/SKILL.md
```

#### Antigravity

```bash
mkdir -p ~/.agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o ~/.agents/skills/verifik/SKILL.md
```

## 머신 리더블 문서 엔드포인트

| Artifact | URL |
| :--- | :--- |
| **Root Agent Skill** | [`https://docs.verifik.co/skill.md`](https://docs.verifik.co/skill.md) |
| **Documentation Index** | [`https://docs.verifik.co/llms.txt`](https://docs.verifik.co/llms.txt) |
| **Complete Core Bundle** | [`https://docs.verifik.co/llms-full.txt`](https://docs.verifik.co/llms-full.txt) |
| **Compact Endpoint Index** | [`https://docs.verifik.co/llms-api.txt`](https://docs.verifik.co/llms-api.txt) |
| **OpenAPI 3.1.0 Spec** | [`https://docs.verifik.co/openapi.json`](https://docs.verifik.co/openapi.json) |

## 다음 단계

- [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key)
- [AI & MCP](/verifik-ko/ai/mcp/)
- [API Reference](/verifik-ko/api-reference/overview/)
- [SmartCheck](/verifik-ko/smartcheck/)
