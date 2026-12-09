---
id: oidc-and-jwks
title: OAuth 2.0 / OIDC & ES256 JWKS
description: Integrate SmartAccess as a standards-compliant OpenID Connect Provider with ES256 asymmetric JWT signing, PKCE S256, and refresh token rotation
slug: /access/oidc-and-jwks
---

# OAuth 2.0 / OIDC & ES256 JWKS

SmartAccess functions as a standards-compliant **OAuth 2.0 / OpenID Connect (OIDC) Provider**, enabling any web, mobile, or backend application (NextAuth, Auth.js, Auth0/Okta federation, Passport, Spring Security, or custom clients) to authenticate users with Verifik and verify asymmetric **ES256** (`P-256`) ID tokens offline via JWKS.

---

## Discovery & Public Keys (JWKS)

Every SmartAccess OIDC integration starts from the standard OpenID discovery document and rotating ES256 JSON Web Key Set:

| Endpoint | Method | Description |
| --- | --- | --- |
| `/.well-known/openid-configuration` | `GET` | Standard OIDC discovery metadata (also available at `/v3/oidc/.well-known/openid-configuration`) |
| `/.well-known/jwks.json` | `GET` | Public EC (`P-256`, `alg: "ES256"`) signing keys (also available at `/v3/oidc/.well-known/jwks.json`) |

```bash
curl -s https://api.verifik.co/.well-known/openid-configuration | jq .
```

### Verifying ID Tokens with JWKS (Node.js)

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifySmartAccessIdToken(idToken, expectedClientId) {
  const { payload } = await jwtVerify(idToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: expectedClientId,
    algorithms: ["ES256"],
  });

  // payload.sub -> AuthUser ID
  // payload.amr -> e.g. ["ema", "otp"] or ["hwk", "uv"]
  // payload.acr -> "aal1" or "aal2"
  return payload;
}
```

---

## Authorization Code Flow with PKCE (`S256`)

PKCE (`code_challenge_method=S256`) is **enforced by default** (`requirePkce: true`) for both public SPAs/mobile apps and confidential server clients.

### 1. Redirect User to `/oauth2/authorize`

```http
GET https://api.verifik.co/oauth2/authorize
  ?response_type=code
  &client_id=sa_client_YOUR_CLIENT_ID
  &redirect_uri=https://yourapp.com/callback
  &scope=openid%20profile%20email%20offline_access
  &state=RANDOM_CSRF_STATE
  &nonce=RANDOM_OIDC_NONCE
  &code_challenge=BASE64URL_SHA256_VERIFIER
  &code_challenge_method=S256
```

SmartAccess redirects the user to the hosted SmartAccess login UI (`access.verifik.co/sign-in/<projectId>?oidc_req=<requestId>`). After the user completes authentication (and any required TOTP MFA or biometric step-up), the login UI completes authorization via:

```http
POST https://api.verifik.co/oauth2/authorize/complete
Authorization: Bearer <END_USER_SESSION_JWT>
Content-Type: application/json
```

```json
{
  "requestId": "OIDC_REQUEST_ID"
}
```

> If `mfaPolicy` is `"required"` or the user has enrolled TOTP MFA and has not yet completed the second factor (`mfaPending: true`), `/oauth2/authorize/complete` rejects with **`403` (`mfa_required`)** until TOTP verification upgrades the session to `acr: "aal2"`.

On success, the browser redirects back to `redirect_uri?code=<AUTH_CODE>&state=<STATE>`.

---

### 2. Exchange Authorization Code for Tokens

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "authorization_code",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "client_secret": "sa_secret_OPTIONAL_FOR_PUBLIC_CLIENTS",
  "code": "AUTHORIZATION_CODE",
  "redirect_uri": "https://yourapp.com/callback",
  "code_verifier": "ORIGINAL_PKCE_CODE_VERIFIER"
}
```

**Response:**

```json
{
  "access_token": "<ES256_ACCESS_JWT>",
  "token_type": "Bearer",
  "expires_in": 900,
  "id_token": "<ES256_ID_JWT>",
  "refresh_token": "<OPAQUE_ROTATING_REFRESH_TOKEN>",
  "scope": "openid profile email offline_access"
}
```

---

### 3. Refresh Tokens & Reuse Detection

When `offline_access` is granted, exchange a refresh token for a fresh token pair:

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "refresh_token",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "refresh_token": "<CURRENT_REFRESH_TOKEN>"
}
```

Every refresh call **rotates** the refresh token and marks the previous token consumed. If a previously rotated refresh token is replayed, SmartAccess automatically **revokes the entire refresh token family and associated `AuthSession`** to contain token theft.

---

## Standard OIDC Supporting Endpoints

| Endpoint | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/oauth2/userinfo` | `GET`, `POST` | `Authorization: Bearer <access_token>` | Returns standard OIDC claims (`sub`, `email`, `email_verified`, `phone_number`, `phone_number_verified`, `name`) scoped to the token |
| `/oauth2/introspect` | `POST` | Client credentials | RFC 7662 token introspection (`{ active, sub, scope, exp, sid, amr, acr }`) |
| `/oauth2/revoke` | `POST` | Client credentials | RFC 7009 token revocation (revokes refresh token family and bound `AuthSession`) |
| `/oauth2/logout` | `GET`, `POST` | `id_token_hint` + `post_logout_redirect_uri` | RP-Initiated Logout — revokes the `AuthSession` and redirects to a registered `postLogoutRedirectUris` entry |

All `/oauth2/*` routes also have `/v3/oauth2/*` aliases.

---

## Operator OAuth Client & JWKS Management

Manage per-project OIDC settings visually in the **SmartAccess Project Detail** page or programmatically using an operator JWT (`smartAccess:read` / `smartAccess:update`):

| Endpoint | Method | Description |
| --- | --- | --- |
| `/v3/oidc/clients/:projectFlowId` | `GET` | Retrieve OIDC configuration (`clientId`, `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, discovery & JWKS URLs) |
| `/v3/oidc/clients/:projectFlowId` | `PUT` | Enable/disable OIDC, update `redirectUris`, `postLogoutRedirectUris`, `allowedScopes`, `requirePkce`, `idTokenTtlSeconds`, `refreshTokenTtlSeconds` |
| `/v3/oidc/clients/:projectFlowId/rotate-secret` | `POST` | Generate or rotate the confidential `client_secret` (returned once; stored SHA-256 hashed at rest) |
| `/v3/oidc/jwks/rotate` | `POST` | Generate a new active ES256 signing key while keeping prior keys published in `/.well-known/jwks.json` during the overlap window |
