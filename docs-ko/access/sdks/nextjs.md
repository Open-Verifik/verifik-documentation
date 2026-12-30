---
id: nextjs
title: Next.js SDK (@verifik/access-nextjs)
sidebar_label: "Next.js SDK (@verifik/access-nextjs)"
description: 보안 우선 Next.js App Router BFF 핸들러, Edge 미들웨어, getServerSession, requireStepUp, __Host- AES-GCM HttpOnly 쿠키 및 CSRF/오픈 리디렉션 방어
slug: /access/sdks/nextjs
---

# Next.js SDK (`@verifik/access-nextjs`)

`@verifik/access-nextjs`는 웹 표준 `Request` / `Response` 및 Web Crypto **AES-GCM** (`A256GCM`) 무상태 봉인 쿠키를 사용하는 보안 우선 **BFF(Backend-for-Frontend)** 아키텍처를 구현하며, **Next.js 14+/15+ Route Handlers**와 **Edge Middleware**에서 동일하게 동작합니다.

```bash
npm install @verifik/access @verifik/access-nextjs
```

---

## 쿠키 및 CSRF 보안 아키텍처

- **무상태 AES-GCM 봉인 `HttpOnly` 쿠키:** 액세스 토큰, 리프레시 토큰, ID 토큰 및 Step-Up 권한 부여는 브라우저 `localStorage`나 클라이언트 JavaScript에 절대 노출되지 않습니다.
- **HTTPS 환경에서의 `__Host-` 쿠키 접두사:** HTTPS 출처에서는 `HttpOnly; SameSite=Lax; Path=/; Secure` 속성과 함께 `__Host-verifik_session` 및 `__Host-verifik_tx`를 자동 설정합니다(로컬 개발 시 `http://localhost`에서는 자동으로 호환 모드로 폴백).
- **단기 트랜잭션 쿠키:** PKCE `code_verifier`, `state`, `nonce`는 `__Host-verifik_tx` 내부에 봉인되며(기본 TTL `600`초), 콜백 시 검증된 후 즉시 삭제됩니다.
- **CSRF 및 오픈 리디렉션 방어:** 상태를 변경하는 `POST` 엔드포인트는 `verifyCsrfOrigin`(`validateOrigin` 기반)으로 `Sec-Fetch-Site`, `Origin`, `Referer`를 검증하며, `sanitizeReturnTo`는 외부 오픈 리디렉션(`//evil.com`, `/\evil.com` 또는 신뢰되지 않은 출처)을 차단합니다.

---

## 1. BFF 라우트 핸들러 (`app/api/auth/[...verifik]/route.ts`)

`createVerifikAuthHandlers(config)`는 다음 경로를 처리하는 `{ GET, POST, handlers }`를 반환합니다.
- `GET /api/auth/login` — OIDC + PKCE (`S256`) 플로우를 시작하고 `code_verifier`, `state`, `nonce` 및 정제된 `returnTo`를 봉인합니다.
- `GET /api/auth/callback` — `state`, `nonce` 및 ES256 `id_token`을 검증한 뒤 세션 쿠키를 봉인하고 `returnTo`로 리디렉션합니다.
- `GET /api/auth/session` — 원시 토큰을 노출하지 않고 정제된 `VerifikPublicSession`(`{ authenticated, user, expiresAt, stepUpActions }`)을 반환합니다.
- `POST /api/auth/refresh` — 서버 측에서 토큰을 갱신하고(CSRF 보호됨) 봉인된 세션 쿠키를 순환합니다.
- `GET|POST /api/auth/logout` — 업스트림 토큰을 폐기하고 세션 쿠키를 삭제하며, `POST` 요청 시 `Clear-Site-Data: "cookies"`를 전송합니다.
- `POST /api/auth/step-up/verify` — `verifyStepUpProofToken`으로 `proofToken`(`action`, 선택적 `actionMetadata`, `sub`, 기본값 `false` fail-closed인 `allowSandbox`)을 검증하고 검증된 `VerifikStepUpGrant`(`sandbox?: boolean` 포함)를 봉인된 세션 쿠키 내부에 기록합니다.

```ts
// app/api/auth/[...verifik]/route.ts
import { createVerifikAuthHandlers } from "@verifik/access-nextjs";

export const { GET, POST } = createVerifikAuthHandlers({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!, // 32자 이상의 무작위 문자열
  allowedOrigins: [process.env.APP_URL!],
});
```

---

## 2. Edge 미들웨어 (`middleware.ts`)

`createVerifikMiddleware(config)`는 Edge에서 인증과 선택적 작업 바인딩 Step-Up을 강제하며, 허용된 요청에 `x-verifik-user-sub` 헤더를 전달하고 `autoRefresh: true`일 때 만료된 세션을 자동으로 갱신합니다.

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

- 브라우저 라우트는 미인증 사용자를 `loginPath`(`?returnTo=...`)로, Step-Up 권한이 없는 사용자를 `stepUpPath`(`?action=...&returnTo=...`)로 리디렉션합니다.
- API 라우트(`/api/*` 또는 `Accept: application/json`, 또는 `unauthorizedMode: "json"`)는 구조화된 `401` (`unauthenticated`) 또는 `403` (`step_up_required`) JSON 응답을 반환합니다.

---

## 3. 서버 컴포넌트 및 API 라우트 (`getServerSession` 및 `requireStepUp`)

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
    return <a href="/api/auth/login?returnTo=/dashboard">로그인</a>;
  }
  return <p>환영합니다, {session.user.email}</p>;
}
```

Route Handler 내부에서 봉인된 세션 권한 또는 `X-Verifik-StepUp-Proof` / `x-step-up-proof` 헤더(ES256 JWKS로 오프라인 검증된 `proofToken`)를 통해 Step-Up을 강제하세요.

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
    allowSandbox: false, // 기본값 fail-closed: 명시적으로 true를 전달하지 않는 한 sandbox: true 증명을 거부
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

## 4. 내보내지는 보안 및 쿠키 헬퍼

- **세션 및 Step-Up:** `getServerSession`, `requireStepUp`, `hasValidStepUpGrant`, `toPublicSession`
- **AES-GCM 쿠키 봉인:** `sealCookiePayload`, `unsealCookiePayload`
- **쿠키 직렬화:** `resolveCookieNames`, `serializeCookie`, `parseCookieHeader`, `isHttpsContext`
- **CSRF 및 리디렉션 안전성:** `verifyCsrfOrigin`, `sanitizeReturnTo`, `isSafeRelativePath`
