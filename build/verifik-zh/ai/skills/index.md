# 代理技能与机器可读文档

> 通过 docs.verifik.co/skill.md、模块化领域技能、llms.txt、原始 .md 镜像与 OpenAPI 3.1，让 Claude Code、Cursor、Codex 与 Antigravity 立即掌握 Verifik API 与 MCP 安全规则。
> Canonical docs: https://docs.verifik.co/verifik-zh/ai/skills/

Verifik 提供完整的 **代理原生文档层（Agent-Native Docs）**，帮助编码代理（Claude Code、Cursor、Codex、VS Code Copilot、Windsurf、Perplexity、Antigravity）快速发现接口、检查精确 Schema、遵守计费与隐私规则并一次生成生产级代码。

## 标准根技能 (`skill.md`)

```text
https://docs.verifik.co/skill.md
```

### 一行式代理引导提示词

## 模块化领域技能

    - [verifik-kyc-smartenroll.md](https://docs.verifik.co/skills/verifik-kyc-smartenroll.md): App Registrations, resumable continuation links, webhooks, and GDPR/Habeas Data erasure.

    - [verifik-kyb-business.md](https://docs.verifik.co/skills/verifik-kyb-business.md): Colombia RUES v3, Mexico SAT/RFC, Brazil CNPJ, Peru SUNAT, Chile SII, UK Companies House, EU VIES, and OFAC.

    - [verifik-document-liveness.md](https://docs.verifik.co/skills/verifik-document-liveness.md): Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation, SOFT/REGULAR/HARD calibrations, and optional AI forensic reports.

    - [verifik-biometrics-liveness.md](https://docs.verifik.co/skills/verifik-biometrics-liveness.md): Passive face liveness, 1:1 compare, compare-with-liveness, 1:N face search, collections, persons, and ZK HumanID.

    - [verifik-smartaccess-auth.md](https://docs.verifik.co/skills/verifik-smartaccess-auth.md): Passwordless OTP, Passkeys, Magic Links, TOTP MFA, OIDC/JWKS, and action-bound Step-Up Authentication.

    - [verifik-smartreports-batch.md](https://docs.verifik.co/skills/verifik-smartreports-batch.md): Chained SmartBatch presets, async.verifik.co queue gateway, and scored HTML/PDF SmartReports.

    - [verifik-mcp.md](https://docs.verifik.co/skills/verifik-mcp.md): Hosted Streamable HTTP vs local stdio setup, read-only & country filters, and free-discovery safety rules.

## 在代理中安装技能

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

## 机器可读文档端点

| Artifact | URL |
| :--- | :--- |
| **Root Agent Skill** | [`https://docs.verifik.co/skill.md`](https://docs.verifik.co/skill.md) |
| **Documentation Index** | [`https://docs.verifik.co/llms.txt`](https://docs.verifik.co/llms.txt) |
| **Complete Core Bundle** | [`https://docs.verifik.co/llms-full.txt`](https://docs.verifik.co/llms-full.txt) |
| **Compact Endpoint Index** | [`https://docs.verifik.co/llms-api.txt`](https://docs.verifik.co/llms-api.txt) |
| **OpenAPI 3.1.0 Spec** | [`https://docs.verifik.co/openapi.json`](https://docs.verifik.co/openapi.json) |

## 下一步

- [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key)
- [AI & MCP](/verifik-zh/ai/mcp/)
- [API Reference](/verifik-zh/api-reference/overview/)
- [SmartCheck](/verifik-zh/smartcheck/)
