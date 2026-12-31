---
id: oidc-and-jwks
title: "OAuth 2.0 / OIDC と ES256 JWKS"
sidebar_label: "OAuth 2.0 / OIDC と ES256 JWKS"
description: ES256 非対称 JWT 署名、PKCE S256、リフレッシュトークンローテーションに対応した標準準拠の OpenID Connect プロバイダーとして SmartAccess を統合します
slug: /access/oidc-and-jwks
---

# OAuth 2.0 / OIDC と ES256 JWKS

SmartAccess は標準準拠の **OAuth 2.0 / OpenID Connect (OIDC) プロバイダー** として機能します。あらゆる Web・モバイル・バックエンドアプリケーション（NextAuth、Auth.js、Auth0/Okta フェデレーション、Passport、Spring Security、またはカスタムクライアント）で Verifik によるユーザー認証を行い、JWKS を通じて非対称 **ES256** (`P-256`) ID トークンをオフラインで検証できます。

---

## ディスカバリと公開鍵 (JWKS)

SmartAccess OIDC 統合はすべて、標準 OpenID ディスカバリドキュメントとローテーション対応の ES256 JSON Web Key Set (JWKS) から始まります。

| エンドポイント | メソッド | 説明 |
| --- | --- | --- |
| `/.well-known/openid-configuration` | `GET` | 標準 OIDC ディスカバリメタデータ（`/v3/oidc/.well-known/openid-configuration` でも取得可能） |
| `/.well-known/jwks.json` | `GET` | 公開 EC（`P-256`、`alg: "ES256"`）署名鍵（`/v3/oidc/.well-known/jwks.json` でも取得可能） |

```bash
curl -s https://api.verifik.co/.well-known/openid-configuration | jq .
```

### JWKS による ID トークン検証 (Node.js)

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifySmartAccessIdToken(idToken, expectedClientId) {
  const { payload } = await jwtVerify(idToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: expectedClientId,
    algorithms: ["ES256"],
  });

  // payload.sub -> AuthUser ID
  // payload.amr -> 例: ["ema", "otp"] または ["hwk", "uv"]
  // payload.acr -> "aal1" または "aal2"
  return payload;
}
```

---

## PKCE (`S256`) を用いた Authorization Code フロー

パブリック SPA・モバイルアプリとコンフィデンシャルサーバークライアントの双方で、PKCE（`code_challenge_method=S256`）が **デフォルトで必須**（`requirePkce: true`）となっています。

### 1. ユーザーを `/oauth2/authorize` へリダイレクト

```http
GET https://api.verifik.co/oauth2/authorize
  ?response_type=code
  &client_id=sa_client_YOUR_CLIENT_ID
  &redirect_uri=https://yourapp.com/callback
  &scope=openid%20profile%20email%20offline_access
  &state=RANDOM_CSRF_STATE
  &nonce=RANDOM_OIDC_NONCE
  &code_challenge=BASE64URL_SHA256_VERIFIER
  &code_challenge_method=S256
```

SmartAccess はユーザーをホステッド SmartAccess ログイン UI（`access.verifik.co/sign-in/<projectId>?oidc_req=<requestId>`）へリダイレクトします。ユーザーが認証（および必要な場合は TOTP MFA や生体 Step-Up）を完了すると、ログイン UI は以下のエンドポイントで認可を完了します。

```http
POST https://api.verifik.co/oauth2/authorize/complete
Authorization: Bearer <END_USER_SESSION_JWT>
Content-Type: application/json
```

```json
{
  "requestId": "OIDC_REQUEST_ID"
}
```

> `mfaPolicy` が `"required"` の場合、またはユーザーがすでに TOTP MFA を登録済みでまだ第 2 要素を完了していない場合（`mfaPending: true`）、`/oauth2/authorize/complete` は TOTP 検証によってセッションが `acr: "aal2"` にアップグレードされるまで **`403` (`mfa_required`)** で拒否します。

成功すると、ブラウザは `redirect_uri?code=<AUTH_CODE>&state=<STATE>` へリダイレクトされます。

---

### 2. 認可コードをトークンと交換

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "authorization_code",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "client_secret": "sa_secret_OPTIONAL_FOR_PUBLIC_CLIENTS",
  "code": "AUTHORIZATION_CODE",
  "redirect_uri": "https://yourapp.com/callback",
  "code_verifier": "ORIGINAL_PKCE_CODE_VERIFIER"
}
```

**レスポンス:**

```json
{
  "access_token": "<ES256_ACCESS_JWT>",
  "token_type": "Bearer",
  "expires_in": 900,
  "id_token": "<ES256_ID_JWT>",
  "refresh_token": "<OPAQUE_ROTATING_REFRESH_TOKEN>",
  "scope": "openid profile email offline_access"
}
```

---

### 3. リフレッシュトークンと再利用検知

`offline_access` が付与されている場合、リフレッシュトークンを新しいトークンペアと交換できます。

```http
POST https://api.verifik.co/oauth2/token
Content-Type: application/json
```

```json
{
  "grant_type": "refresh_token",
  "client_id": "sa_client_YOUR_CLIENT_ID",
  "refresh_token": "<CURRENT_REFRESH_TOKEN>"
}
```

更新を呼び出すたびにリフレッシュトークンが **ローテーション** され、以前のトークンは使用済みになります。すでにローテーション済みのリフレッシュトークンが再利用（リプレイ）された場合、SmartAccess はトークン窃取を封じ込めるために **リフレッシュトークンファミリー全体と紐づく `AuthSession` を自動的に失効** させます。

---

## 標準 OIDC サポートエンドポイント

| エンドポイント | メソッド | 認証 | 用途 |
| --- | --- | --- | --- |
| `/oauth2/userinfo` | `GET`、`POST` | `Authorization: Bearer <access_token>` | トークンに付与されたスコープ内の標準 OIDC クレーム（`sub`、`email`、`email_verified`、`phone_number`、`phone_number_verified`、`name`）を返却します |
| `/oauth2/introspect` | `POST` | クライアント認証情報 | RFC 7662 トークンイントロスペクション（`{ active, sub, scope, exp, sid, amr, acr }`） |
| `/oauth2/revoke` | `POST` | クライアント認証情報 | RFC 7009 トークン失効（リフレッシュトークンファミリーおよび紐づく `AuthSession` を失効） |
| `/oauth2/logout` | `GET`、`POST` | `id_token_hint` + `post_logout_redirect_uri` | RP-Initiated Logout — `AuthSession` を失効させ、登録済みの `postLogoutRedirectUris` へリダイレクトします |

すべての `/oauth2/*` ルートには `/v3/oauth2/*` エイリアスも用意されています。

---

## オペレーター向け OAuth クライアント & JWKS 管理

**SmartAccess Project Detail** ページから視覚的に管理するか、オペレーター JWT（`smartAccess:read` / `smartAccess:update`）を使ってプロジェクト単位の OIDC 設定をプログラマブルに管理できます。

| エンドポイント | メソッド | 説明 |
| --- | --- | --- |
| `/v3/oidc/clients/:projectFlowId` | `GET` | OIDC 設定（`clientId`、`redirectUris`、`postLogoutRedirectUris`、`allowedScopes`、`requirePkce`、ディスカバリおよび JWKS URL）を取得 |
| `/v3/oidc/clients/:projectFlowId` | `PUT` | OIDC の有効化/無効化、`redirectUris`、`postLogoutRedirectUris`、`allowedScopes`、`requirePkce`、`idTokenTtlSeconds`、`refreshTokenTtlSeconds` を更新 |
| `/v3/oidc/clients/:projectFlowId/rotate-secret` | `POST` | コンフィデンシャル `client_secret` を生成またはローテーション（1 回のみ返却され、保存時は SHA-256 ハッシュ化） |
| `/v3/oidc/jwks/rotate` | `POST` | 重複移行期間中も旧鍵を `/.well-known/jwks.json` に公開したまま新しいアクティブ ES256 署名鍵を生成 |
