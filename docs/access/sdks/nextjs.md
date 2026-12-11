---
id: nextjs
title: Next.js SDK (@verifik/access-nextjs)
description: Security-first Next.js App Router BFF handlers, Edge Middleware, getServerSession, requireStepUp, __Host- AES-GCM HttpOnly cookies, and CSRF/open-redirect protection
slug: /access/sdks/nextjs
---

# Next.js SDK (`@verifik/access-nextjs`)

`@verifik/access-nextjs` implements a security-first **Backend-for-Frontend (BFF)** architecture using Web Standard `Request` / `Response` and Web Crypto **AES-GCM** (`A256GCM`) stateless sealed cookies—running identically in **Next.js 14+/15+ Route Handlers** and **Edge Middleware**.

```bash
npm install @verifik/access @verifik/access-nextjs
```

---

## Cookie & CSRF Security Architecture

- **Stateless AES-GCM Sealed `HttpOnly` Cookies:** Access tokens, refresh tokens, ID tokens, and Step-Up grants never touch browser `localStorage` or client JavaScript.
- **`__Host-` Cookie Prefix on HTTPS:** Automatically sets `__Host-verifik_session` and `__Host-verifik_tx` with `HttpOnly; SameSite=Lax; Path=/; Secure` on HTTPS origins (and falls back cleanly on `http://localhost` during local development).
- **Short-Lived Transaction Cookie:** PKCE `code_verifier`, `state`, and `nonce` are sealed inside `__Host-verifik_tx` (`600` seconds TTL by default), verified on callback, and immediately cleared.
- **CSRF & Open-Redirect Defense:** State-changing `POST` endpoints validate `Sec-Fetch-Site`, `Origin`, and `Referer` via `verifyCsrfOrigin` (powered by `validateOrigin`), while `sanitizeReturnTo` blocks external open redirects (`//evil.com`, `/\evil.com`, or untrusted origins).

---

## 1. BFF Route Handler (`app/api/auth/[...verifik]/route.ts`)

`createVerifikAuthHandlers(config)` returns `{ GET, POST, handlers }` covering:
- `GET /api/auth/login` — Starts OIDC + PKCE (`S256`) flow, sealing `code_verifier`, `state`, `nonce`, and sanitized `returnTo`.
- `GET /api/auth/callback` — Verifies `state`, `nonce`, and ES256 `id_token`, then seals the session cookie and redirects to `returnTo`.
- `GET /api/auth/session` — Returns sanitized `VerifikPublicSession` (`{ authenticated, user, expiresAt, stepUpActions }`) without exposing raw tokens.
- `POST /api/auth/refresh` — Refreshes tokens server-side (CSRF-protected) and rotates the sealed session cookie.
- `GET|POST /api/auth/logout` — Revokes tokens upstream, clears session cookies, and sends `Clear-Site-Data: "cookies"` on `POST`.
- `POST /api/auth/step-up/verify` — Verifies a `proofToken` (`action`, optional `actionMetadata`, `sub`, `allowSandbox` defaulting to `false` fail-closed) via `verifyStepUpProofToken` and records the verified `VerifikStepUpGrant` (including `sandbox?: boolean`) inside the sealed session cookie.

```ts
// app/api/auth/[...verifik]/route.ts
import { createVerifikAuthHandlers } from "@verifik/access-nextjs";

export const { GET, POST } = createVerifikAuthHandlers({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!, // 32+ random characters
  allowedOrigins: [process.env.APP_URL!],
});
```

---

## 2. Edge Middleware (`middleware.ts`)

`createVerifikMiddleware(config)` enforces authentication and optional action-bound Step-Up at the Edge, forwarding `x-verifik-user-sub` on allowed requests and automatically refreshing expired sessions when `autoRefresh: true`:

```ts
// middleware.ts
import { createVerifikMiddleware } from "@verifik/access-nextjs";

export const middleware = createVerifikMiddleware({
  baseUrl: "https://api.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!,
  publicRoutes: ["/", "/pricing", "/login"],
  protectedRoutes: ["/dashboard/*", "/admin/*", "/api/private/*"],
  stepUpPath: "/step-up",
  requireStepUpAction: (pathname) =>
    pathname.startsWith("/admin/") ? "admin_action" : undefined,
  stepUpMaxAgeSeconds: 300,
  allowSandbox: false,
  autoRefresh: true,
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
```

- Browser routes redirect unauthenticated users to `loginPath` (`?returnTo=...`) and missing Step-Up grants to `stepUpPath` (`?action=...&returnTo=...`).
- API routes (`/api/*` or `Accept: application/json`, or `unauthorizedMode: "json"`) receive structured `401` (`unauthenticated`) or `403` (`step_up_required`) JSON responses.

---

## 3. Server Components & API Routes (`getServerSession` & `requireStepUp`)

```ts
// app/dashboard/page.tsx (Server Component)
import { cookies } from "next/headers";
import { getServerSession } from "@verifik/access-nextjs";

const authConfig = {
  clientId: process.env.VERIFIK_CLIENT_ID!,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!,
};

export default async function DashboardPage() {
  const session = await getServerSession(await cookies(), authConfig);
  if (!session) {
    return <a href="/api/auth/login?returnTo=/dashboard">Sign in</a>;
  }
  return <p>Welcome, {session.user.email}</p>;
}
```

Enforce Step-Up inside a Route Handler via either the sealed session grant or an `X-Verifik-StepUp-Proof` / `x-step-up-proof` header (`proofToken` verified offline via ES256 JWKS):

```ts
// app/api/transfers/route.ts
import { NextResponse } from "next/server";
import { requireStepUp } from "@verifik/access-nextjs";

export async function POST(request: Request) {
  const { session, grant } = await requireStepUp(request, {
    clientId: process.env.VERIFIK_CLIENT_ID!,
    redirectUri: `${process.env.APP_URL}/api/auth/callback`,
    sessionSecret: process.env.VERIFIK_SESSION_SECRET!,
    action: "wire_transfer",
    maxAgeSeconds: 300,
    allowSandbox: false, // Default fail-closed: rejects sandbox: true proofs unless explicitly set true
  });

  return NextResponse.json({
    ok: true,
    sub: session.user.sub,
    amr: grant.amr,
    sandbox: grant.sandbox ?? false,
  });
}
```

---

## 4. Exported Security & Cookie Helpers

- **Session & Step-Up:** `getServerSession`, `requireStepUp`, `hasValidStepUpGrant`, `toPublicSession`
- **AES-GCM Cookie Sealing:** `sealCookiePayload`, `unsealCookiePayload`
- **Cookie Serialization:** `resolveCookieNames`, `serializeCookie`, `parseCookieHeader`, `isHttpsContext`
- **CSRF & Redirect Safety:** `verifyCsrfOrigin`, `sanitizeReturnTo`, `isSafeRelativePath`
