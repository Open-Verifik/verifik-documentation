---
id: passkeys-magic-links-mfa
title: パスキー、マジックリンク & TOTP MFA
description: パスワードレス FIDO2/WebAuthn パスキー、同一ブラウザマジックリンク、RFC 6238 認証アプリ MFA、およびホステッド /account/security エンドユーザーセキュリティポータル
slug: /access/passkeys-magic-links-mfa
---

# パスキー、マジックリンク & TOTP MFA

SmartAccess はメール・電話 OTP や生体顔ライブネスに加え、3 つの標準準拠方式とホステッド型セルフサービスセキュリティポータルを提供します。

1. **FIDO2 / WebAuthn パスキー**（`amr: ["hwk", "uv"]`、`acr: "aal2"`）
2. **リアルマジックリンク（Real Magic Links）**（`amr: ["ema", "mlk"]`、任意の同一ブラウザバインディング付き使い捨て暗号化トークン）
3. **RFC 6238 TOTP 認証アプリ MFA**（`amr: [..., "otp"]`、`acr: "aal2"`、使い捨てリカバリーコード 10 個付き）
4. **ホステッドエンドユーザーセキュリティポータル**（`https://access.verifik.co/account/security`）— セッション、パスキー、TOTP MFA のセルフサービス管理

---

## 1. FIDO2 / WebAuthn パスキー

SmartAccess の `ProjectFlow` で `loginSettings.allowPasskeys: true` を有効にすると、エンドユーザーはプラットフォーム認証器（Face ID、Touch ID、Windows Hello、Android Passkeys）やローミングセキュリティキーを登録してサインインできるようになります。

### エンドポイント

保護されたパスキー登録・管理エンドポイント（`register/{options,verify}`、`GET`、`PATCH`、`DELETE`）は `/v3/passkeys/*` と `/v3/auth/passkeys/*` の両方にマウントされており、公開アサーションルート（`authenticate/{options,verify}`）は `/v3/passkeys/*` にマウントされています。

| エンドポイント | メソッド | 認証 | 用途 |
| --- | --- | --- | --- |
| `/v3/passkeys/register/options` · `/v3/auth/passkeys/register/options` | `POST` | エンドユーザー JWT | WebAuthn 登録オプション（`PublicKeyCredentialCreationOptions`）と使い捨て `challengeId` を生成。`account.passkey.register` Step-Up が必要な場合は `stepUpProof` / `x-step-up-proof` をバインド |
| `/v3/passkeys/register/verify` · `/v3/auth/passkeys/register/verify` | `POST` | エンドユーザー JWT | アテステーションとバインドされた使い捨て `stepUpProof` / `x-step-up-proof` を検証し、認証資格情報の公開鍵、`aaguid`、署名カウンターを `AuthUser` に保存 |
| `/v3/passkeys/authenticate/options` | `POST` | 公開（Step-Up 時はエンドユーザー JWT） | WebAuthn アサーションオプションを生成（`projectId`、任意の `email`/`phone` ヒント、または有効なアクティブセッショントークン時のユーザー限定 `allowCredentials`。無効・失効・他プロジェクト・`mfaPending`・`stepUpPending` の Bearer トークンは無視され、匿名のディスカバラブルサインインへ安全にフォールバック） |
| `/v3/passkeys/authenticate/verify` | `POST` | 公開 | WebAuthn アサーションを検証し、署名カウンターのクローン対策を適用して `acr: "aal2"` セッション JWT を発行 |
| `/v3/passkeys` · `/v3/auth/passkeys` | `GET` | エンドユーザーまたはオペレーター JWT | 登録済みパスキー一覧を `{ rpId, userId, credentials }` 形式で取得（`userId` と `credentialId` はパディングなし Base64URL） |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `PATCH` | エンドユーザーまたはオペレーター JWT | パスキーの名前を変更（`{ "deviceName": "..." }` または `{ "nickname": "..." }`、`1`–`120` 文字） |
| `/v3/passkeys/:id` · `/v3/auth/passkeys/:id` | `DELETE` | エンドユーザーまたはオペレーター JWT | パスキー資格情報を失効（`action_type: "account.passkey.delete"` の `403:step_up_required`、`409:last_factor_cannot_be_removed`、`401:session_invalid`） |

### サインインフローの例

```http
POST https://api.verifik.co/v3/passkeys/authenticate/options
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "email": "alex@example.com"
}
```

返却された `data.options`（常にサーバー提供の `options.rpId` を使用）を `navigator.credentials.get(...)` に渡し、得られたアサーションを `/v3/passkeys/authenticate/verify` に送信します。

```json
{
  "challengeId": "RETURNED_CHALLENGE_ID",
  "projectId": "YOUR_PROJECT_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- **`authenticate/options` における安全な匿名フォールバック:** `POST /v3/passkeys/authenticate/options` が無効・期限切れ・失効済み・他プロジェクト・`mfaPending`・または `stepUpPending` の `Authorization: Bearer` トークンを受け取った場合、エラーやユーザー限定資格情報の漏洩を起こさずトークンを無視して匿名のディスカバラブル（discoverable）サインインオプションへ安全にフォールバックします。
- **セルフサービスパスキー Step-Up ガード:** パスキーの登録または削除では `action_type`（`account.passkey.register` または `account.passkey.delete`）付きの **`403` (`step_up_required`)** が返される場合があります。`POST /v3/auth/step-up/self` でセルフサービスチャレンジを作成・完了し、`x-step-up-proof` または `stepUpProof` で証明を送信してください。登録時は `register/options` と `register/verify` が双方の呼び出し間で同一の使い捨て `stepUpProof` をバインドします（再利用時は `409:step_up_proof_replayed`）。最後に残った認証要素を削除すると `409:last_factor_cannot_be_removed`、無効・失効済みセッションは `401:session_invalid` を返します。

### セルフサービスパスキー一覧 & 名前変更レスポンス

`GET /v3/auth/passkeys` は `{ data: { rpId, userId, credentials }, rpId, userId, credentials, total, limit, page, pages }` を返します（一方 `GET /v3/passkeys` はトップレベルの `rpId`、`userId`、`credentials` に加え `data` を配列として維持します）。生の `publicKey` バイト列は一切公開されず、サニタイズされた資格情報レコードには以下が含まれます。

```json
{
  "data": {
    "rpId": "access.verifik.co",
    "userId": "NjZmY...",
    "credentials": [
      {
        "_id": "PASSKEY_RECORD_ID",
        "credentialId": "eHl6...",
        "deviceName": "Chrome on macOS",
        "nickname": "Chrome on macOS",
        "aaguid": "fbfc3007-154e-4ecc-8c0b-6e02055707bd",
        "deviceType": "multiDevice",
        "backedUp": true,
        "transports": ["internal", "hybrid"],
        "rpId": "access.verifik.co",
        "status": "active",
        "createdAt": "2026-12-01T14:22:00.000Z",
        "lastUsedAt": "2026-12-10T18:10:00.000Z"
      }
    ]
  }
}
```

- `userId` およびすべての `credentials[].credentialId` は検証済みの **パディングなし Base64URL** 文字列（`^[A-Za-z0-9_-]+$`）であり、`PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` によるパスワードマネージャー同期にそのまま渡せます。
- 名前を変更するには `PATCH https://api.verifik.co/v3/auth/passkeys/:id` に `{ "deviceName": "Work MacBook Pro" }`（または `{ "nickname": "Work MacBook Pro" }`）を送信します。

---

## 2. リアルマジックリンク（Real Magic Links）

SmartAccess の `ProjectFlow` で `loginSettings.magicLink: true` を有効にします。任意設定:

- `loginSettings.magicLinkTtlSeconds`: トークン有効期限（秒、`120`–`3600`、デフォルト `600`）。
- `loginSettings.magicLinkSameBrowser`: デフォルト `true`。有効にすると `/send` が署名付き `HttpOnly; SameSite=Lax` Cookie（`verifik_ml_bind`）を設定し、別ブラウザでリンクを開いた場合に確認を求めるかクロスブラウザ検証を失敗させます。

### マジックリンクの送信

```http
POST https://api.verifik.co/v3/auth/magic-link/send
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "language": "en"
}
```

- 256 ビットの暗号論的ランダムトークンを生成し、MongoDB には **SHA-256 ハッシュのみ** を保存します。
- `https://access.verifik.co/magic-link/verify?token=<RAW_TOKEN>` へのブランド付きメールを送信します。
- メールアドレス単位の再送クールダウン（`429:magic_link_cooldown`）およびプロジェクトのホワイトリスト規則を適用します。

### マジックリンクの検査と検証

```http
POST https://api.verifik.co/v3/auth/magic-link/inspect
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

トークンを消費することなく、プロジェクトブランディング、マスクされたメールアドレス、有効期限、`sameBrowserMatch` を返します（メールセキュリティスキャナーのプリフェッチによってリンクが消費されるのを防ぎます）。

ユーザーが **続行（Continue）** をクリックする（または同一ブラウザで自動検証される）と次を呼び出します。

```http
POST https://api.verifik.co/v3/auth/magic-link/verify
Content-Type: application/json
```

```json
{
  "token": "<RAW_TOKEN_FROM_URL>"
}
```

トークンをアトミックに消費し（使い捨て。リプレイ時は `409:magic_link_already_used`）、`AuthUser` + `AuthSession` を作成・更新して `{ token, appLogin, authUser, redirectUrl }` を返します。

---

## 3. RFC 6238 TOTP 認証アプリ MFA & リカバリーコード

`ProjectFlow.loginSettings` でプロジェクト単位の MFA 適用レベルを設定します。

| フィールド | 値 | 説明 |
| --- | --- | --- |
| `loginSettings.mfaPolicy` | `"off"`（デフォルト）、`"optional"`、`"required"` | AAL1 ログイン（メール OTP、電話 OTP、マジックリンク）時に任意セットアップを促すか、OIDC / アプリアクセス前に TOTP 検証を必須にするかを制御します |
| `loginSettings.mfaIssuer` | 文字列（最大 64 文字） | Google Authenticator、1Password、Authy、Microsoft Authenticator に表示される発行者名（デフォルトはプロジェクト名） |

> **AAL2 強制:** `mfaPolicy` が `"required"` の場合、またはユーザーがすでに TOTP を登録している場合、AAL1 ログイントークンには `mfaPending: true`（`mfaAction: "enroll" | "challenge"`）が付与されます。`/oauth2/authorize/complete` と `/v2/auth/project-login` はいずれも、TOTP 検証で `AuthSession` が `acr: "aal2"` にアップグレードされるまで `mfaPending` トークンを **`403` (`mfa_required`)** で拒否します。

### エンドユーザー MFA エンドポイント

すべてのエンドユーザー MFA ルートには `Authorization: Bearer <END_USER_SESSION_JWT>` が必要です。

| エンドポイント | メソッド | ボディ | 説明 |
| --- | --- | --- | --- |
| `/v3/auth/mfa/status` | `GET` | — | `{ mfaPolicy, mfaEnabled, mfaVerifiedInSession, requiresEnrollment, requiresChallenge, canOptionalEnroll, recoveryCodesRemaining, enrolledAt, lastUsedAt }` を返却 |
| `/v3/auth/mfa/totp/enroll` | `POST` | — | 20 バイトの RFC 4648 Base32 シークレット（保存時は AES-256-GCM 暗号化）と QR 描画用 `otpauth://totp/...` URI を生成 |
| `/v3/auth/mfa/totp/confirm` | `POST` | `{ "code": "123456" }` | 最初の 6 桁コードを検証し、TOTP を有効化してセッションを `aal2` にアップグレード、更新済み `token` と **10 個の使い捨てリカバリーコード**（`XXXX-XXXX`、SHA-256 ハッシュ保存）を返却 |
| `/v3/auth/mfa/totp/verify` | `POST` | `{ "code": "123456" }` または `{ "code": "ABCD-EFGH" }` | 6 桁の TOTP コード（±30 秒ウィンドウ、アトミックステップリプレイ防止）または使い捨てリカバリーコードを検証し、`aal2` へアップグレードされた `token` を返却 |
| `/v3/auth/mfa/recovery-codes/regenerate` | `POST` | `{ "code": "123456" }` | 現在の TOTP コードを検証したうえで既存のリカバリーコードを新しい 10 個のコードに置き換え |
| `/v3/auth/mfa/totp/disable` | `POST` | `{ "code": "123456" }` | ユーザーの TOTP を無効化（`mfaPolicy === "required"` の場合は `403:mfa_required_by_policy` で拒否） |

### ロックアウトとリプレイ防止

- **リプレイ防止:** 検証済みの 30 秒 TOTP タイムステップはすべてアトミックに記録され（`lastUsedStep`）、同一ステップ内で同じコードを再利用すると **`403` (`totp_code_replayed`)** が返されます。
- **ブルートフォースロックアウト:** 5 回連続で無効なコードが送信されると要素が 5 分間ロックされ、**`429` (`mfa_locked_out`)** が返されます。

### オペレーターによる MFA リセット

ユーザーが認証アプリ端末とリカバリーコードの双方を紛失した場合、権限を持つワークスペースオペレーター（`smartAccess:update`）が MFA 要素をリセットできます。

```http
DELETE https://api.verifik.co/v3/auth/users/:userId/mfa
Authorization: Bearer <OPERATOR_JWT>
```

ユーザーの `MfaFactor` レコードを削除し、`mfaEnabled: false` に戻したうえで、`auth.mfa.reset` 署名付き Webhook を送信します。

---

## 4. ホステッドエンドユーザーセキュリティポータル (`/account/security`)

認証済みユーザーを `https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>` へ案内することで、アクティブセッションの管理、パスキーの名前変更・失効（`aaguid` プロバイダー認識およびパスワードマネージャー同期対応）、TOTP MFA の登録・管理をそのまま利用できます。

クエリパラメータ、トークン衛生、エンドユーザートークン境界分離、セルフサービス Step-Up ガード（`POST /v3/auth/step-up/self`）、管理の詳細については **[ホステッドセキュリティポータル & セルフサービス API](/verifik-ja/access/security-portal)** をご覧ください。
