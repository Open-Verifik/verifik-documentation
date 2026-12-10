# SDK & 統合方法

> ホステッド Web リダイレクト / Iframe、セルフホスト REST API、生体認証カメラキャプチャ、SmartAccess OIDC / パスキー、Verifik MCP から最適な統合方式を選べます。
> Canonical docs: https://docs.verifik.co/verifik-ja/sdks/

Verifik は肥大化した独自 SDK に縛られない設計です。**ホステッド・ノーコードフロー**、あらゆる言語対応の **標準 REST API**、**標準 OIDC / WebAuthn**、または **`@verifik/mcp` による AI エージェント統合** から選択してください。

## 統合方式の比較

| Integration Method | Best For | Key Docs |
| :--- | :--- | :--- |
| **Hosted Web Redirect / Iframe** | SmartEnroll KYC & SmartAccess login | [SmartEnroll](/verifik-ja/smartenroll/), [SmartAccess](/verifik-ja/smartaccess/) |
| **Self-Hosted REST APIs** | 240+ documented country endpoints (ID, KYB, vehicle, background) plus liveness | [API Reference](/verifik-ja/api-reference/overview/) |
| **Biometrics Web / Mobile Capture** | Face PAD (`iBeta L2`) & Document Liveness | [Biometrics Hub](/verifik-ja/biometrics/), [Document Liveness](/verifik-ja/resources/document-liveness/) |
| **SmartAccess OIDC & Passkeys** | OAuth 2.0 / OIDC, PKCE (`S256`), Passkeys & TOTP | [OIDC & JWKS](/verifik-ja/access/oidc-and-jwks/), [Passkeys & MFA](/verifik-ja/access/passkeys-magic-links-mfa/) |
| **Verifik MCP (`@verifik/mcp`)** | Cursor, Claude Code, VS Code Copilot, Codex | [AI & MCP](/verifik-ja/ai/mcp/), [Agent Skills](/verifik-ja/ai/skills/) |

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

    - [OIDC Provider & ES256 JWKS](/verifik-ja/access/oidc-and-jwks/): Authorization Code + PKCE (S256), rotating ES256 JWKS, and refresh token rotation.

    - [Passkeys, Magic Links & TOTP](/verifik-ja/access/passkeys-magic-links-mfa/): Hardware-backed WebAuthn Passkeys, single-use Magic Links, and RFC 6238 TOTP MFA.

---

## 4. AI Agents & `@verifik/mcp`

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

- [AI & MCP](/verifik-ja/ai/mcp/) · [Agent Skills](/verifik-ja/ai/skills/) · [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key)
- [`skill.md`](https://docs.verifik.co/skill.md) · [`llms.txt`](https://docs.verifik.co/llms.txt) · [`openapi.json`](https://docs.verifik.co/openapi.json)
