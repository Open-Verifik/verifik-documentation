---
id: nextjs
title: SDK Next.js (@verifik/access-nextjs)
sidebar_label: "SDK Next.js (@verifik/access-nextjs)"
description: Handlers BFF para Next.js App Router, Middleware Edge, getServerSession, requireStepUp, cookies selladas HttpOnly AES-GCM __Host- y protección CSRF y contra redirecciones abiertas
slug: /acceso/sdks/nextjs
---

# SDK Next.js (`@verifik/access-nextjs`)

`@verifik/access-nextjs` implementa una arquitectura **Backend-for-Frontend (BFF)** centrada en la seguridad usando `Request` / `Response` estándar web y cookies selladas sin estado con Web Crypto **AES-GCM** (`A256GCM`), ejecutándose de forma idéntica en **Route Handlers de Next.js 14+/15+** y **Middleware Edge**.

```bash
npm install @verifik/access @verifik/access-nextjs
```

---

## Arquitectura de Seguridad en Cookies y CSRF

- **Cookies `HttpOnly` Selladas con AES-GCM Sin Estado:** Los tokens de acceso, refresh tokens, ID tokens y concesiones Step-Up nunca tocan `localStorage` ni el JavaScript del navegador.
- **Prefijo `__Host-` en HTTPS:** Configura automáticamente `__Host-verifik_session` y `__Host-verifik_tx` con `HttpOnly; SameSite=Lax; Path=/; Secure` sobre HTTPS (y realiza fallback limpio en `http://localhost` durante desarrollo local).
- **Cookie de Transacción de Corta Duración:** `code_verifier` PKCE, `state` y `nonce` se sellan dentro de `__Host-verifik_tx` (`600` segundos TTL por defecto), se verifican en el callback y se eliminan de inmediato.
- **Defensa contra CSRF y Redirecciones Abiertas:** Los endpoints `POST` que modifican estado validan `Sec-Fetch-Site`, `Origin` y `Referer` mediante `verifyCsrfOrigin` (respaldado por `validateOrigin`), mientras `sanitizeReturnTo` bloquea redirecciones abiertas externas (`//evil.com`, `/\evil.com` u orígenes no confiables).

---

## 1. Route Handler BFF (`app/api/auth/[...verifik]/route.ts`)

`createVerifikAuthHandlers(config)` devuelve `{ GET, POST, handlers }` cubriendo:
- `GET /api/auth/login` — Inicia el flujo OIDC + PKCE (`S256`), sellando `code_verifier`, `state`, `nonce` y `returnTo` sanitizado.
- `GET /api/auth/callback` — Verifica `state`, `nonce` e `id_token` ES256, sella la cookie de sesión y redirige a `returnTo`.
- `GET /api/auth/session` — Devuelve `VerifikPublicSession` sanitizado (`{ authenticated, user, expiresAt, stepUpActions }`) sin exponer tokens crudos.
- `POST /api/auth/refresh` — Refresca tokens en servidor (protegido contra CSRF) y rota la cookie sellada de sesión.
- `GET|POST /api/auth/logout` — Revoca tokens en Verifik, limpia las cookies de sesión y envía `Clear-Site-Data: "cookies"` en `POST`.
- `POST /api/auth/step-up/verify` — Verifica un `proofToken` (`action`, `actionMetadata` opcional, `sub`, `allowSandbox` con valor por defecto `false` fail-closed) vía `verifyStepUpProofToken` y guarda el `VerifikStepUpGrant` verificado (incluyendo `sandbox?: boolean`) dentro de la cookie sellada de sesión.

```ts
// app/api/auth/[...verifik]/route.ts
import { createVerifikAuthHandlers } from "@verifik/access-nextjs";

export const { GET, POST } = createVerifikAuthHandlers({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!, // 32+ caracteres aleatorios
  allowedOrigins: [process.env.APP_URL!],
});
```

---

## 2. Middleware Edge (`middleware.ts`)

`createVerifikMiddleware(config)` aplica autenticación y Step-Up opcional vinculado a la acción en el Edge, reenviando `x-verifik-user-sub` en solicitudes permitidas y refrescando automáticamente sesiones expiradas cuando `autoRefresh: true`:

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

- Las rutas de navegador redirigen usuarios no autenticados a `loginPath` (`?returnTo=...`) y concesiones Step-Up faltantes a `stepUpPath` (`?action=...&returnTo=...`).
- Las rutas API (`/api/*` o `Accept: application/json`, o `unauthorizedMode: "json"`) reciben respuestas JSON estructuradas `401` (`unauthenticated`) o `403` (`step_up_required`).

---

## 3. Server Components y Rutas API (`getServerSession` y `requireStepUp`)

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
    return <a href="/api/auth/login?returnTo=/dashboard">Iniciar sesión</a>;
  }
  return <p>Bienvenido, {session.user.email}</p>;
}
```

Exige Step-Up dentro de un Route Handler mediante la concesión sellada en sesión o el encabezado `X-Verifik-StepUp-Proof` / `x-step-up-proof` (`proofToken` verificado sin conexión vía JWKS ES256):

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
    allowSandbox: false, // Por defecto fail-closed: rechaza pruebas sandbox: true salvo que se pase true explícitamente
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

## 4. Helpers Exportados de Seguridad y Cookies

- **Sesión y Step-Up:** `getServerSession`, `requireStepUp`, `hasValidStepUpGrant`, `toPublicSession`
- **Sellado de Cookies AES-GCM:** `sealCookiePayload`, `unsealCookiePayload`
- **Serialización de Cookies:** `resolveCookieNames`, `serializeCookie`, `parseCookieHeader`, `isHttpsContext`
- **Seguridad CSRF y Redirecciones:** `verifyCsrfOrigin`, `sanitizeReturnTo`, `isSafeRelativePath`
