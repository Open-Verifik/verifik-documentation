---
id: nextjs
title: Next.js SDK 开发包 (@verifik/access-nextjs)
sidebar_label: "Next.js SDK (@verifik/access-nextjs)"
description: 安全优先的 Next.js App Router BFF 处理器、Edge Middleware、getServerSession、requireStepUp、__Host- AES-GCM HttpOnly Cookie 以及 CSRF/开放重定向防护
slug: /access/sdks/nextjs
---

# Next.js SDK（`@verifik/access-nextjs`）

`@verifik/access-nextjs` 基于 Web 标准 `Request` / `Response` 与 Web Crypto **AES-GCM**（`A256GCM`）无状态加密密封 Cookie 实现安全优先的 **Backend-for-Frontend（BFF）** 架构 —— 在 **Next.js 14+/15+ Route Handlers** 与 **Edge Middleware** 中行为完全一致。

```bash
npm install @verifik/access @verifik/access-nextjs
```

---

## Cookie 与 CSRF 安全架构

- **无状态 AES-GCM 加密密封 `HttpOnly` Cookie：** 访问令牌、刷新令牌、ID 令牌和阶跃授权凭证永不触碰浏览器 `localStorage` 或客户端 JavaScript。
- **HTTPS 环境下启用 `__Host-` 前缀：** 在 HTTPS 来源下自动设置带有 `HttpOnly; SameSite=Lax; Path=/; Secure` 属性的 `__Host-verifik_session` 与 `__Host-verifik_tx` Cookie（本地开发 `http://localhost` 环境下会自动安全降级）。
- **短期事务 Cookie：** PKCE `code_verifier`、`state` 和 `nonce` 均密封保存在 `__Host-verifik_tx`（默认有效期 `600` 秒）中，回调校验完成后立即清除。
- **CSRF 与开放重定向防御：** 变更状态的 `POST` 端点会通过 `verifyCsrfOrigin`（底层由 `validateOrigin` 驱动）校验 `Sec-Fetch-Site`、`Origin` 和 `Referer`；同时 `sanitizeReturnTo` 会拦截外部开放重定向（如 `//evil.com`、`/\evil.com` 或未受信任的来源）。

---

## 1. BFF 路由处理器（`app/api/auth/[...verifik]/route.ts`）

`createVerifikAuthHandlers(config)` 返回 `{ GET, POST, handlers }`，涵盖以下路由：
- `GET /api/auth/login` — 发起 OIDC + PKCE（`S256`）流程，并密封保存 `code_verifier`、`state`、`nonce` 与经过净化的 `returnTo`。
- `GET /api/auth/callback` — 校验 `state`、`nonce` 与 ES256 `id_token`，随后加密密封会话 Cookie 并重定向至 `returnTo`。
- `GET /api/auth/session` — 返回脱敏后的 `VerifikPublicSession`（`{ authenticated, user, expiresAt, stepUpActions }`），绝不暴露原始令牌。
- `POST /api/auth/refresh` — 在服务端刷新令牌（受 CSRF 保护）并轮换加密密封会话 Cookie。
- `GET|POST /api/auth/logout` — 向上游吊销令牌、清除会话 Cookie，并在 `POST` 请求响应中发送 `Clear-Site-Data: "cookies"`。
- `POST /api/auth/step-up/verify` — 通过 `verifyStepUpProofToken` 校验 `proofToken`（`action`、可选的 `actionMetadata`、`sub`、默认 `false` 失败关闭的 `allowSandbox`），并将已验证的 `VerifikStepUpGrant`（含 `sandbox?: boolean`）写入密封会话 Cookie。

```ts
// app/api/auth/[...verifik]/route.ts
import { createVerifikAuthHandlers } from "@verifik/access-nextjs";

export const { GET, POST } = createVerifikAuthHandlers({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!, // 至少 32 个随机字符
  allowedOrigins: [process.env.APP_URL!],
});
```

---

## 2. Edge Middleware（`middleware.ts`）

`createVerifikMiddleware(config)` 在边缘节点强制执行身份认证和可选的操作绑定阶跃校验，为放行请求透传 `x-verifik-user-sub` 请求头，并在 `autoRefresh: true` 时自动刷新过期会话：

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

- 浏览器路由会将未认证用户重定向至 `loginPath`（`?returnTo=...`），将缺少阶跃授权的请求重定向至 `stepUpPath`（`?action=...&returnTo=...`）。
- API 路由（`/api/*`、携带 `Accept: application/json`，或配置 `unauthorizedMode: "json"`）会收到结构化的 `401`（`unauthenticated`）或 `403`（`step_up_required`）JSON 响应。

---

## 3. Server Components 与 API 路由（`getServerSession` 与 `requireStepUp`）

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
    return <a href="/api/auth/login?returnTo=/dashboard">立即登录</a>;
  }
  return <p>欢迎，{session.user.email}</p>;
}
```

在 Route Handler 中通过密封会话授权或 `X-Verifik-StepUp-Proof` / `x-step-up-proof` 请求头（离线通过 ES256 JWKS 校验 `proofToken`）强制执行阶跃认证：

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
    allowSandbox: false, // 默认失败关闭：除非显式传入 true，否则拒绝 sandbox: true 证明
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

## 4. 导出的安全与 Cookie 辅助函数

- **会话与阶跃认证：** `getServerSession`、`requireStepUp`、`hasValidStepUpGrant`、`toPublicSession`
- **AES-GCM Cookie 密封：** `sealCookiePayload`、`unsealCookiePayload`
- **Cookie 序列化：** `resolveCookieNames`、`serializeCookie`、`parseCookieHeader`、`isHttpsContext`
- **CSRF 与重定向安全：** `verifyCsrfOrigin`、`sanitizeReturnTo`、`isSafeRelativePath`
