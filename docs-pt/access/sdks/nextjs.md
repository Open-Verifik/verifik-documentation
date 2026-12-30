---
id: nextjs
title: "SDK para Next.js (@verifik/access-nextjs)"
sidebar_label: "SDK Next.js (@verifik/access-nextjs)"
description: Handlers BFF para Next.js App Router orientados à segurança, Edge Middleware, getServerSession, requireStepUp, cookies HttpOnly AES-GCM __Host- e proteção contra CSRF/open-redirect
slug: /access/sdks/nextjs
---

# SDK para Next.js (`@verifik/access-nextjs`)

`@verifik/access-nextjs` implementa uma arquitetura **Backend-for-Frontend (BFF)** orientada à segurança usando `Request` / `Response` padrão Web e cookies selados stateless com Web Crypto **AES-GCM** (`A256GCM`) — funcionando de forma idêntica em **Route Handlers do Next.js 14+/15+** e **Edge Middleware**.

```bash
npm install @verifik/access @verifik/access-nextjs
```

---

## Arquitetura de segurança de cookies e CSRF

- **Cookies `HttpOnly` selados com AES-GCM stateless:** Access tokens, refresh tokens, ID tokens e permissões de Step-Up nunca passam pelo `localStorage` nem pelo JavaScript do navegador.
- **Prefixo de cookie `__Host-` em HTTPS:** Define automaticamente `__Host-verifik_session` e `__Host-verifik_tx` com `HttpOnly; SameSite=Lax; Path=/; Secure` em origens HTTPS (com fallback transparente em `http://localhost` durante o desenvolvimento local).
- **Cookie de transação de curta duração:** `code_verifier`, `state` e `nonce` do PKCE são selados em `__Host-verifik_tx` (TTL padrão de `600` segundos), verificados no callback e limpos imediatamente.
- **Defesa contra CSRF e open-redirect:** Endpoints `POST` que alteram estado validam `Sec-Fetch-Site`, `Origin` e `Referer` via `verifyCsrfOrigin` (baseado em `validateOrigin`), enquanto `sanitizeReturnTo` bloqueia redirecionamentos abertos externos (`//evil.com`, `/\evil.com` ou origens não confiáveis).

---

## 1. Route Handler BFF (`app/api/auth/[...verifik]/route.ts`)

`createVerifikAuthHandlers(config)` retorna `{ GET, POST, handlers }` cobrindo:
- `GET /api/auth/login` — Inicia o fluxo OIDC + PKCE (`S256`), selando `code_verifier`, `state`, `nonce` e o `returnTo` higienizado.
- `GET /api/auth/callback` — Verifica `state`, `nonce` e `id_token` ES256, sela o cookie de sessão e redireciona para `returnTo`.
- `GET /api/auth/session` — Retorna `VerifikPublicSession` higienizado (`{ authenticated, user, expiresAt, stepUpActions }`) sem expor tokens brutos.
- `POST /api/auth/refresh` — Renova tokens no servidor (protegido contra CSRF) e rotaciona o cookie selado de sessão.
- `GET|POST /api/auth/logout` — Revoga tokens no provedor, limpa cookies de sessão e envia `Clear-Site-Data: "cookies"` em `POST`.
- `POST /api/auth/step-up/verify` — Verifica um `proofToken` (`action`, `actionMetadata` opcional, `sub`, `allowSandbox` padrão `false` fail-closed) via `verifyStepUpProofToken` e grava o `VerifikStepUpGrant` verificado (incluindo `sandbox?: boolean`) dentro do cookie selado de sessão.

```ts
// app/api/auth/[...verifik]/route.ts
import { createVerifikAuthHandlers } from "@verifik/access-nextjs";

export const { GET, POST } = createVerifikAuthHandlers({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!, // 32+ caracteres aleatórios
  allowedOrigins: [process.env.APP_URL!],
});
```

---

## 2. Middleware de Edge (`middleware.ts`)

`createVerifikMiddleware(config)` aplica autenticação e Step-Up opcional vinculado à ação na Edge, encaminhando `x-verifik-user-sub` em requisições autorizadas e renovando sessões expiradas automaticamente quando `autoRefresh: true`:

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

- Rotas de navegador redirecionam usuários não autenticados para `loginPath` (`?returnTo=...`) e permissões de Step-Up ausentes para `stepUpPath` (`?action=...&returnTo=...`).
- Rotas de API (`/api/*` ou `Accept: application/json`, ou `unauthorizedMode: "json"`) recebem respostas JSON estruturadas `401` (`unauthenticated`) ou `403` (`step_up_required`).

---

## 3. Server Components e rotas de API (`getServerSession` e `requireStepUp`)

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
    return <a href="/api/auth/login?returnTo=/dashboard">Entrar</a>;
  }
  return <p>Boas-vindas, {session.user.email}</p>;
}
```

Exija Step-Up dentro de um Route Handler por meio da permissão na sessão selada ou de um cabeçalho `X-Verifik-StepUp-Proof` / `x-step-up-proof` (`proofToken` verificado offline via JWKS ES256):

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
    allowSandbox: false, // Padrão fail-closed: rejeita provas sandbox: true salvo se true explícito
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

## 4. Helpers de segurança e cookies exportados

- **Sessão e Step-Up:** `getServerSession`, `requireStepUp`, `hasValidStepUpGrant`, `toPublicSession`
- **Selagem de cookie AES-GCM:** `sealCookiePayload`, `unsealCookiePayload`
- **Serialização de cookies:** `resolveCookieNames`, `serializeCookie`, `parseCookieHeader`, `isHttpsContext`
- **Segurança contra CSRF e redirecionamentos:** `verifyCsrfOrigin`, `sanitizeReturnTo`, `isSafeRelativePath`
