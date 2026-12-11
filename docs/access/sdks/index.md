---
id: index
title: SmartAccess SDKs
description: Official zero-dependency TypeScript SDK and framework integrations for SmartAccess OIDC + PKCE, ES256 JWKS, WebAuthn Passkeys, 5-method Step-Up Auth, Sessions, and TOTP MFA
slug: /access/sdks
---

# SmartAccess SDKs (`@verifik/access*`)

Integrate SmartAccess passwordless authentication, FIDO2/WebAuthn Passkeys, action-bound 5-method Step-Up Auth, self-service session management, and RFC 6238 TOTP MFA using our modular npm packages.

## Package Comparison Matrix

| Package | Runtime & Peer Requirements | Core Capabilities | Guide |
| --- | --- | --- | --- |
| [`@verifik/access`](/access/sdks/core) | Browser, Node.js >= 18, Edge (`0` runtime deps) | `VerifikAccessClient`, OIDC + PKCE (`S256`), offline ES256 JWKS, Passkeys + `conditionalGet`, 5-method Step-Up + `launchStepUp`, Sessions, TOTP MFA, `validateOrigin` | [Core SDK →](/access/sdks/core) |
| [`@verifik/access-react`](/access/sdks/react) | React `>= 18.0.0` (18 / 19) | `VerifikAccessProvider`, `useVerifikAuth()`, `useStepUp()`, `usePasskeys()`, `useSessions()`, `SignInButton`, `StepUpGuard` | [React SDK →](/access/sdks/react) |
| [`@verifik/access-nextjs`](/access/sdks/nextjs) | Next.js `>= 14.0.0` App Router & Edge | BFF `createVerifikAuthHandlers`, Edge `createVerifikMiddleware`, `getServerSession`, `requireStepUp`, `__Host-` AES-GCM sealed cookies, CSRF checks | [Next.js SDK →](/access/sdks/nextjs) |
| [`@verifik/access-angular`](/access/sdks/angular) | Angular `>= 17.0.0` Standalone & Signals | `provideVerifikAccess`, `VERIFIK_ACCESS_CONFIG`, signal-based `VerifikAccessService`, `verifikAuthGuard`, `verifikStepUpGuard`, `verifikAuthInterceptor` | [Angular SDK →](/access/sdks/angular) |

---

## Security & Bundle Highlights

- **~9.2 KB Minified + Gzipped Core:** `@verifik/access` ships with **zero runtime dependencies** (`9,194` bytes gzipped ESM bundle), using standard Web Crypto (`crypto.subtle` ECDSA P-256) and `fetch` across Browser, Node.js 18+, and Edge runtimes.
- **Standards-Compliant OIDC + PKCE (`S256`):** Automatic `state`, `nonce`, and `S256` `code_verifier` lifecycle, plus offline **ES256** (`P-256`) JWKS signature verification for `id_token` and `verifik.step_up+jwt` proof tokens.
- **Strict Origin & Redirect Hygiene:** Built-in `validateOrigin` and `isSafeRedirectUrl` prevent `postMessage` origin spoofing and open redirects; `@verifik/access-nextjs` seals sessions in `__Host-` `HttpOnly; SameSite=Lax; Secure` AES-GCM cookies with CSRF `Origin` / `Sec-Fetch-Site` verification; `@verifik/access-angular` attaches Bearer tokens only to relative `/` paths and validated `apiOrigins`.
- **WebAuthn Level 3 + Signal API Ready:** Supports `PublicKeyCredential.getClientCapabilities()` (`conditionalGet`), `parseRequestOptionsFromJSON` / `parseCreationOptionsFromJSON` with Base64URL fallbacks, and automatic `signalUnknownCredential` / `signalAllAcceptedCredentials` password-manager synchronization using server-returned `rpId`.

---

## Install Quickstarts

### Core TypeScript / JavaScript (`@verifik/access`)

```bash
npm install @verifik/access
```

### React (`@verifik/access-react`)

```bash
npm install @verifik/access @verifik/access-react
```

### Next.js App Router & Edge (`@verifik/access-nextjs`)

```bash
npm install @verifik/access @verifik/access-nextjs
```

### Angular 17+ Standalone (`@verifik/access-angular`)

```bash
npm install @verifik/access @verifik/access-angular
```

---

## Choose Your SDK Guide

- **[Core SDK (`@verifik/access`)](/access/sdks/core)** — Client initialization, OIDC + PKCE (`S256`), offline ES256 JWKS, Passkeys, 5-method Step-Up Auth, self-service Sessions & TOTP MFA, `validateOrigin`, `VerifikAccessError`, and `StorageAdapter` stores.
- **[React SDK (`@verifik/access-react`)](/access/sdks/react)** — Context provider, authentication/step-up/passkey/session hooks, `SignInButton`, and `StepUpGuard`.
- **[Next.js SDK (`@verifik/access-nextjs`)](/access/sdks/nextjs)** — BFF route handlers, Edge Middleware, server session helpers, AES-GCM `__Host-` sealed cookies, and CSRF/open-redirect protection.
- **[Angular SDK (`@verifik/access-angular`)](/access/sdks/angular)** — `provideVerifikAccess`, signal-based `VerifikAccessService`, functional auth & step-up guards, and origin-restricted `verifikAuthInterceptor`.

Looking for low-level REST endpoints or non-JS languages? See [Access API](/access), [OIDC & ES256 JWKS](/access/oidc-and-jwks), [GA Step-Up Authentication API](/access/step-up-authentication), and [Hosted Security Portal](/access/security-portal).
