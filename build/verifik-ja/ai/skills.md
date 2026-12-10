# エージェントスキル & 機械可読ドキュメント

> docs.verifik.co/skill.md、ドメイン別スキル、llms.txt、生 .md ミラー、OpenAPI 3.1 を使って Claude Code、Cursor、Codex、Antigravity に Verifik API と MCP 安全ルールを即座に習得させます。
> Canonical docs: https://docs.verifik.co/verifik-ja/ai/skills/

Verifik は、コーディングエージェント（Claude Code、Cursor、Codex、VS Code Copilot、Windsurf、Perplexity、Antigravity）がエンドポイントを発見し、正確なスキーマと課金・PII 安全ルールを守って本番コードを迅速に記述できる **エージェントネイティブ文書レイヤー** を提供しています。

## 標準ルートスキル (`skill.md`)

```text
https://docs.verifik.co/skill.md
```

### 1 行エージェント オンボーディング プロンプト

## モジュラー ドメインスキル

    - [verifik-kyc-smartenroll.md](https://docs.verifik.co/skills/verifik-kyc-smartenroll.md): App Registrations, resumable continuation links, webhooks, and GDPR/Habeas Data erasure.

    - [verifik-kyb-business.md](https://docs.verifik.co/skills/verifik-kyb-business.md): Colombia RUES v3, Mexico SAT/RFC, Brazil CNPJ, Peru SUNAT, Chile SII, UK Companies House, EU VIES, and OFAC.

    - [verifik-document-liveness.md](https://docs.verifik.co/skills/verifik-document-liveness.md): Screen Replay, Printed Copy, Portrait Substitution, Digital Manipulation, SOFT/REGULAR/HARD calibrations, and optional AI forensic reports.

    - [verifik-biometrics-liveness.md](https://docs.verifik.co/skills/verifik-biometrics-liveness.md): Passive face liveness, 1:1 compare, compare-with-liveness, 1:N face search, collections, persons, and ZK HumanID.

    - [verifik-smartaccess-auth.md](https://docs.verifik.co/skills/verifik-smartaccess-auth.md): Passwordless OTP, Passkeys, Magic Links, TOTP MFA, OIDC/JWKS, and action-bound Step-Up Authentication.

    - [verifik-smartreports-batch.md](https://docs.verifik.co/skills/verifik-smartreports-batch.md): Chained SmartBatch presets, async.verifik.co queue gateway, and scored HTML/PDF SmartReports.

    - [verifik-mcp.md](https://docs.verifik.co/skills/verifik-mcp.md): Hosted Streamable HTTP vs local stdio setup, read-only & country filters, and free-discovery safety rules.

## エージェントへのスキル導入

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

## 機械可読ドキュメント エンドポイント

| Artifact | URL |
| :--- | :--- |
| **Root Agent Skill** | [`https://docs.verifik.co/skill.md`](https://docs.verifik.co/skill.md) |
| **Documentation Index** | [`https://docs.verifik.co/llms.txt`](https://docs.verifik.co/llms.txt) |
| **Complete Core Bundle** | [`https://docs.verifik.co/llms-full.txt`](https://docs.verifik.co/llms-full.txt) |
| **Compact Endpoint Index** | [`https://docs.verifik.co/llms-api.txt`](https://docs.verifik.co/llms-api.txt) |
| **OpenAPI 3.1.0 Spec** | [`https://docs.verifik.co/openapi.json`](https://docs.verifik.co/openapi.json) |

## 次のステップ

- [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key)
- [AI & MCP](/verifik-ja/ai/mcp/)
- [API Reference](/verifik-ja/api-reference/overview/)
- [SmartCheck](/verifik-ja/smartcheck/)
