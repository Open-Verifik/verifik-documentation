---
id: step-up-methods
title: Step-Up 検証方式
description: SmartAccess Step-Up の全 5 検証要素（passkey、totp、face_liveness、human_id、kyc）、正確な完了ペイロード、ホステッド /step-up/:challengeId UX、エラーコードの詳細解説
slug: /access/step-up-methods
---

# Step-Up 検証方式

すべての [Step-Up チャレンジ](/verifik-ja/access/step-up-authentication) は、**サポートされる 5 つの AAL2 検証要素** から `allowedMethods`（デフォルト `["passkey", "totp"]`）を指定します。完了呼び出しはすべて次のエンドポイントに対して行います。

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/complete
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

レート制限: チャレンジ + IP あたり `60` 秒間に `10` リクエスト。

---

## 検証要素の概要

| 方式 | 要素 | 結果 `amr` | 主体および適格性ルール |
| --- | --- | --- | --- |
| `passkey` | FIDO2 / WebAuthn パスキー | `["hwk", "uv"]` | チャレンジ対象プロジェクト内でサインイン中の `AuthUser` に厳密に紐づく有効な `PasskeyCredential` をアサートします |
| `totp` | RFC 6238 認証アプリまたはリカバリーコード | `["otp"]` または `["rec"]` | 6 桁の TOTP コード（±30 秒ウィンドウ、アトミックステップリプレイ防止）または 8 文字の使い捨てリカバリーコードを検証します |
| `face_liveness` | パッシブ顔ライブネス + 1:1 比較 | `["bio", "face"]` | 呼び出し元の登録済み顔参照に対してライブなりすまし防止ライブネスおよび 1:1 顔比較を実行します（顔未登録の場合はフェイルクローズ） |
| `human_id` | ゼロ知識 HumanAuthn 証明 | `["bio", "zkp"]` | テナント/主体チェックおよびアトミックリプレイ防止付きで、登録済みゼロ知識 HumanID 証明 + ライブセルフィー、HumanID 証明文字列/QR + ライブセルフィー、または新鮮な `biometricValidationId`（`<= 15` 分）を検証します |
| `kyc` | 検証済み公的 KYC | `["kyc", "idv"]` | 同一ユーザー・プロジェクトに属する最新（`<= 15` 分）の `COMPLETED` オンボーディング `AppRegistration` と未置換の `ACTIVE` `DocumentValidation`（または明示的な手動 KYC 承認）を単回使用のリプレイ防止付きで確認します |

---

## 1. `passkey` (WebAuthn アサーション)

まず `allowCredentials` がサインイン中ユーザーのみに厳密限定されるよう、ユーザースコープのアサーションオプションを取得します。

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/passkey/options
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

返却された `data.options`（必ずサーバーが返した `options.rpId` と `options.allowCredentials` を使用）を `navigator.credentials.get(...)` に渡し、次を送信します。

```json
{
  "method": "passkey",
  "passkeyChallengeId": "RETURNED_PASSKEY_CHALLENGE_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- `404` アサーションエラー発生時、ホステッド UI はブラウザが削除済み資格情報を整理できるよう `try/catch` 内で `PublicKeyCredential.signalUnknownCredential({ rpId: serverRpId, credentialId })` を呼び出します。

---

## 2. `totp` (6 桁 TOTP または 8 文字リカバリーコード)

```json
{
  "method": "totp",
  "code": "123456"
}
```

- 6 桁の TOTP コード（`amr: ["otp"]`）または 8 文字の使い捨てリカバリーコード（`amr: ["rec"]`、例: `ABCD-EFGH`）を受け付けます。
- 同じ 30 秒ウィンドウ内で TOTP コードを再利用すると `403:totp_code_replayed` が返却され、5 回連続で失敗すると 5 分間のロックアウト（`429:mfa_locked_out`）が発生します。

---

## 3. `face_liveness` (ライブセルフィー + 1:1 顔照合)

```json
{
  "method": "face_liveness",
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

*(`faceBase64` または `selfie` フィールドも受け付けます。)*

- プロジェクトまたはリンクされたオンボーディングプロジェクト内にあるユーザーの `Person`、`AppRegistration`、`BiometricValidation` レコードから解決された登録済み顔参照に対して、パッシブライブネス PAD と 1:1 顔比較を実行します。
- 登録済み顔参照が存在しない場合は `403:face_not_enrolled`、なりすまし攻撃（Presentation Attack）検知時は `403:liveness_failed`、類似度がしきい値未満の場合は `403:face_mismatch` でフェイルクローズします。

---

## 4. `human_id` (ゼロ知識 HumanAuthn)

検証済みの 3 種類の HumanID 証明モードのいずれかを送信します。

### モード A: 登録済み HumanID + ライブセルフィー

呼び出し元の `AuthUser` / `AppRegistration` にすでに紐づいている暗号化 HumanID 証明を使用します。

```json
{
  "method": "human_id",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

### モード B: HumanID 証明文字列または QR 画像 + ライブセルフィー

```json
{
  "method": "human_id",
  "humanIdToken": "<HUMAN_ID_PROOF_STRING>",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

あるいはライブセルフィーとともにサーバー側で HumanID 証明 QR 画像をデコードするために `"qrImageBase64": "data:image/png;base64,..."` を渡すこともできます。

> **生体セルフィー必須:** ライブセルフィー（`image`、`faceBase64`、または `selfie`）なしで `humanIdToken` のみを送信すると、**`400` (`humanid_proof_requires_biometric`)** でフェイルクローズ拒否されます。

### モード C: 新鮮な `BiometricValidation` ID (`<= 15` 分)

```json
{
  "method": "human_id",
  "biometricValidationId": "BIOMETRIC_VALIDATION_ID"
}
```

すべての `human_id` モードでテナント/プロジェクトスコープ、主体一致、15 分間の証明鮮度、およびアトミックな単回使用リプレイ防止（再利用時は `409:step_up_proof_replayed` を返却）が強制されます。

---

## 5. `kyc` (検証済み公的 KYC)

```json
{
  "method": "kyc",
  "documentNumber": "10000001",
  "appRegistrationId": "OPTIONAL_APP_REGISTRATION_ID",
  "documentValidationId": "OPTIONAL_DOCUMENT_VALIDATION_ID"
}
```

- `"method": "kyc"` 以外の項目はすべて任意です。
- 省略した場合、Verifik はプロジェクトまたはリンクされたオンボーディングプロジェクト内から、未置換の `ACTIVE` `DocumentValidation`（または明示的な手動 KYC 完了承認）を備えた呼び出し元の最新の `COMPLETED` `AppRegistration` を特定します。
- **15 分間の鮮度ウィンドウと KYC 専用生体種別:** 対象の KYC 検証は過去 **15 分以内** に完了している必要があり（それより古い記録は `410:kyc_proof_expired` で失敗）、KYC 連携の生体検証種別（`validation`、`onboarding`、`oneTimeLink`）のみが受け付けられます（単独の `login` 生体認証は `kyc` 要素を満たしません）。
- **単回使用リプレイ防止:** 各 KYC 証明は最大 1 回の Step-Up チャレンジのみを完了でき、同じ KYC 記録を再利用すると `409:step_up_proof_replayed` が返却されます。
- `documentNumber` を指定した場合は、検証済み `DocumentValidation` との大文字・小文字を区別しない完全一致が強制されます（不一致時は `403:kyc_document_mismatch`）。
- **デモモード (`project.demoMode`):** 本番環境で `project.demoMode` が有効な場合、チャレンジと証明は `sandbox: true` を設定し、ライブ顔照合および KYC 鮮度チェックをスキップします。本番バックエンドでは `sandbox !== true` を強制する必要があります。

---

## 完了レスポンス (`200 OK`)

```json
{
  "data": {
    "completed": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "verifiedMethod": "face_liveness",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "proofToken": "<ES256_PROOF_JWT>",
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:06:00.000Z"
  }
}
```

`sandbox: true | false` は `complete`、`inspect`、`getChallenge`（`GET /v3/auth/step-up/:id`）、`verify`、および `auth.step_up_completed` Webhook ペイロードで返却されます（`project.demoMode` が有効な場合は `sandbox: true`）。

---

## ホステッド `/step-up/:challengeId` UX

ユーザーを `challengeUrl` へ直接リダイレクトしてください。

```text
https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>
```

- **トークン衛生:** 読み込み時に `?token=` を取得し、`history.replaceState` で即座に URL から除去します（未指定時は `localStorage.getItem("accessToken")` にフォールバック）。
- **アクセシブルな方式スイッチャー:** 非色覚依存の `border-block-end` インジケーター、ライト/ダーク WCAG AA コントラスト、`availableForUser` の要素利用可否ヒントを備えたキーボード操作対応の `role="tablist"` にすべての `allowedMethods` を表示します。
- **ページ内カメラ、WebAuthn & QR:** `face_liveness` / `human_id` 向けの楕円ガイド・ファイルアップロードフォールバック付き内蔵 WebRTC カメラキャプチャ（`facingMode: "user"`）、`passkey` 向けの `AbortController` 管理 WebAuthn、`human_id` 向けのクライアント側 QR デコード（`zxing-wasm`）を備えています。
- **リダイレクト / `postMessage`:** `returnUrl` が設定されている場合、`<returnUrl>?step_up_proof=<ES256_PROOF_JWT>&challenge_id=<CHALLENGE_ID>` へリダイレクトします（または `@verifik/access` `launchStepUp` を用いてポップアップの opener へメッセージを送信します）。

---

## エラーコードリファレンス

| HTTP | コード | 原因 |
| --- | --- | --- |
| `400` | `invalid_return_url` | `returnUrl` が HTTPS（または localhost）でない、あるいはオリジンが `redirectUrl` / `oauth.redirectUris` に含まれない |
| `400` | `missing_face_image` / `invalid_face_image` | `face_liveness` または `human_id` 用の Base64 セルフィーの欠落または不正な形式 |
| `400` | `missing_human_id_proof` | 登録済み HumanID 証明、`humanIdToken`、`qrImageBase64`、`biometricValidationId` のいずれも提供されていない |
| `400` | `humanid_proof_requires_biometric` | ライブセルフィー（`image`、`faceBase64`、または `selfie`）なしで `humanIdToken` が送信された |
| `401` | `end_user_session_required` / `session_invalid` | エンドユーザー `AuthSession` JWT の欠落、期限切れ、または失効 |
| `403` | `step_up_subject_mismatch` / `step_up_tenant_mismatch` | 呼び出し元ユーザーまたは証明レコードが別の `AuthUser`、プロジェクト、またはクライアントに属している |
| `403` | `step_up_method_not_allowed` | 送信された `method` がチャレンジの `allowedMethods` に含まれていない |
| `403` | `invalid_totp_code` / `totp_code_replayed` / `invalid_recovery_code` | 無効または使用済みの TOTP / リカバリーコード |
| `403` | `face_not_enrolled` / `liveness_failed` / `face_mismatch` | 登録済み顔参照がない、ライブネス PAD に失敗、または 1:1 顔比較が不一致 |
| `403` | `human_id_not_verified` / `human_id_not_validated` | HumanID 証明の復号に失敗、または紐づく `BiometricValidation` が未検証 |
| `403` | `kyc_not_completed` / `kyc_not_validated` / `kyc_document_mismatch` | `ACTIVE` な `DocumentValidation`（または手動承認）を持つ `COMPLETED` `AppRegistration` が存在しない、あるいは `documentNumber` が不一致 |
| `403` | `step_up_action_hash_mismatch` / `step_up_action_mismatch` | 証明トークンが異なるアクション種別または改変された `actionMetadata` に対して発行されている |
| `404` | `step_up_not_found` / `mfa_not_enrolled` / `kyc_record_not_found` | チャレンジ、TOTP 要素、または KYC レコードが存在しない |
| `409` | `step_up_already_completed` / `step_up_proof_replayed` | チャレンジが完了済み、または使い捨ての `biometricValidationId` / KYC 証明が再利用された |
| `410` | `step_up_expired` / `human_id_proof_expired` / `kyc_proof_expired` | チャレンジの TTL 超過、または HumanID / KYC 証明が 15 分以上経過 |
| `429` | `mfa_locked_out` | 5 回連続で TOTP 認証に失敗し 5 分間のロックアウトが発動 |

---

## 関連ガイド

- [GA Step-Up 認証 API](/verifik-ja/access/step-up-authentication)
- [コンソール設定ウィザード & プレイグラウンド](/verifik-ja/access/console-setup-and-playground)
- [SmartAccess SDK (`@verifik/access*`)](/verifik-ja/access/sdks)
