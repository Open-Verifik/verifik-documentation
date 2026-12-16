# Auth Users, Sessions & Signed Webhooks

> Manage unified SmartAccess end-user identities, server-side and self-service AuthSessions, end-user token boundary scoping, GDPR erasure, and HMAC-SHA256 signed auth.* webhooks
> Canonical docs: https://docs.verifik.co/access/users-sessions-webhooks/

SmartAccess maintains a unified, per-project **`AuthUser`** directory, server-side **`AuthSession`** lifecycle tracking (with both operator management and end-user self-service), strict **end-user token boundary isolation**, and **HMAC-SHA256 signed `auth.*` webhooks** for real-time backend synchronization.

---

## 1. Unified Auth Users Directory (`/v3/auth/users`)

Every successful SmartAccess authentication (Email OTP, Phone OTP, Magic Link, Passkey, Face Liveness, or HumanID) automatically creates or updates an `AuthUser` record keyed to the project and links its verified `identities`.

All endpoints below require an operator JWT (`Authorization: Bearer `) with `smartAccess` permissions.

| Endpoint | Method | Description |
| --- | --- | --- |
| `/v3/auth/users` | `GET` | Paginated directory (`project`, `search`, `status=active\|blocked\|all`, `page`, `perPage`, `sort`) |
| `/v3/auth/users/:id` | `GET` | Detailed user profile including `identities`, `mfaEnabled`, `activeSessionCount`, and `recentSessions` |
| `/v3/auth/users/:id/block` | `POST` | Block a user (`{ "reason": "fraud_check" }`), immediately revoking all active `AuthSession`s and pending magic links |
| `/v3/auth/users/:id/unblock` | `POST` | Restore a blocked user to `active` |
| `/v3/auth/users/:id` | `DELETE` | **GDPR Erase** — permanently deletes the `AuthUser`, all `AuthSession`s, `PasskeyCredential`s, `MfaFactor`s, and pending `MagicLinkToken`s |

---

## 2. Server-Side Session Engine (`/v3/auth/sessions`)

Configure per-project session policies on `ProjectFlow.sessionSettings`:

| Setting | Default | Range | Description |
| --- | --- | --- | --- |
| `accessTokenTtlSeconds` | `900` (15 min) | `60`–`86400` | Lifetime of issued access JWTs |
| `sessionTtlSeconds` | `86400` (24 hr) | `300`–`2592000` | Absolute server-side session lifetime |
| `idleTimeoutSeconds` | `0` (disabled) | `0`–`86400` | Sliding inactivity timeout |
| `maxActiveSessions` | `10` | `1`–`100` | Maximum concurrent active sessions per user (oldest evicted automatically) |
| `singleSessionOnly` | `false` | boolean | Revokes all existing sessions whenever the user signs in on a new device |

### Session Management Endpoints (Operator & End-User Self-Service)

| Endpoint | Method | Auth | Description |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | Operator JWT or End-user JWT | List sessions (`status=active\|revoked\|expired\|all`, `page`, `perPage`). Operator tokens may filter by `project` / `authUser`; end-user tokens are strictly pinned to their own `{ authUser, project }` and return `isCurrent: true` on the active session |
| `/v3/auth/sessions/:id/revoke` | `POST` | Operator JWT or End-user JWT | Immediately revoke a single session (`{ "reason": "user_revoked" }`). End-user calls fail closed (`404:not_found`) for sessions belonging to any other user or project |
| `/v3/auth/sessions/revoke-all` | `POST` | Operator JWT or End-user JWT | Bulk revoke active sessions. Operators pass `{ "authUser": "..." }` or `{ "project": "..." }`; end users revoke only their own active sessions and can keep the caller session active with `{ "excludeCurrent": true }` (default `true`, optional `excludeSessionId`). Self-service calls may require `stepUpProof` / `x-step-up-proof` (`403:step_up_required` with `action_type: "account.sessions.revoke_all"`, `409:step_up_proof_replayed`, `401:session_invalid`) |

### End-User Self-Service Portal & Token Boundary

End users can inspect active sessions, manage passkeys, and configure TOTP MFA in the hosted `/account/security` portal or via self-service `/v3/auth/sessions*` and `/v3/auth/passkeys*` APIs (isolated by an explicit default-deny end-user route allowlist). When a mutation returns `403:step_up_required` (`action_type`: `account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`), clients initiate verification via `POST /v3/auth/step-up/self` and retry with `x-step-up-proof` or `stepUpProof` (with single-proof `register/options` + `register/verify` binding and `409:last_factor_cannot_be_removed` protection). See **[Hosted Security Portal & Self-Service APIs](/access/security-portal)** for self-service endpoints, tenant/subject pinning, and the full end-user token boundary allowlist.

---

## 3. HMAC-SHA256 Signed `auth.*` Webhooks

When your SmartAccess `ProjectFlow` links a Webhook and has a signing secret configured, Verifik emits standardized, signed JSON events over HTTPS (protected against SSRF) on every auth lifecycle action.

### Webhook Signing Endpoints (Operator)

| Endpoint | Method | Description |
| --- | --- | --- |
| `/v3/auth/webhooks/:projectFlowId/signing` | `GET` | View webhook URL, signing secret preview (`whsec_••••xxxx`), and available `auth.*` event types |
| `/v3/auth/webhooks/:projectFlowId/signing/rotate` | `POST` | Generate or rotate the `whsec_...` signing secret (plaintext shown once; stored AES-256-GCM encrypted at rest) |
| `/v3/auth/webhooks/:projectFlowId/test` | `POST` | Send a signed `auth.webhook.test` delivery to the linked webhook URL and return delivery status |

### Event Catalog

Click any `auth.*` event below to inspect its exact signed JSON envelope, HTTP headers, field reference, and handler snippets:

| Event Type | When It Fires | Reference (.md) |
| --- | --- | --- |
| `auth.login.succeeded` | Fired whenever an end user completes SmartAccess authentication and a server-side `AuthSession` + access JWT are issued. | [auth.login.succeeded](https://docs.verifik.co/resources/webhooks/events/auth-login-succeeded.md) |
| `auth.session.revoked` | Fired when a single `AuthSession` or all active sessions for a user are revoked by the user or an operator. | [auth.session.revoked](https://docs.verifik.co/resources/webhooks/events/auth-session-revoked.md) |
| `auth.user.blocked` | Fired when an operator blocks an `AuthUser`, immediately revoking all active sessions and pending magic links. | [auth.user.blocked](https://docs.verifik.co/resources/webhooks/events/auth-user-blocked.md) |
| `auth.user.unblocked` | Fired when an operator restores a previously blocked `AuthUser` back to `active` status. | [auth.user.unblocked](https://docs.verifik.co/resources/webhooks/events/auth-user-unblocked.md) |
| `auth.user.erased` | Terminal compliance event fired when an operator permanently erases an `AuthUser` along with all sessions, passkeys, MFA factors, and tokens. | [auth.user.erased](https://docs.verifik.co/resources/webhooks/events/auth-user-erased.md) |
| `auth.passkey.registered` | Fired when an end user registers a new FIDO2 / WebAuthn passkey credential on their SmartAccess account. | [auth.passkey.registered](https://docs.verifik.co/resources/webhooks/events/auth-passkey-registered.md) |
| `auth.passkey.revoked` | Fired when a FIDO2 passkey credential is deleted or revoked by the user or an operator. | [auth.passkey.revoked](https://docs.verifik.co/resources/webhooks/events/auth-passkey-revoked.md) |
| `auth.mfa.enrolled` | Fired when an end user confirms enrollment of a TOTP authenticator app for multi-factor authentication. | [auth.mfa.enrolled](https://docs.verifik.co/resources/webhooks/events/auth-mfa-enrolled.md) |
| `auth.mfa.reset` | Fired when an operator resets a user's enrolled MFA factors (for example during verified account recovery). | [auth.mfa.reset](https://docs.verifik.co/resources/webhooks/events/auth-mfa-reset.md) |
| `auth.account_locked` | Fired when SmartAccess Risk Shield or repeated failed OTP attempts temporarily lock an account. | [auth.account_locked](https://docs.verifik.co/resources/webhooks/events/auth-account-locked.md) |
| `auth.new_device` | Fired when a successful login is detected from a previously unseen device fingerprint or user agent. | [auth.new_device](https://docs.verifik.co/resources/webhooks/events/auth-new-device.md) |
| `auth.step_up_completed` | Fired when an end user completes an action-bound AAL2 Step-Up authentication challenge (includes `sandbox: true \| false`). | [auth.step_up_completed](https://docs.verifik.co/resources/webhooks/events/auth-step-up-completed.md) |
| `auth.webhook.test` | Synthetic signed event dispatched by `POST /v3/auth/webhooks/:projectFlowId/test` to verify HMAC-SHA256 verification and connectivity. | [auth.webhook.test](https://docs.verifik.co/resources/webhooks/events/auth-webhook-test.md) |

### Request Headers & Payload Envelope

Every delivery includes:

```http
POST https://your-backend.example.com/webhooks/verifik
Content-Type: application/json
X-Verifik-Event: auth.login.succeeded
X-Verifik-Delivery: evt_4f9b0c2e8a1d7c6b5e4a3f21
X-Verifik-Timestamp: 1796070000
X-Verifik-Signature: t=1796070000,v1=9e8f...64_hex_chars...
```

```json
{
  "id": "evt_4f9b0c2e8a1d7c6b5e4a3f21",
  "type": "auth.login.succeeded",
  "created": 1796070000,
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "data": {
    "authUserId": "USER_ID",
    "sessionId": "SESSION_ID",
    "email": "alex@example.com",
    "method": "magicLink",
    "amr": ["ema", "mlk"],
    "acr": "aal1",
    "mfaPending": false
  }
}
```

### Signature Verification (Node.js)

Always verify `X-Verifik-Signature` against the **exact raw request body bytes** (before JSON parsing) and reject timestamps older than 5 minutes (`300` seconds) to prevent replay attacks:

```js
import crypto from "crypto";

export function verifyVerifikWebhook(rawBody, signatureHeader, signingSecret, toleranceSeconds = 300) {
  if (!signatureHeader || !signingSecret) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const idx = segment.indexOf("=");
      return [segment.slice(0, idx).trim(), segment.slice(idx + 1).trim()];
    })
  );

  const timestamp = Number(parts.t);
  if (!Number.isFinite(timestamp) || Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSeconds) {
    return false;
  }

  const expected = crypto
    .createHmac("sha256", signingSecret)
    .update(`${timestamp}.${rawBody}`, "utf8")
    .digest("hex");

  const actualBuf = Buffer.from(parts.v1 || "", "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  return actualBuf.length === expectedBuf.length && crypto.timingSafeEqual(actualBuf, expectedBuf);
}
```

### Signature Verification (Python)

```python
import hashlib
import hmac
import time

def verify_verifik_webhook(
    raw_body: bytes,
    signature_header: str,
    signing_secret: str,
    tolerance_seconds: int = 300,
) -> bool:
    if not signature_header or not signing_secret:
        return False

    parts = {}
    for segment in signature_header.split(","):
        if "=" in segment:
            k, v = segment.split("=", 1)
            parts[k.strip()] = v.strip()

    try:
        timestamp = int(parts.get("t", "0"))
    except ValueError:
        return False

    if abs(int(time.time()) - timestamp) > tolerance_seconds:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(
        signing_secret.encode("utf-8"),
        signed_payload,
        hashlib.sha256,
    ).hexdigest()

    return hmac.compare_digest(parts.get("v1", ""), expected)
```
