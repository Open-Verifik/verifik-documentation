---
id: core
title: Core SDK (@verifik/access)
sidebar_label: "コア SDK (@verifik/access)"
description: SmartAccess OIDC + PKCE、オフライン ES256 JWKS、WebAuthn パスキー、5 要素 Step-Up 認証、セルフサービスセッション、TOTP MFA 向けの依存関係ゼロの TypeScript クライアント
slug: /access/sdks/core
---

# Core SDK (`@verifik/access`)

`@verifik/access` はブラウザ、Node.js `>= 18`、Edge ランタイム向けの依存関係ゼロの TypeScript 基盤パッケージ（minify + gzip で約 `9.2 KB`）です。すべてのフレームワークパッケージ（`@verifik/access-react`、`@verifik/access-nextjs`、`@verifik/access-angular`）はこれを土台に構築されています。

```bash
npm install @verifik/access
```

---

## 1. クライアント初期化とトークンストレージ

SmartAccess プロジェクトのエンドポイントと任意の `StorageAdapter` を指定して `VerifikAccessClient` を構成します。

```ts
import {
  VerifikAccessClient,
  MemoryTokenStore,
  SessionStorageTokenStore,
} from "@verifik/access";

const access = new VerifikAccessClient({
  baseUrl: "https://api.verifik.co",
  accessAppUrl: "https://access.verifik.co",
  clientId: "sa_client_YOUR_CLIENT_ID",
  redirectUri: "https://your-app.example.com/callback",
  // デフォルトは MemoryTokenStore。SessionStorageTokenStore は SSR 安全です
  storage: new MemoryTokenStore(),
});
```

### 設定オプション (`VerifikAccessClientConfig`)

| オプション | デフォルト | 説明 |
| --- | --- | --- |
| `baseUrl` | `"https://api.verifik.co"` | Verifik API ベース URL |
| `accessAppUrl` | `"https://access.verifik.co"` | ホステッド SmartAccess UI オリジン（`launchStepUp` で使用） |
| `clientId` | — | OAuth 2.0 / OIDC `client_id` |
| `clientSecret` | — | コンフィデンシャルクライアントシークレット（サーバー/BFF 専用。ブラウザには絶対に配信しないでください） |
| `redirectUri` | — | デフォルトの OAuth 2.0 コールバック URL |
| `issuer` | `baseUrl` | JWT 検証時に期待される OIDC `iss` クレーム |
| `apiKey` | — | サーバー側の `createChallenge`、`getChallenge`、`verifyProof` 用の任意オペレーター JWT |
| `fetch` | `globalThis.fetch` | カスタム `fetch` 実装 |
| `storage` | `new MemoryTokenStore()` | `StorageAdapter` 実装（`getItem`、`setItem`、`removeItem`） |
| `storagePrefix` | `"verifik:access:"` | `storage` 内のキー接頭辞 |
| `jwksCacheTtlMs` | `300_000` | `JwksClient` のキャッシュ TTL（ミリ秒） |
| `crypto` | `globalThis.crypto` | カスタム Web Crypto 実装 |

### ストレージアダプターとトークンヘルパー

- `MemoryTokenStore` — インメモリ `Map`（デフォルト。XSS によるトークン永続化に対して最も安全です）。
- `SessionStorageTokenStore` — `sessionStorage` が利用できない環境ではメモリへ安全にフォールバックする SSR 対応 `sessionStorage` ラッパー。
- `StorageAdapter` — カスタムストア用の `{ getItem, setItem, removeItem }` インターフェース。
- `client.getTokens()` / `client.setTokens(tokens)` — 保存済みの `StoredTokenSet`（`{ accessToken, tokenType, expiresAt?, refreshToken?, idToken?, scope? }`）を読み取りまたは上書きします。

---

## 2. OIDC + PKCE (`S256`)

```ts
// 1. PKCE S256 認可 URL を生成し { state, nonce, codeVerifier } を保存
const { url, state, nonce, codeVerifier } = await access.createAuthorizeUrl({
  scope: "openid profile email offline_access",
});
window.location.assign(url);

// 2. state/nonce を検証し、認可コードを交換、ES256 id_token を検証してトークンを保存
const { tokens, idTokenClaims } = await access.handleCallback(window.location.href);

// 3. トークン更新、UserInfo 取得、トークン失効、または RP-Initiated Logout URL 生成
const refreshed = await access.refreshTokens();
const userInfo = await access.getUserInfo();
await access.revokeToken(refreshed.refresh_token, "refresh_token");

const logoutUrl = access.buildLogoutUrl({
  idTokenHint: tokens.id_token,
  postLogoutRedirectUri: "https://your-app.example.com/",
});
```

`VerifikAccessClient` で利用可能な OIDC メソッド:
- `getDiscovery()` — `/.well-known/openid-configuration` を取得します。
- `createAuthorizeUrl(options?)` — `redirectUri`、`scope`、`state`、`nonce`、`codeVerifier`、`prompt`、`loginHint`、`acrValues`、`extraParams`、`saveTransaction` をサポートします。
- `handleCallback(callbackUrlOrParams, options?)` — `state` を検証し、認可コードを交換して、JWKS により `id_token` を検証します。
- `exchangeCode({ code, codeVerifier, redirectUri?, clientId?, clientSecret? })` — 低レベルなトークン交換を行います。
- `refreshTokens(refreshToken?, options?)` — トークンをローテーション更新します（`{ persistTokens?, clientId?, clientSecret? }`）。
- `revokeToken(token?, tokenTypeHint?)` — `"access_token"` または `"refresh_token"` を失効させます。
- `getUserInfo(accessToken?)` — `/oauth2/userinfo` を呼び出します。
- `buildLogoutUrl(options?)` — `/oauth2/logout` URL を構築します（`idTokenHint`、`postLogoutRedirectUri`、`state`）。

---

## 3. オフライン ES256 JWKS と JWT 検証

自動 JWKS キャッシュと未知の `kid` の自動再取得を備えた Web Crypto（`ES256` / ECDSA P-256）を使用し、OIDC `id_token` と Step-Up `verifik.step_up+jwt` 証明トークンをオフライン検証できます。

```ts
import {
  JwksClient,
  verifyJwt,
  verifyIdToken,
  verifyStepUpProofToken,
  computeActionHash,
  decodeJwt,
} from "@verifik/access";

// クライアントインスタンス経由（client.jwks と client.issuer を自動使用）
const idClaims = await access.verifyIdToken(tokens.id_token!);

const stepUpClaims = await access.verifyStepUpProofToken(proofToken, {
  audience: "YOUR_PROJECT_ID",
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  requiredAcr: "aal2",
  allowSandbox: false, // デフォルトでフェイルクローズ: sandbox: true の証明を 403 sandbox_proof_rejected で拒否
});

// または VerifikAccessClient を使わずに単体利用
const jwks = new JwksClient({ jwksUri: "https://api.verifik.co/.well-known/jwks.json" });
const { header, claims } = await verifyJwt(tokens.id_token!, {
  jwksClient: jwks,
  issuer: "https://api.verifik.co",
  audience: "sa_client_YOUR_CLIENT_ID",
});
```

エクスポートされている JWT & ハッシュ用ヘルパー:
- `JwksClient` (`{ jwksUri, cacheTtlMs?, fetch?, crypto? }`)
- `verifyJwt(token, options)` · `client.verifyJwt(token, options?)`
- `verifyIdToken(idToken, options)` · `client.verifyIdToken(idToken, options?)`
- `verifyStepUpProofToken(proofToken, options)` · `client.verifyStepUpProofToken(proofToken, options?)`
- `decodeJwt(token)` — 未検証のヘッダー/クレーム参照ヘルパー（署名検証なしでクレームを信頼しないでください）。
- `computeActionHash(actionType, actionMetadata?)` — Verifik バックエンドの Step-Up エンジンと一致する決定論的な正規化 SHA-256 `actionHash` を算出します。

---

## 4. WebAuthn パスキー

```ts
// navigator.credentials.get() を呼ぶ前に conditional mediation の対応状況を検出
const caps = await access.getPasskeyCapabilities();

const authResult = await access.authenticateWithPasskey({
  projectId: "YOUR_PROJECT_ID",
  email: "alex@example.com",
  mediation: caps.conditionalGet ? "conditional" : "optional",
});

// セルフサービスパスキーライフサイクル（サインイン済みエンドユーザーのアクセストークンが必要）
// 403 step_up_required が返された場合は stepUpProof（x-step-up-proof ヘッダー + ボディで送信）を渡す
await access.registerPasskey({ deviceName: "MacBook Pro", stepUpProof });
const { rpId, userId, credentials } = await access.listPasskeys();
await access.renamePasskey(credentials[0]._id, "Work Laptop");
await access.deletePasskey(credentials[0]._id, { stepUpProof });
```

- `getPasskeyCapabilities()` は `PublicKeyCredential.getClientCapabilities()` を安全にラップし、`conditionalGet` などの機能フラグを返します。
- `404` アサーションエラー時、`authenticateWithPasskey()` は `safeSignalUnknownCredential(serverRpId, credentialId)` を呼び出し、ブラウザやパスワードマネージャーが古いパスキーを削除できるようにします。
- 低レベル WebAuthn ヘルパーもエクスポートされています: `parseRequestOptionsFromJSON`、`parseCreationOptionsFromJSON`、`serializeCredential`、`safeSignalAllAcceptedCredentials`、`safeSignalUnknownCredential`。

---

## 5. 5 要素 Step-Up 認証と `launchStepUp`

5 種類の検証方式（`"totp"`、`"passkey"`、`"face_liveness"`、`"human_id"`、`"kyc"`）すべてに対応しています。

```ts
// 1. オペレーターバックエンドがアクションバインドチャレンジを作成（オペレーター apiKey / トークン必須）
const challenge = await access.createChallenge({
  projectId: "YOUR_PROJECT_ID",
  authUserId: "AUTH_USER_ID",
  actionType: "wire_transfer",
  actionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  returnUrl: "https://your-app.example.com/smart-access-callback",
});

// 2. 方法 A: ホステッドポップアップ / リダイレクト UI（validateOrigin で postMessage を検証）
const { proofToken } = await access.launchStepUp({
  challengeId: challenge.challengeId,
  mode: "popup",
});

// 2. 方法 B: 直接 API 完了（エンドユーザー JWT）
const inspected = await access.inspectChallenge(challenge.challengeId);
const passkeyOpts = await access.getPasskeyOptions(challenge.challengeId);
await access.completeChallenge(challenge.challengeId, { method: "totp", code: "123456" });
await access.completeChallenge(challenge.challengeId, { method: "face_liveness", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "human_id", image: selfieDataUrl });
await access.completeChallenge(challenge.challengeId, { method: "kyc", documentNumber: "10000001" });

// 3. オペレーターバックエンドで証明をサーバー検証（または verifyStepUpProofToken でオフライン検証）
const verified = await access.verifyProof({
  proofToken,
  expectedActionType: "wire_transfer",
  expectedActionMetadata: { amount: 2500, currency: "USD", beneficiary: "acct_99" },
  expectedSub: "AUTH_USER_ID",
  allowSandbox: false, // デフォルトでフェイルクローズ。明示的なデモ/テスト用バックエンドでのみ true を指定
});

// 4. エンドユーザー向けセルフサービス Step-Up チャレンジ (POST /v3/auth/step-up/self)
const selfChallenge = await access.createSelfChallenge("account.passkey.register");
const selfResult = await access.launchStepUp({ challengeId: selfChallenge.challengeId, mode: "popup" });
await access.registerPasskey({ deviceName: "業務用キー", stepUpProof: selfResult.proofToken });
```

- `createSelfChallenge(actionType, options?, accessToken?)` — セルフサービス操作（`"account.sessions.revoke_all"`、`"account.passkey.register"`、`"account.passkey.delete"`）のために `POST /v3/auth/step-up/self` を呼び出します。
- `getChallenge(challengeId, operatorToken?)` — チャレンジ状態（`pending`、`completed`、`expired`）と `sandbox?: boolean` をポーリングします。
- **フェイルクローズ サンドボックスガード (`allowSandbox`):** `verifyStepUpProofToken` と `verifyProof` はデフォルトで `allowSandbox: false` となり、`sandbox: true` の証明を `VerifikAccessError(403, "sandbox_proof_rejected")` で拒否します。`StepUpChallengeSummary`、`StepUpInspectResponse`、`StepUpCompleteResponse`、`VerifyStepUpProofResponse`、`LaunchStepUpResult` はすべて `sandbox?: boolean` を返します。
- **HumanID のルール:** `"human_id"` はサインイン中の本人の保存済み HumanID を開くため、ライブセルフィー（`image` / `faceBase64` / `selfie`）だけを送信してください。
- すべての完了ペイロードとエラーコードについては [Step-Up 検証方式](/verifik-ja/access/step-up-methods) をご覧ください。

---

## 6. セルフサービスセッションと TOTP MFA

サインイン済みエンドユーザートークン（`client` に保存済み、または末尾の `accessToken` 引数として渡す）が必要です。

### セッション

- `listSessions(query?, accessToken?)` — 呼び出し元の `AuthSessionRecord` 一覧を取得します（`{ status?, page?, limit?, sort? }`）。
- `revokeSession(sessionId, reason?, accessToken?)` — 1 つの有効なセッションを失効させます。
- `revokeAllSessions(options?, accessToken?)` — 有効なセッションを一括失効させます（`{ excludeCurrent?, excludeSessionId?, reason?, stepUpProof? }`。`stepUpProof` を `x-step-up-proof` ヘッダーとボディで送信）。

### TOTP MFA

- `getMfaStatus(accessToken?)` — `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` を返します。
- `enrollTotp(accessToken?)` — `{ factorId, secret, otpauthUri, issuer, accountName }` を返します。
- `confirmTotp(code, accessToken?)` — 登録を確定してセッションを `aal2` へアップグレードし、`10` 個の使い捨て `recoveryCodes` を返します。
- `verifyTotp(code, accessToken?)` — 6 桁の TOTP コードまたは 8 文字のリカバリーコードを検証します。
- `disableTotp(code, accessToken?)` — TOTP を無効化します（`mfaPolicy === "required"` の場合はブロックされます）。
- `regenerateRecoveryCodes(code, accessToken?)` — 10 個の新しいリカバリーコードを発行します。

---

## 7. オリジン安全性、エラー処理、Base64URL ユーティリティ

- **`VerifikAccessError`:** `status: number`、`code: string`、`message: string`、任意の `actionType?: string`（`403:step_up_required` レスポンスから抽出）、および任意の `details?: unknown` を持つ型付き `Error` サブクラスです。
- **オリジンとリダイレクトの安全性:**
  - `validateOrigin(candidate, allowedOrigins)` — 部分文字列や接頭辞によるなりすまし、不透明な `"null"` オリジンを排除し、`string`、`URL`、または `MessageEvent` のオリジンを信頼済みオリジンと厳密比較します。
  - `normalizeOrigin(input)` — 正規化された `http:` / `https:` オリジン文字列または `null` を抽出します。
  - `isSafeRedirectUrl(candidate, allowedOrigins?)` — 安全な相対 `/` パス（`//` や `/\` を除く）または `allowedOrigins` に一致する URL のみを許可します。
- **Base64URL ヘルパー:** `toBase64Url`、`fromBase64Url`、`isUnpaddedBase64Url`、`randomBase64Url`、`sha256Base64Url`。
