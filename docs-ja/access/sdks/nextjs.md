---
id: nextjs
title: Next.js SDK (@verifik/access-nextjs)
sidebar_label: "Next.js SDK (@verifik/access-nextjs)"
description: セキュリティ優先の Next.js App Router BFF ハンドラー、Edge ミドルウェア、getServerSession、requireStepUp、__Host- AES-GCM HttpOnly Cookie、CSRF / オープンリダイレクト対策
slug: /access/sdks/nextjs
---

# Next.js SDK (`@verifik/access-nextjs`)

`@verifik/access-nextjs` は Web 標準の `Request` / `Response` と Web Crypto **AES-GCM** (`A256GCM`) ステートレス封印 Cookie を用いたセキュリティ優先の **Backend-for-Frontend (BFF)** アーキテクチャを実装しており、**Next.js 14+/15+ Route Handlers** と **Edge Middleware** の双方で同一コードとして動作します。

```bash
npm install @verifik/access @verifik/access-nextjs
```

---

## Cookie と CSRF セキュリティアーキテクチャ

- **ステートレスな AES-GCM 封印 `HttpOnly` Cookie:** アクセストークン、リフレッシュトークン、ID トークン、Step-Up 付与情報は、ブラウザの `localStorage` やクライアント側 JavaScript には一切保存されません。
- **HTTPS 環境での `__Host-` Cookie プレフィックス:** HTTPS オリジン上では `HttpOnly; SameSite=Lax; Path=/; Secure` 属性付きで `__Host-verifik_session` および `__Host-verifik_tx` を自動設定します（ローカル開発時の `http://localhost` では互換モードへ自動的にフォールバックします）。
- **短命トランザクション Cookie:** PKCE `code_verifier`、`state`、`nonce` は `__Host-verifik_tx`（デフォルト TTL `600` 秒）内に封印され、コールバック検証後に即座に削除されます。
- **CSRF & オープンリダイレクト防御:** 状態変更を伴う `POST` エンドポイントは `verifyCsrfOrigin`（`validateOrigin` ベース）で `Sec-Fetch-Site`、`Origin`、`Referer` を検証し、`sanitizeReturnTo` が外部オープンリダイレクト（`//evil.com`、`/\evil.com`、または信頼されないオリジン）をブロックします。

---

## 1. BFF ルートハンドラー (`app/api/auth/[...verifik]/route.ts`)

`createVerifikAuthHandlers(config)` は次のルートを処理する `{ GET, POST, handlers }` を返します。
- `GET /api/auth/login` — OIDC + PKCE (`S256`) フローを開始し、`code_verifier`、`state`、`nonce`、およびサニタイズ済み `returnTo` を封印します。
- `GET /api/auth/callback` — `state`、`nonce`、ES256 `id_token` を検証したうえでセッション Cookie を封印し、`returnTo` へリダイレクトします。
- `GET /api/auth/session` — 生トークンを公開せず、サニタイズ済みの `VerifikPublicSession`（`{ authenticated, user, expiresAt, stepUpActions }`）を返します。
- `POST /api/auth/refresh` — サーバー側でトークンを更新（CSRF 保護付き）し、封印済みセッション Cookie をローテーションします。
- `GET|POST /api/auth/logout` — アップストリームのトークンを失効させ、セッション Cookie を削除し、`POST` 時には `Clear-Site-Data: "cookies"` を送信します。
- `POST /api/auth/step-up/verify` — `verifyStepUpProofToken` で `proofToken`（`action`、任意の `actionMetadata`、`sub`、デフォルト `false` でフェイルクローズの `allowSandbox`）を検証し、検証済み `VerifikStepUpGrant`（`sandbox?: boolean` を含む）を封印済みセッション Cookie 内に記録します。

```ts
// app/api/auth/[...verifik]/route.ts
import { createVerifikAuthHandlers } from "@verifik/access-nextjs";

export const { GET, POST } = createVerifikAuthHandlers({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: process.env.VERIFIK_CLIENT_ID!,
  clientSecret: process.env.VERIFIK_CLIENT_SECRET,
  redirectUri: `${process.env.APP_URL}/api/auth/callback`,
  sessionSecret: process.env.VERIFIK_SESSION_SECRET!, // 32 文字以上のランダム文字列
  allowedOrigins: [process.env.APP_URL!],
});
```

---

## 2. Edge ミドルウェア (`middleware.ts`)

`createVerifikMiddleware(config)` は Edge 上で認証と任意のアクションバインド Step-Up を強制し、許可されたリクエストに `x-verifik-user-sub` を転送するとともに、`autoRefresh: true` の場合は期限切れセッションを自動更新します。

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

- ブラウザルートでは未認証ユーザーを `loginPath`（`?returnTo=...`）へ、Step-Up 付与がないユーザーを `stepUpPath`（`?action=...&returnTo=...`）へリダイレクトします。
- API ルート（`/api/*`、`Accept: application/json`、または `unauthorizedMode: "json"`）には、構造化された `401` (`unauthenticated`) または `403` (`step_up_required`) の JSON レスポンスを返します。

---

## 3. Server Components & API ルート (`getServerSession` & `requireStepUp`)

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
    return <a href="/api/auth/login?returnTo=/dashboard">サインイン</a>;
  }
  return <p>ようこそ、{session.user.email} さん</p>;
}
```

Route Handler 内では、封印されたセッション付与または `X-Verifik-StepUp-Proof` / `x-step-up-proof` ヘッダー（ES256 JWKS によりオフライン検証される `proofToken`）を用いて Step-Up を強制します。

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
    allowSandbox: false, // デフォルトでフェイルクローズ: 明示的に true を指定しない限り sandbox: true 証明を拒否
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

## 4. エクスポートされるセキュリティ & Cookie ヘルパー

- **セッション & Step-Up:** `getServerSession`、`requireStepUp`、`hasValidStepUpGrant`、`toPublicSession`
- **AES-GCM Cookie 封印:** `sealCookiePayload`、`unsealCookiePayload`
- **Cookie シリアライズ:** `resolveCookieNames`、`serializeCookie`、`parseCookieHeader`、`isHttpsContext`
- **CSRF & リダイレクト安全性:** `verifyCsrfOrigin`、`sanitizeReturnTo`、`isSafeRelativePath`
