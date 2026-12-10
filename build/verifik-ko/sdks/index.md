# SDK 및 연동 방법

> 호스팅 웹 리디렉션·Iframe, 셀프 호스팅 REST API, 생체인식 카메라 캡처, SmartAccess OIDC/패스키, Verifik MCP 중 최적의 연동 방식을 선택하세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/sdks/

Verifik은 무거운 전용 SDK에 종속되지 않도록 설계되었습니다. **호스팅 노코드 플로우**, 모든 언어용 **표준 REST API**, **표준 OIDC / WebAuthn**, 또는 **`@verifik/mcp` 기반 AI 에이전트 연동** 중에서 선택하세요.

## 연동 방식 비교

| Integration Method | Best For | Key Docs |
| :--- | :--- | :--- |
| **Hosted Web Redirect / Iframe** | SmartEnroll KYC & SmartAccess login | [SmartEnroll](/verifik-ko/smartenroll/), [SmartAccess](/verifik-ko/smartaccess/) |
| **Self-Hosted REST APIs** | 240+ documented country endpoints (ID, KYB, vehicle, background) plus liveness | [API Reference](/verifik-ko/api-reference/overview/) |
| **Biometrics Web / Mobile Capture** | Face PAD (`iBeta L2`) & Document Liveness | [Biometrics Hub](/verifik-ko/biometrics/), [Document Liveness](/verifik-ko/resources/document-liveness/) |
| **SmartAccess OIDC & Passkeys** | OAuth 2.0 / OIDC, PKCE (`S256`), Passkeys & TOTP | [OIDC & JWKS](/verifik-ko/access/oidc-and-jwks/), [Passkeys & MFA](/verifik-ko/access/passkeys-magic-links-mfa/) |
| **Verifik MCP (`@verifik/mcp`)** | Cursor, Claude Code, VS Code Copilot, Codex | [AI & MCP](/verifik-ko/ai/mcp/), [Agent Skills](/verifik-ko/ai/skills/) |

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

    - [OIDC Provider & ES256 JWKS](/verifik-ko/access/oidc-and-jwks/): Authorization Code + PKCE (S256), rotating ES256 JWKS, and refresh token rotation.

    - [Passkeys, Magic Links & TOTP](/verifik-ko/access/passkeys-magic-links-mfa/): Hardware-backed WebAuthn Passkeys, single-use Magic Links, and RFC 6238 TOTP MFA.

---

## 4. AI Agents & `@verifik/mcp`

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

- [AI & MCP](/verifik-ko/ai/mcp/) · [Agent Skills](/verifik-ko/ai/skills/) · [Smart-Agent API Tokens](https://ai.verifik.co/settings/api-key)
- [`skill.md`](https://docs.verifik.co/skill.md) · [`llms.txt`](https://docs.verifik.co/llms.txt) · [`openapi.json`](https://docs.verifik.co/openapi.json)
