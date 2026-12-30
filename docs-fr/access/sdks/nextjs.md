---
id: nextjs
title: "SDK Next.js (@verifik/access-nextjs)"
sidebar_label: "SDK Next.js (@verifik/access-nextjs)"
description: Gestionnaires BFF Next.js App Router axés sécurité, Edge Middleware, getServerSession, requireStepUp, cookies HttpOnly AES-GCM __Host- et protection CSRF/open-redirect
slug: /access/sdks/nextjs
---

# SDK Next.js (`@verifik/access-nextjs`)

`@verifik/access-nextjs` implémente une architecture **Backend-for-Frontend (BFF)** axée sur la sécurité avec les primitives Web Standard `Request` / `Response` et des cookies sans état chiffrés Web Crypto **AES-GCM** (`A256GCM`) — fonctionnant à l'identique dans **Next.js 14+/15+ Route Handlers** et **Edge Middleware**.

```bash
npm install @verifik/access @verifik/access-nextjs
```

---

## Architecture sécurité des cookies et CSRF

- **Cookies `HttpOnly` chiffrés AES-GCM sans état :** Les jetons d'accès, de rafraîchissement, d'identité et les autorisations Step-Up n'atteignent jamais le `localStorage` ni le JavaScript client du navigateur.
- **Préfixe de cookie `__Host-` en HTTPS :** Définit automatiquement `__Host-verifik_session` et `__Host-verifik_tx` avec `HttpOnly; SameSite=Lax; Path=/; Secure` sur les origines HTTPS (avec repli fluide sur `http://localhost` en développement local).
- **Cookie de transaction à courte durée de vie :** `code_verifier` PKCE, `state` et `nonce` sont scellés dans `__Host-verifik_tx` (`600` secondes par défaut), vérifiés au callback puis immédiatement supprimés.
- **Défense CSRF et redirection ouverte :** Les endpoints `POST` modifiant l'état valident `Sec-Fetch-Site`, `Origin` et `Referer` via `verifyCsrfOrigin` (basé sur `validateOrigin`), tandis que `sanitizeReturnTo` bloque les redirections externes ouvertes (`//evil.com`, `/\evil.com` ou origines non approuvées).

---

## 1. Gestionnaire de routes BFF (`app/api/auth/[...verifik]/route.ts`)

`createVerifikAuthHandlers(config)` renvoie `{ GET, POST, handlers }` couvrant :
- `GET /api/auth/login` — Démarre le flux OIDC + PKCE (`S256`), scellant `code_verifier`, `state`, `nonce` et le `returnTo` assaini.
- `GET /api/auth/callback` — Vérifie `state`, `nonce` et l'`id_token` ES256, puis scelle le cookie de session et redirige vers `returnTo`.
- `GET /api/auth/session` — Renvoie une `VerifikPublicSession` assainie (`{ authenticated, user, expiresAt, stepUpActions }`) sans exposer les jetons bruts.
- `POST /api/auth/refresh` — Rafraîchit les jetons côté serveur (protégé CSRF) et fait tourner le cookie de session scellé.
- `GET|POST /api/auth/logout` — Révoque les jetons en amont, efface les cookies de session et envoie `Clear-Site-Data: "cookies"` sur `POST`.
- `POST /api/auth/step-up/verify` — Vérifie un `proofToken` (`action`, `actionMetadata` optionnel, `sub`, `allowSandbox` par défaut `false` fail-closed) via `verifyStepUpProofToken` et enregistre le `VerifikStepUpGrant` vérifié (incluant `sandbox?: boolean`) dans le cookie de session scellé.

```ts
// app/api/auth/[...verifik]/route.ts
import { createVerifikAuthHandlers } from "@verifik/access-nextjs";

export const { GET, POST } = createVerifikAuthHandlers({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!, // 32+ caractères aléatoires
  allowedOrigins: [process.env.APP_URL!],
});
```

---

## 2. Middleware Edge (`middleware.ts`)

`createVerifikMiddleware(config)` impose l'authentification et le Step-Up optionnel lié à l'action à la périphérie (Edge), transmet `x-verifik-user-sub` sur les requêtes autorisées et rafraîchit automatiquement les sessions expirées lorsque `autoRefresh: true` :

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

- Les routes navigateur redirigent les utilisateurs non authentifiés vers `loginPath` (`?returnTo=...`) et les autorisations Step-Up manquantes vers `stepUpPath` (`?action=...&returnTo=...`).
- Les routes API (`/api/*` ou `Accept: application/json`, ou `unauthorizedMode: "json"`) reçoivent des réponses JSON structurées `401` (`unauthenticated`) ou `403` (`step_up_required`).

---

## 3. Server Components et routes API (`getServerSession` et `requireStepUp`)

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
    return <a href="/api/auth/login?returnTo=/dashboard">Se connecter</a>;
  }
  return <p>Bienvenue, {session.user.email}</p>;
}
```

Imposez un Step-Up dans un Route Handler via l'autorisation de session scellée ou un en-tête `X-Verifik-StepUp-Proof` / `x-step-up-proof` (`proofToken` vérifié hors ligne via JWKS ES256) :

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
    allowSandbox: false, // Par défaut fail-closed : rejette les preuves sandbox: true sauf si true explicite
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

## 4. Assistants de sécurité et de cookies exportés

- **Session et Step-Up :** `getServerSession`, `requireStepUp`, `hasValidStepUpGrant`, `toPublicSession`
- **Chiffrement de cookie AES-GCM :** `sealCookiePayload`, `unsealCookiePayload`
- **Sérialisation de cookies :** `resolveCookieNames`, `serializeCookie`, `parseCookieHeader`, `isHttpsContext`
- **Sécurité CSRF et redirection :** `verifyCsrfOrigin`, `sanitizeReturnTo`, `isSafeRelativePath`
