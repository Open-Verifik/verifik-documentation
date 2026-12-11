---
id: index
title: SmartAccess SDK
description: SmartAccess OIDC + PKCE、ES256 JWKS、WebAuthn パスキー、5 要素 Step-Up 認証、セッション、TOTP MFA 向けの依存関係ゼロの公式 TypeScript SDK およびフレームワーク統合ガイド
slug: /access/sdks
---

# SmartAccess SDK (`@verifik/access*`)

モジュラー npm パッケージを使って、SmartAccess のパスワードレス認証、FIDO2/WebAuthn パスキー、アクションバインド 5 要素 Step-Up 認証、セルフサービスセッション管理、RFC 6238 TOTP MFA を統合できます。

## パッケージ比較マトリックス

| パッケージ | ランタイム & ピア要件 | 主な機能 | ガイド |
| --- | --- | --- | --- |
| [`@verifik/access`](/verifik-ja/access/sdks/core) | ブラウザ、Node.js `>= 18`、Edge（ランタイム依存 `0`） | `VerifikAccessClient`、OIDC + PKCE (`S256`)、オフライン ES256 JWKS、パスキー + `conditionalGet`、5 要素 Step-Up + `launchStepUp`、セッション、TOTP MFA、`validateOrigin` | [Core SDK →](/verifik-ja/access/sdks/core) |
| [`@verifik/access-react`](/verifik-ja/access/sdks/react) | React `>= 18.0.0` (18 / 19) | `VerifikAccessProvider`、`useVerifikAuth()`、`useStepUp()`、`usePasskeys()`、`useSessions()`、`SignInButton`、`StepUpGuard` | [React SDK →](/verifik-ja/access/sdks/react) |
| [`@verifik/access-nextjs`](/verifik-ja/access/sdks/nextjs) | Next.js `>= 14.0.0` App Router & Edge | BFF `createVerifikAuthHandlers`、Edge `createVerifikMiddleware`、`getServerSession`、`requireStepUp`、`__Host-` AES-GCM 封印 Cookie、CSRF 検証 | [Next.js SDK →](/verifik-ja/access/sdks/nextjs) |
| [`@verifik/access-angular`](/verifik-ja/access/sdks/angular) | Angular `>= 17.0.0` Standalone & Signals | `provideVerifikAccess`、`VERIFIK_ACCESS_CONFIG`、Signal ベースの `VerifikAccessService`、`verifikAuthGuard`、`verifikStepUpGuard`、`verifikAuthInterceptor` | [Angular SDK →](/verifik-ja/access/sdks/angular) |

---

## セキュリティとバンドルの特長

- **約 `9.2 KB` (Minify + Gzip) のコアバンドル:** `@verifik/access` は **ランタイム依存関係ゼロ**（`9,194` バイト gzipped ESM バンドル）で出荷され、ブラウザ、Node.js 18+、Edge ランタイム上で標準 Web Crypto（`crypto.subtle` ECDSA P-256）と `fetch` を使用して動作します。
- **標準準拠の OIDC + PKCE (`S256`):** `state`、`nonce`、`S256` `code_verifier` の自動ライフサイクル管理に加え、`id_token` および `verifik.step_up+jwt` 証明トークンに対するオフライン **ES256** (`P-256`) JWKS 署名検証を備えています。
- **厳格なオリジン & リダイレクト衛生:** 組み込みの `validateOrigin` と `isSafeRedirectUrl` が `postMessage` オリジンのなりすましやオープンリダイレクトを防止します。`@verifik/access-nextjs` は `__Host-` `HttpOnly; SameSite=Lax; Secure` AES-GCM Cookie にセッションを封印して CSRF `Origin` / `Sec-Fetch-Site` 検証を実行し、`@verifik/access-angular` は相対 `/` パスと検証済み `apiOrigins` のみに Bearer トークンを付与します。
- **WebAuthn Level 3 + Signal API 対応:** `PublicKeyCredential.getClientCapabilities()`（`conditionalGet`）、Base64URL フォールバック付きの `parseRequestOptionsFromJSON` / `parseCreationOptionsFromJSON`、およびサーバーから返された `rpId` を使う `signalUnknownCredential` / `signalAllAcceptedCredentials` パスワードマネージャー自動同期に対応しています。

---

## インストール・クイックスタート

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

## SDK ガイドを選択

- **[Core SDK (`@verifik/access`)](/verifik-ja/access/sdks/core)** — クライアント初期化、OIDC + PKCE (`S256`)、オフライン ES256 JWKS、パスキー、5 要素 Step-Up 認証、セルフサービスセッション & TOTP MFA、`validateOrigin`、`VerifikAccessError`、`StorageAdapter` ストア。
- **[React SDK (`@verifik/access-react`)](/verifik-ja/access/sdks/react)** — Context プロバイダー、認証 / Step-Up / パスキー / セッション各フック、`SignInButton`、`StepUpGuard`。
- **[Next.js SDK (`@verifik/access-nextjs`)](/verifik-ja/access/sdks/nextjs)** — BFF ルートハンドラー、Edge ミドルウェア、サーバーセッションヘルパー、AES-GCM `__Host-` 封印 Cookie、CSRF / オープンリダイレクト対策。
- **[Angular SDK (`@verifik/access-angular`)](/verifik-ja/access/sdks/angular)** — `provideVerifikAccess`、Signal ベースの `VerifikAccessService`、関数型認証 & Step-Up ガード、オリジン制限 `verifikAuthInterceptor`。

低レベルな REST エンドポイントや JS 以外の言語での統合については、[Access API](/verifik-ja/access)、[OIDC & ES256 JWKS](/verifik-ja/access/oidc-and-jwks)、[GA Step-Up 認証 API](/verifik-ja/access/step-up-authentication)、[ホステッドセキュリティポータル](/verifik-ja/access/security-portal) をご覧ください。
