# SDK 与集成方式

> 按需选择托管 Web 重定向 / Iframe、自托管 REST API、生物识别相机采集模式、SmartAccess OIDC / 通行密钥，或 Verifik MCP。
> Canonical docs: https://docs.verifik.co/verifik-zh/sdks/

Verifik 的架构设计让你无需被臃肿的专有 SDK 锁定。可在 **托管无代码流程**、适用于任意语言的 **标准 REST API**、**标准 OIDC / WebAuthn** 或 **基于 `@verifik/mcp` 的 AI 代理原生集成** 中自由选择。

## 集成方式对比矩阵

| Integration Method | Best For | Key Docs |
| :--- | :--- | :--- |
| **Hosted Web Redirect / Iframe** | SmartEnroll KYC & SmartAccess login | [SmartEnroll](/verifik-zh/smartenroll/), [SmartAccess](/verifik-zh/smartaccess/) |
| **Self-Hosted REST APIs** | 240+ documented country endpoints (ID, KYB, vehicle, background) plus liveness | [API Reference](/verifik-zh/api-reference/overview/) |
| **Biometrics Web / Mobile Capture** | Face PAD (`iBeta L2`) & Document Liveness | [Biometrics Hub](/verifik-zh/biometrics/), [Document Liveness](/verifik-zh/resources/document-liveness/) |
| **SmartAccess OIDC & Passkeys** | OAuth 2.0 / OIDC, PKCE (`S256`), Passkeys & TOTP | [OIDC & JWKS](/verifik-zh/access/oidc-and-jwks/), [Passkeys & MFA](/verifik-zh/access/passkeys-magic-links-mfa/) |
| **Verifik MCP (`@verifik/mcp`)** | Cursor, Claude Code, VS Code Copilot, Codex | [AI & MCP](/verifik-zh/ai/mcp/), [Agent Skills](/verifik-zh/ai/skills/) |

---

## 1. Hosted Web Flows (Redirect & Iframe)

```html
<iframe
  src="https://access.verifik.co/sign-in/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Verifik Verification Flow"
></iframe>
```

---

## 2. Self-Hosted REST APIs (`https://api.verifik.co`)

#### Node.js (fetch)

```javascript
const res = await fetch("https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789", {
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
const data = await res.json();
```

#### Python (requests)

```python
import os, requests
resp = requests.get(
    "https://api.verifik.co/v2/co/cedula",
    params={"documentType": "CC", "documentNumber": "123456789"},
    headers={"Accept": "application/json", "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    timeout=25,
)
print(resp.json())
```

#### Go (net/http)

```go
req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789", nil)
req.Header.Set("Accept", "application/json")
req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
resp, _ := (&http.Client{Timeout: 25 * time.Second}).Do(req)
```

---

## 3. SmartAccess OIDC & Passkeys

    - [OIDC Provider & ES256 JWKS](/verifik-zh/access/oidc-and-jwks/): Authorization Code + PKCE (S256), rotating ES256 JWKS, and refresh token rotation.

    - [Passkeys, Magic Links & TOTP](/verifik-zh/access/passkeys-magic-links-mfa/): Hardware-backed WebAuthn Passkeys, single-use Magic Links, and RFC 6238 TOTP MFA.

---

## 4. AI Agents & `@verifik/mcp`

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

- [AI & MCP](/verifik-zh/ai/mcp/) · [Agent Skills](/verifik-zh/ai/skills/) · [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key)
- [`skill.md`](https://docs.verifik.co/skill.md) · [`llms.txt`](https://docs.verifik.co/llms.txt) · [`openapi.json`](https://docs.verifik.co/openapi.json)
