---
id: step-up-authentication
title: GA Step-Up 認証 API
description: 5 つの検証要素（パスキー、TOTP、顔ライブネス、HumanID、政府 KYC）と ES256 JWKS 証明トークンによるフェイルクローズ AAL2 チャレンジで高リスク操作（振込、出金、ロール変更）を保護します
slug: /access/step-up-authentication
---

# GA Step-Up 認証 API

**Step-Up 認証 API** を使うと、プライマリログインに SmartAccess を使用していないアプリケーションを含むあらゆるバックエンドで、機密操作（銀行振込、出金承認、メールアドレス変更、アカウント削除など）を正確なアクションペイロードに紐づいた **フェイルクローズ暗号チャレンジ** で保護できます。

---

## アクションバインド Step-Up の仕組み

1. バックエンドが `actionType` と `actionMetadata`（例: `{ "amount": 2500, "currency": "USD", "beneficiary": "acct_99" }`）を指定して `POST /v3/auth/step-up` を呼び出します。
2. Verifik は正規化された `{ actionType, actionMetadata }` に対する決定論的な SHA-256 **`actionHash`** を算出し、短命の `challengeId`（`60`–`900` 秒、デフォルト `300`）およびホステッド `challengeUrl`（`https://access.verifik.co/step-up/:challengeId`）を返します。
3. エンドユーザーはホステッド UI（またはカスタムクライアント）上で、**5 種類のサポート対象 Step-Up 要素**（`passkey`、`totp`、`face_liveness`、`human_id`、`kyc`）のいずれかを使って検証を完了します。
4. Verifik はチャレンジを `pending` から `completed` へアトミックに遷移させ（競合による二重発行および証明リプレイを防止）、**`/.well-known/jwks.json` に公開されているローテーション鍵で署名された 5 分間有効の ES256 Step-Up Proof JWT**（`typ: "verifik.step_up+jwt"`）を発行するとともに、署名付き **`auth.step_up_completed`** Webhook を送信します。
5. 検証済みの `returnUrl` が設定されている場合、ホステッド UI は `<returnUrl>?step_up_proof=<JWT>&challenge_id=<CHALLENGE_ID>` へリダイレクトします。バックエンドは JWKS でオフライン検証するか `POST /v3/auth/step-up/verify` を呼び出し、暗号署名、`expectedSub`、および `action_hash` が実行対象のトランザクションと一致していることを確認します。

---

## エンドポイント

| エンドポイント | メソッド | 認証 | 用途 |
| --- | --- | --- | --- |
| `/v3/auth/step-up` | `POST` | オペレーター JWT (`smartAccess:update`) | アクションバインド Step-Up チャレンジを作成 |
| `/v3/auth/step-up/self` | `POST` | エンドユーザー JWT | セルフサービス Step-Up チャレンジを作成（`action_type`: `account.sessions.revoke_all`、`account.passkey.register`、`account.passkey.delete`） |
| `/v3/auth/step-up/:id` | `GET` | オペレーター JWT (`smartAccess:read`) | チャレンジ状態（`pending`、`completed`、`expired`、`failed`）、`verifiedMethod`、`amr`、`sandbox` を確認 |
| `/v3/auth/step-up/:id/inspect` | `GET` | エンドユーザー JWT | チャレンジのブランディング、`allowedMethods`、`availableForUser` の要素別利用可否、`sandbox` を取得 |
| `/v3/auth/step-up/:id/passkey/options` | `POST` | エンドユーザー JWT | パスキー Step-Up 用のユーザースコープ WebAuthn アサーションオプション（`rpId` および制限済み `allowCredentials`）を生成 |
| `/v3/auth/step-up/:id/complete` | `POST` | エンドユーザー JWT | 許可された 5 要素のいずれかを検証し ES256 `proofToken` を発行（チャレンジ + IP あたり `60 秒` に `10` 回まで） |
| `/v3/auth/step-up/verify` | `POST` | オペレーター JWT (`smartAccess:read`) | `proofToken`、`expectedActionType`、`expectedActionMetadata` / `expectedActionHash`、`expectedSub`、`sandbox` のサーバー側検証 |

---

## サポートされる Step-Up 検証方式 (`allowedMethods`)

各チャレンジでは、5 つのサポート方式から `allowedMethods`（デフォルト `["passkey", "totp"]`）を指定します。

| 方式 | 要素 | 結果 `amr` | 検証ルール |
| --- | --- | --- | --- |
| `totp` | RFC 6238 認証アプリまたはリカバリーコード | `["otp"]` または `["rec"]` | 6 桁 TOTP コード（±30 秒ウィンドウ、アトミックステップリプレイ防止）または 8 文字の使い捨てリカバリーコードを検証 |
| `passkey` | FIDO2 / WebAuthn パスキー | `["hwk", "uv"]` | `allowCredentials` をサインイン中の `AuthUser` に厳密限定し、そのユーザーに紐づくアサーションを検証 |
| `face_liveness` | パッシブ顔ライブネス + 1:1 照合 | `["bio", "face"]` | ライブなりすまし防止ライブネスとユーザーの登録済み顔参照に対する 1:1 顔比較を実行（顔未登録時はフェイルクローズ） |
| `human_id` | ゼロ知識 HumanAuthn 証明 | `["bio", "zkp"]` | 登録済みゼロ知識 HumanID 証明 + ライブセルフィー、HumanID 証明文字列/QR + ライブセルフィー、または新鮮な `biometricValidationId`（`<= 15 分`）をテナント・プロジェクト・主体照合およびアトミックリプレイ防止付きで検証 |
| `kyc` | 検証済み公的本人確認 (KYC) | `["kyc", "idv"]` | 同一ユーザー・プロジェクトに属する最新（`<= 15 分`）の `COMPLETED` オンボーディング `AppRegistration` と未置換の `ACTIVE` `DocumentValidation`（または明示的な手動 KYC 完了承認）を単回使用のリプレイ防止付きで確認（`409:step_up_proof_replayed`、`410:kyc_proof_expired`） |

---

## ステップバイステップ API フロー

### 1. チャレンジの作成（オペレーターバックエンド）

```http
POST https://api.verifik.co/v3/auth/step-up
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "projectFlowId": "YOUR_PROJECT_FLOW_ID",
  "authUserId": "AUTH_USER_ID",
  "actionType": "wire_transfer",
  "actionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
  "returnUrl": "https://your-app.example.com/smart-access-callback",
  "ttlSeconds": 300
}
```

- 主体バインディングのため、`authUserId`、`externalUserId`、または `email` のいずれか 1 つ以上が必須です。未バインドのチャレンジはフェイルクローズ（`403:step_up_subject_mismatch`）します。
- `returnUrl` を指定する場合は `https://`（ローカル開発時は `http://localhost` / `http://127.0.0.1`）である必要があり、そのオリジンは `ProjectFlow` の `integrations.redirectUrl` または `oauth.redirectUris` と一致している必要があります。

**レスポンス (`201 Created`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "authUserId": "AUTH_USER_ID",
    "externalUserId": null,
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:05:00.000Z",
    "challengeUrl": "https://access.verifik.co/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21"
  }
}
```

### 2. チャレンジと利用可能方式の検査（エンドユーザー）

```http
GET https://api.verifik.co/v3/auth/step-up/stpu_4f9b0c2e8a1d7c6b5e4a3f21/inspect
Authorization: Bearer <END_USER_JWT>
```

**レスポンス (`200 OK`):**

```json
{
  "data": {
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "status": "pending",
    "projectId": "YOUR_PROJECT_ID",
    "projectFlowId": "YOUR_PROJECT_FLOW_ID",
    "projectName": "Acme Banking",
    "branding": {},
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "allowedMethods": ["passkey", "totp", "face_liveness", "human_id", "kyc"],
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "availableForUser": {
      "totp": true,
      "passkey": true,
      "face_liveness": true,
      "human_id": false,
      "kyc": true
    },
    "sandbox": false,
    "expiresAt": "2026-12-10T20:05:00.000Z"
  }
}
```

### 3. チャレンジの完了（5 要素）

ユーザーをホステッド `challengeUrl`（`https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>`）へリダイレクトするか、API または [`@verifik/access`](/verifik-ja/access/sdks/core) から直接 `POST /v3/auth/step-up/:challengeId/complete` を呼び出します。

5 つの検証方式（`passkey`、`totp`、`face_liveness`、`human_id`、`kyc`）の正確なリクエスト/レスポンスペイロード、ホステッド UI の挙動、エラーコードは **[Step-Up 検証方式](/verifik-ja/access/step-up-methods)** に詳述されています。

---

## アクション実行前の証明検証

### サーバー側 API 検証

```http
POST https://api.verifik.co/v3/auth/step-up/verify
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "proofToken": "<ES256_PROOF_JWT>",
  "expectedActionType": "wire_transfer",
  "expectedActionMetadata": {
    "amount": 2500,
    "currency": "USD",
    "beneficiary": "acct_99"
  },
  "expectedSub": "AUTH_USER_ID"
}
```

*(`expectedActionMetadata` の代わりに `expectedActionHash` を直接渡すこともできます。)*

**レスポンス (`200 OK`):**

```json
{
  "data": {
    "valid": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "sub": "AUTH_USER_ID",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "verifiedMethod": "face_liveness",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "verifiedAt": "2026-12-10T20:01:00.000Z"
  }
}
```

> **サンドボックス / デモモード (`sandbox: true | false`):** `complete`、`inspect`、`getChallenge`（`GET /v3/auth/step-up/:id`）、`verify`、および `auth.step_up_completed` Webhook はすべて `sandbox: true | false` を返します。本番環境のデモプロジェクトで `project.demoMode` が有効な場合、Step-Up 証明は `sandbox: true` を設定し、ライブ顔照合および KYC 鮮度チェックをスキップします。本番バックエンドは `sandbox === true` の証明を必ず拒否する必要があります（`@verifik/access` および `@verifik/access-nextjs` のデフォルトは `allowSandbox: false`）。

`actionMetadata` のいずれかのフィールドが改ざんされていた場合（例: `amount` を `2500` から `25000` に変更）、検証は **`403` (`step_up_action_hash_mismatch`)** でフェイルクローズします。

### ES256 JWKS によるオフライン検証 (Node.js)

`@verifik/access` の [`verifyStepUpProofToken`](/verifik-ja/access/sdks/core) または標準の JOSE ライブラリを使用します。

```js
import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(new URL("https://api.verifik.co/.well-known/jwks.json"));

export async function verifyStepUpProof(proofToken, projectId, expectedActionHash) {
  const { payload } = await jwtVerify(proofToken, JWKS, {
    issuer: "https://api.verifik.co",
    audience: projectId,
    algorithms: ["ES256"],
  });

  if (payload.typ !== "verifik.step_up+jwt" || payload.action_hash !== expectedActionHash) {
    throw new Error("無効または一致しない step-up 証明です");
  }
  if (payload.sandbox === true) {
    throw new Error("本番環境ではサンドボックス step-up 証明は拒否されます");
  }
  return payload;
}
```

---

## 関連ガイド & コンソールテスト

- **[Step-Up 検証方式](/verifik-ja/access/step-up-methods)** — `passkey`、`totp`、`face_liveness`、`human_id`、`kyc` の詳細ペイロード、ホステッド `/step-up/:challengeId` UX、エラーコード。
- **[コンソール設定ウィザード & プレイグラウンド](/verifik-ja/access/console-setup-and-playground)** — Project Detail → **Security** 内でチャレンジ作成、`/smart-access-callback` 証明検査、`POST /v3/auth/step-up/verify` を対話的にテスト。
- **[SmartAccess SDK (`@verifik/access*`)](/verifik-ja/access/sdks)** — クライアント `launchStepUp`、React `useStepUp()` / `<StepUpGuard>`、Next.js `requireStepUp()`、Angular `verifikStepUpGuard()`。
