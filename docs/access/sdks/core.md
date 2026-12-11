---
id: core
title: Core SDK (@verifik/access)
description: Zero-dependency TypeScript client for SmartAccess OIDC + PKCE, offline ES256 JWKS, WebAuthn Passkeys, 5-method Step-Up Auth, self-service Sessions, and TOTP MFA
slug: /access/sdks/core
---

# Core SDK (`@verifik/access`)

`@verifik/access` is the zero-dependency TypeScript foundation (`~9.2 KB` minified + gzipped) for Browser, Node.js >= 18, and Edge runtimes. All framework packages (`@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`) build on top of it.

```bash
npm install @verifik/access
```

---

## 1. Client Initialization & Token Storage

Configure `VerifikAccessClient` with your SmartAccess project endpoints and an optional `StorageAdapter`:

```ts
import {
  VerifikAccessClient,
  MemoryTokenStore,
  SessionStorageTokenStore,
} from "@verifik/access";

const access = new VerifikAccessClient({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: "sa_client_YOUR_CLIENT_ID",
  redirectUri: "https://your-app.example.com/callback",
  // Defaults to MemoryTokenStore; SessionStorageTokenStore is SSR-safe
  storage: new MemoryTokenStore(),
});
```

### Configuration (`VerifikAccessClientConfig`)

| Option | Default | Description |
| --- | --- | --- |
| `baseUrl` | `"https://api.verifik.co"` | Verifik API base URL |
| `accessAppUrl` | `"https://access.verifik.co"` | Hosted SmartAccess UI origin (used for `launchStepUp`) |
| `clientId` | — | OAuth 2.0 / OIDC `client_id` |
| `clientSecret` | — | Confidential client secret (server/BFF only; never ship to browsers) |
| `redirectUri` | — | Default OAuth 2.0 callback URL |
| `issuer` | `baseUrl` | Expected OIDC `iss` claim during JWT verification |
| `apiKey` | — | Optional operator JWT for server-side `createChallenge`, `getChallenge`, and `verifyProof` |
| `fetch` | `globalThis.fetch` | Custom `fetch` implementation |
| `storage` | `new MemoryTokenStore()` | Implements `StorageAdapter` (`getItem`, `setItem`, `removeItem`) |
| `storagePrefix` | `"verifik:access:"` | Key prefix inside `storage` |
| `jwksCacheTtlMs` | `300_000` | Cache TTL (ms) for `JwksClient` |
| `crypto` | `globalThis.crypto` | Custom Web Crypto implementation |

### Storage Adapters & Token Helpers

- `MemoryTokenStore` — In-memory `Map` (default; safest against XSS token persistence).
- `SessionStorageTokenStore` — SSR-safe `sessionStorage` wrapper that falls back to memory when `sessionStorage` is unavailable.
- `StorageAdapter` — Interface `{ getItem, setItem, removeItem }` for custom stores.
- `client.getTokens()` / `client.setTokens(tokens)` — Read or overwrite stored `StoredTokenSet` (`{ accessToken, tokenType, expiresAt?, refreshToken?, idToken?, scope? }`).

---

## 2. OIDC + PKCE (`S256`)

```ts
// 1. Generate PKCE S256 authorize URL and persist { state, nonce, codeVerifier }
const { url, state, nonce, codeVerifier } = await access.createAuthorizeUrl({
  scope: "openid profile email offline_access",
});
window.location.assign(url);

// 2. Validate state/nonce, exchange code, verify ES256 id_token, and store tokens
const { tokens, idTokenClaims } = await access.handleCallback(window.location.href);

// 3. Refresh, fetch UserInfo, revoke, or build RP-Initiated Logout URL
const refreshed = await access.refreshTokens();
const userInfo = await access.getUserInfo();
await access.revokeToken(refreshed.refresh_token, "refresh_token");

const logoutUrl = access.buildLogoutUrl({
  idTokenHint: tokens.id_token,
  postLogoutRedirectUri: "https://your-app.example.com/",
});
```

Available OIDC methods on `VerifikAccessClient`:
- `getDiscovery()` — Fetches `/.well-known/openid-configuration`.
- `createAuthorizeUrl(options?)` — Supports `redirectUri`, `scope`, `state`, `nonce`, `codeVerifier`, `prompt`, `loginHint`, `acrValues`, `extraParams`, `saveTransaction`.
- `handleCallback(callbackUrlOrParams, options?)` — Validates `state`, exchanges the authorization code, and verifies `id_token` via JWKS.
- `exchangeCode({ code, codeVerifier, redirectUri?, clientId?, clientSecret? })` — Low-level token exchange.
- `refreshTokens(refreshToken?, options?)` — Rotates tokens (`{ persistTokens?, clientId?, clientSecret? }`).
- `revokeToken(token?, tokenTypeHint?)` — Revokes `"access_token"` or `"refresh_token"`.
- `getUserInfo(accessToken?)` — Calls `/oauth2/userinfo`.
- `buildLogoutUrl(options?)` — Builds `/oauth2/logout` URL (`idTokenHint`, `postLogoutRedirectUri`, `state`).

---

## 3. Offline ES256 JWKS & JWT Verification

Verify OIDC `id_token`s and Step-Up `verifik.step_up+jwt` proof tokens offline using Web Crypto (`ES256` / ECDSA P-256) with automatic JWKS caching and unknown-`kid` refresh:

```ts
import {
  JwksClient,
  verifyJwt,
  verifyIdToken,
  verifyStepUpProofToken,
  computeActionHash,
  decodeJwt,
} from "@verifik/access";

// Via client instance (uses client.jwks and client.issuer automatically)
const idClaims = await access.verifyIdToken(tokens.id_token!);

const stepUpClaims = await access.verifyStepUpProofToken(proofToken, {
  audience: "YOUR_PROJECT_ID",
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  requiredAcr: "aal2",
  allowSandbox: false, // Default fail-closed: rejects sandbox: true proofs with 403 sandbox_proof_rejected
});

// Or standalone without VerifikAccessClient
const jwks = new JwksClient({ jwksUri: "https://api.verifik.co/.well-known/jwks.json" });
const { header, claims } = await verifyJwt(tokens.id_token!, {
  jwksClient: jwks,
  issuer: "https://api.verifik.co",
  audience: "sa_client_YOUR_CLIENT_ID",
});
```

Exported JWT & hashing helpers:
- `JwksClient` (`{ jwksUri, cacheTtlMs?, fetch?, crypto? }`)
- `verifyJwt(token, options)` · `client.verifyJwt(token, options?)`
- `verifyIdToken(idToken, options)` · `client.verifyIdToken(idToken, options?)`
- `verifyStepUpProofToken(proofToken, options)` · `client.verifyStepUpProofToken(proofToken, options?)`
- `decodeJwt(token)` — Unverified header/claims inspection helper (never trust claims without verification).
- `computeActionHash(actionType, actionMetadata?)` — Deterministic canonical SHA-256 `actionHash` matching Verifik's backend Step-Up engine.

---

## 4. WebAuthn Passkeys

```ts
// Feature-detect conditional mediation before calling navigator.credentials.get()
const caps = await access.getPasskeyCapabilities();

const authResult = await access.authenticateWithPasskey({
  projectId: "YOUR_PROJECT_ID",
  email: "alex@example.com",
  mediation: caps.conditionalGet ? "conditional" : "optional",
});

// Self-service Passkey lifecycle (requires signed-in end-user access token)
// Pass stepUpProof (sent in x-step-up-proof header + body) when 403 step_up_required is returned
await access.registerPasskey({ deviceName: "MacBook Pro", stepUpProof });
const { rpId, userId, credentials } = await access.listPasskeys();
await access.renamePasskey(credentials[0]._id, "Work Laptop");
await access.deletePasskey(credentials[0]._id, { stepUpProof });
```

- `getPasskeyCapabilities()` wraps `PublicKeyCredential.getClientCapabilities()` safely and returns capability flags such as `conditionalGet`.
- On `404` assertion failures, `authenticateWithPasskey()` calls `safeSignalUnknownCredential(serverRpId, credentialId)` so browsers/password managers prune stale passkeys.
- Low-level WebAuthn helpers also exported: `parseRequestOptionsFromJSON`, `parseCreationOptionsFromJSON`, `serializeCredential`, `safeSignalAllAcceptedCredentials`, `safeSignalUnknownCredential`.

---

## 5. 5-Method Step-Up Auth & `launchStepUp`

Supports all 5 verification methods (`"totp"`, `"passkey"`, `"face_liveness"`, `"human_id"`, `"kyc"`):

```ts
// 1. Operator backend creates an action-bound challenge (requires operator apiKey / token)
const challenge = await access.createChallenge({
  projectId: "YOUR_PROJECT_ID",
  authUserId: "AUTH_USER_ID",
  actionType: "wire_transfer",
  actionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  returnUrl: "https://your-app.example.com/smart-access-callback",
});

// 2. Option A: Hosted popup/redirect UI (validates postMessage via validateOrigin)
const { proofToken } = await access.launchStepUp({
  challengeId: challenge.challengeId,
  mode: "popup",
});

// 2. Option B: Direct API completion (end-user JWT)
const inspected = await access.inspectChallenge(challenge.challengeId);
const passkeyOpts = await access.getPasskeyOptions(challenge.challengeId);
await access.completeChallenge(challenge.challengeId, { method: "totp", code: "123456" });
await access.completeChallenge(challenge.challengeId, { method: "face_liveness", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "human_id", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "kyc", documentNumber: "10000001" });

// 3. Operator backend verifies proof server-side (or offline via verifyStepUpProofToken)
const verified = await access.verifyProof({
  proofToken,
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  allowSandbox: false, // Default fail-closed; pass true only in explicit demo/test backends
});

// 4. End-user self-service Step-Up challenge (POST /v3/auth/step-up/self)
const selfChallenge = await access.createSelfChallenge("account.passkey.register");
const selfResult = await access.launchStepUp({ challengeId: selfChallenge.challengeId, mode: "popup" });
await access.registerPasskey({ deviceName: "Work Key", stepUpProof: selfResult.proofToken });
```

- `createSelfChallenge(actionType, options?, accessToken?)` — Calls `POST /v3/auth/step-up/self` for end-user self-service actions (`"account.sessions.revoke_all"`, `"account.passkey.register"`, `"account.passkey.delete"`).
- `getChallenge(challengeId, operatorToken?)` — Polls challenge status (`pending`, `completed`, `expired`) and `sandbox?: boolean`.
- **Fail-Closed Sandbox Guard (`allowSandbox`):** `verifyStepUpProofToken` and `verifyProof` default to `allowSandbox: false` and reject `sandbox: true` proofs with `VerifikAccessError(403, "sandbox_proof_rejected")`. `StepUpChallengeSummary`, `StepUpInspectResponse`, `StepUpCompleteResponse`, `VerifyStepUpProofResponse`, and `LaunchStepUpResult` all surface `sandbox?: boolean`.
- **HumanID Biometric Rule:** For `"human_id"`, bare `humanIdToken` payloads without a live selfie (`image` / `faceBase64` / `selfie`) are rejected (`400:humanid_proof_requires_biometric`).
- See [Step-Up Verification Methods](/access/step-up-methods) for every completion payload and error code.

---

## 6. Self-Service Sessions & TOTP MFA

Requires a signed-in end-user token (either stored in `client` or passed as the trailing `accessToken` argument):

### Sessions

- `listSessions(query?, accessToken?)` — Lists caller's `AuthSessionRecord`s (`{ status?, page?, limit?, sort? }`).
- `revokeSession(sessionId, reason?, accessToken?)` — Revokes one active session.
- `revokeAllSessions(options?, accessToken?)` — Revokes active sessions (`{ excludeCurrent?, excludeSessionId?, reason?, stepUpProof? }`; sends `stepUpProof` via `x-step-up-proof` header and body).

### TOTP MFA

- `getMfaStatus(accessToken?)` — Returns `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }`.
- `enrollTotp(accessToken?)` — Returns `{ factorId, secret, otpauthUri, issuer, accountName }`.
- `confirmTotp(code, accessToken?)` — Confirms enrollment, upgrades session to `aal2`, and returns `10` one-time `recoveryCodes`.
- `verifyTotp(code, accessToken?)` — Verifies a 6-digit TOTP code or 8-character recovery code.
- `disableTotp(code, accessToken?)` — Disables TOTP (blocked if `mfaPolicy === "required"`).
- `regenerateRecoveryCodes(code, accessToken?)` — Issues 10 fresh recovery codes.

---

## 7. Origin Safety, Errors & Base64URL Utilities

- **`VerifikAccessError`:** Typed `Error` subclass with `status: number`, `code: string`, `message: string`, optional `actionType?: string` (populated on `403:step_up_required` responses), and optional `details?: unknown`.
- **Origin & Redirect Safety:**
  - `validateOrigin(candidate, allowedOrigins)` — Strictly compares `string`, `URL`, or `MessageEvent` origins against trusted origins without substring/prefix spoofing or opaque `"null"` origins.
  - `normalizeOrigin(input)` — Extracts a normalized `http:` / `https:` origin string or `null`.
  - `isSafeRedirectUrl(candidate, allowedOrigins?)` — Allows safe relative `/` paths (not `//` or `/\`) or URLs matching `allowedOrigins`.
- **Base64URL Helpers:** `toBase64Url`, `fromBase64Url`, `isUnpaddedBase64Url`, `randomBase64Url`, `sha256Base64Url`.
