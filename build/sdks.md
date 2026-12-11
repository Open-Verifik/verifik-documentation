# SDKs & Integration Methods

> Choose the right way to integrate Verifik—Hosted Web Redirect & Iframe flows, Self-Hosted REST APIs, Biometrics capture patterns, SmartAccess OIDC/Passkeys, or Verifik MCP.
> Canonical docs: https://docs.verifik.co/sdks/

Verifik is engineered so you never get locked into a bloated proprietary SDK. Choose between **hosted no-code flows**, **standard REST APIs** across any language, **standards-based OIDC / WebAuthn**, or **native AI agent integration via `@verifik/mcp`**.

## Integration Comparison Matrix

| Integration Method | Best For | Effort | Frontend Required | Key Docs |
| :--- | :--- | :--- | :--- | :--- |
| **Hosted Web Redirect / Iframe** | Fastest KYC/KYB onboarding (`SmartEnroll`) & passwordless login (`SmartAccess`) | Minutes | Redirect link or `<iframe>` | [SmartEnroll](/smartenroll/), [SmartAccess](/smartaccess/) |
| **Self-Hosted REST APIs** | Full UX control over 240+ documented country endpoints (ID, KYB, vehicle, background) plus liveness | Hours | Custom or backend-only | [API Reference](/api-reference/overview/) |
| **Biometrics Web / Mobile Capture** | Custom camera capture for Face PAD (`iBeta L2`) & Document Liveness | 1–2 days | WebRTC / iOS / Android camera | [Face Image Requirements](/biometrics/face-image-requirements/), [Document Liveness](/resources/document-liveness/) |
| **SmartAccess OIDC & Passkeys** | Drop-in auth with standard OAuth 2.0 / OIDC, PKCE (`S256`), Passkeys & TOTP | Hours | Any OIDC client library or `@verifik/access*` | [SmartAccess SDKs](/access/sdks/), [OIDC & JWKS](/access/oidc-and-jwks/) |
| **Verifik MCP (`@verifik/mcp`)** | Autonomous discovery & integration in Cursor, Claude Code, VS Code, Codex | 2 minutes | None (Agent-driven) | [AI & MCP](/ai/mcp/), [Agent Skills](/ai/skills/) |

---

## 1. Hosted Web Flows (Redirect & Iframe)

Launch a complete verification or authentication journey without building camera overlays, OTP retry logic, or document cropping UI.

- **SmartEnroll** handles signup forms, email/SMS/WhatsApp OTP, ID scanning, Document Liveness, Face Liveness, and registry checks, then redirects back to your `redirectUrl` and fires signed webhooks to your backend.
- **SmartAccess** delivers hosted passwordless authentication with Passkeys, Magic Links, TOTP MFA, and action-bound Step-Up Auth.
- **Open-Source Hosted Web SDK**: All hosted `access.verifik.co` flows are powered by [`Open-Verifik/web-sdk`](https://github.com/Open-Verifik/web-sdk) (10-language UI with camera capture, WebAuthn, and PDF417 barcode scanning).
- **Companion APIs** let you pre-create sessions and inspect verification results server-side: see [SmartEnroll API Companion](/smartenroll/api-companion/).

| Hosted Flow (`access.verifik.co`) | URL Pattern | Use Case |
| :--- | :--- | :--- |
| **SmartAccess Sign-In** | `https://access.verifik.co/sign-in/{projectId}` | Passwordless OTP, Passkeys, Magic Links, TOTP MFA, OIDC |
| **SmartEnroll (KYC v2)** | `https://access.verifik.co/verify/{projectId}` | End-user identity onboarding (form, OCR, Document Liveness, Face Liveness) |
| **Session Handoff / Resume** | `https://access.verifik.co/s/{code}` | Short-code continuation link for resumable enrollments |
| **Action-Bound Step-Up Auth** | `https://access.verifik.co/step-up/{challengeId}` | Fail-closed AAL2 challenge (Passkey, TOTP, Face Liveness, HumanID, KYC) returning ES256 JWKS proofs |
| **Hosted Security Portal** | `https://access.verifik.co/account/security` | End-user self-service Passkeys, active sessions, and TOTP MFA |
| **Business Verification (KYB)** | `https://access.verifik.co/verify-business` · `/k/{code}` | Corporate dossier, documents, and legal representative KYC |
| **SmartLink v3** | `https://access.verifik.co/l/{code}` | Shareable one-click hosted verification link |

```html
<!-- Embed a hosted SmartEnroll v2 (verify) or SmartAccess (sign-in) flow with camera & Passkey permissions -->
<iframe
  src="https://access.verifik.co/verify/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Verifik Verification Flow"
></iframe>
```

> **INFO: Keep tokens server-side**
Hosted project URLs use public project identifiers. Never expose your `VERIFIK_TOKEN` or `VERIFIK_API_TOKEN` JWT in browser JavaScript or mobile app binaries.

---

## 2. Self-Hosted REST APIs

All Verifik endpoints live under `https://api.verifik.co` (`/v2/...` and `/v3/...`) and authenticate with a standard `Authorization: Bearer ` header. Use the native HTTP client in your stack—no heavy wrapper library required.

#### Node.js (fetch)

```javascript
export async function verifikGet(path, params = {}) {
  const url = new URL(path, "https://api.verifik.co");
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }

  const res = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    signal: AbortSignal.timeout(25_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Verifik ${res.status}: ${err.code || "ERROR"} - ${err.message || res.statusText}`);
  }
  return res.json();
}

// Example: Colombia Cédula verification
const person = await verifikGet("/v2/co/cedula", {
  documentType: "CC",
  documentNumber: "123456789",
});
```

#### Python (requests)

```python
import os
import requests

SESSION = requests.Session()
SESSION.headers.update({
    "Accept": "application/json",
    "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
})

def verifik_get(path: str, params: dict) -> dict:
    resp = SESSION.get(f"https://api.verifik.co{path}", params=params, timeout=25)
    resp.raise_for_status()
    return resp.json()

person = verifik_get("/v2/co/cedula", {"documentType": "CC", "documentNumber": "123456789"})
```

#### Go (net/http)

```go
req, err := http.NewRequest("GET", "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789", nil)
if err != nil {
	return err
}
req.Header.Set("Accept", "application/json")
req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))

client := &http.Client{Timeout: 25 * time.Second}
resp, err := client.Do(req)
```

#### PHP (cURL)

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789");
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 25,
    CURLOPT_HTTPHEADER => [
        "Accept: application/json",
        "Authorization: Bearer " . getenv("VERIFIK_TOKEN"),
    ],
]);
$result = json_decode(curl_exec($ch), true);
curl_close($ch);
```

---

## 3. Biometrics Web & Mobile Capture Patterns

When building a custom camera UI on Web (WebRTC `getUserMedia`), iOS (`AVFoundation`), or Android (`CameraX`) to feed Verifik's biometric and document anti-spoofing APIs:

### Face Liveness & Comparison (`POST /v2/face-recognition/liveness`)
- **Single-frame iBeta Level 2 PAD**—no awkward head-turn or blink challenges required.
- Capture a well-lit portrait with a face bounding box of at least **`224×224` px**, at least **`25` px** border padding, **`≥ 80` px** inter-pupillary distance, and **`±30°`** max pitch/yaw.
- Pass `os: "IOS" | "ANDROID" | "DESKTOP"` accurately so quality thresholds match the capture platform.
- Review rejection reason codes and user guidance in [Face Image Requirements](/biometrics/face-image-requirements/).

### Document Liveness (`POST /v2/document-liveness`)
- Capture the full ID card on a matte, high-contrast surface without harsh flash glare.
- Send raw Base64, `data:image/...;base64,...`, or an allowlisted Verifik HTTPS URL (`JPEG`, `PNG`, `WebP`, `HEIC`, max **`8 MB`**).
- Tune independent `SOFT` / `REGULAR` / `HARD` calibrations per check—test interactively in the [Document Liveness Simulator](/demos/).

---

## 4. SmartAccess SDKs & Standards-Based Auth (OIDC & Passkeys)

Use our official zero-dependency SDKs (`@verifik/access`, `@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`) or plug in any standard OIDC library (`next-auth`, `openid-client`, `passport-openidconnect`, `AppAuth` for iOS/Android):

- **Official npm packages**:
  - [`@verifik/access`](/access/sdks/core/) — Zero-dependency Core TypeScript SDK (~9.2 KB gzipped; Browser, Node.js 18+, Edge)
  - [`@verifik/access-react`](/access/sdks/react/) — React 18+/19+ Context, Hooks, `SignInButton`, and `StepUpGuard`
  - [`@verifik/access-nextjs`](/access/sdks/nextjs/) — Next.js App Router BFF Route Handlers, Edge Middleware, and `__Host-` AES-GCM sealed cookies
  - [`@verifik/access-angular`](/access/sdks/angular/) — Angular 17+ Standalone Provider, Signals, Functional Guards, and Origin-Restricted Interceptor
  - See the full **[SmartAccess SDKs Overview](/access/sdks/)**
- **Discovery endpoint**: `/.well-known/openid-configuration`
- **Public signing keys**: `/.well-known/jwks.json`
- **Security**: Authorization Code + PKCE (`S256`), refresh token rotation with reuse detection, FIDO2/WebAuthn Passkeys (`acr: "aal2"`), 5-factor Step-Up Auth, [hosted `/account/security` portal](/access/security-portal/), and HMAC-SHA256 signed `auth.*` webhooks.

    - [OIDC Provider & ES256 JWKS](/access/oidc-and-jwks/): Configure Authorization Code + PKCE, verify ID tokens with rotating JWKS, and rotate refresh tokens safely.

    - [Passkeys, Magic Links & TOTP](/access/passkeys-magic-links-mfa/): Add hardware-backed WebAuthn Passkeys, single-use magic links, and RFC 6238 authenticator MFA.

---

## 5. AI Agents & `@verifik/mcp`

Equip Cursor, Claude Code, VS Code Copilot, or OpenAI Codex with live, schema-accurate Verifik tools via our official MCP server and npm package:

#### Hosted MCP (HTTP)

```bash
# Claude Code — Streamable HTTP transport
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Local CLI (@verifik/mcp)

```bash
# Local stdio transport via npx
VERIFIK_API_TOKEN="YOUR_TOKEN" npx -y @verifik/mcp
```

- **Full MCP Guide**: [AI & MCP Setup](/ai/mcp/)
- **Modular Agent Skills**: [Agent Skills](/ai/skills/) · [Raw `skill.md` ↗](/skill.md)
- **Machine-Readable Docs**: [`llms.txt` ↗](/llms.txt) · [`openapi.json` ↗](/openapi.json)
