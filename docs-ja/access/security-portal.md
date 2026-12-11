---
id: security-portal
title: ホステッドセキュリティポータル & セルフサービス API
description: AuthSession、パスキー（AAGUID メタデータ & 名前変更対応）、TOTP MFA、およびエンドユーザートークン境界分離のためのエンドユーザーセルフサービスポータル（/account/security）と API
slug: /access/security-portal
---

# ホステッドセキュリティポータル & セルフサービス API

SmartAccess は `https://access.verifik.co/account/security` にホステッド型 **エンドユーザーセキュリティポータル（End-User Security Portal）** を備えており、カスタム設定画面を開発することなく、エンドユーザーがアクティブセッションの確認、FIDO2 パスキーの管理、TOTP 認証アプリ MFA の設定を行えます。すべての機能はセルフサービス `/v3/*` API および [`@verifik/access`](/verifik-ja/access/sdks/core) からも利用可能です。

---

## 1. ホステッドポータル (`/account/security`)

サインイン済みエンドユーザーを次の URL へ直接リダイレクトしてください。

```text
https://access.verifik.co/account/security?token=<END_USER_SESSION_JWT>&tab=passkeys
```

- **クエリパラメータとトークン衛生:** `?token=<END_USER_SESSION_JWT>` を受け取ると即座に `history.replaceState` でブラウザのアドレスバーから除去します（未指定時は `localStorage.getItem("accessToken")` にフォールバック）。任意の `?tab=sessions|passkeys|mfa` も指定できます。
- **アクセシブル & テーマ対応 UI:** キーボード操作対応タブリスト（`sessions`、`passkeys`、`mfa`）、レスポンシブセッションテーブル（狭い画面では `@container` によるスタックカード）、ネイティブ `<dialog>` 確認モーダル、ライト/ダークテーマに完全対応しています。

---

## 2. アクティブセッションタブ & セルフサービスセッション API

エンドユーザーセッショントークンでは、同一の `{ authUser, project }` 内に属する自分自身の `AuthSession` のみを参照・失効できます。

| エンドポイント | メソッド | 認証 | 挙動 |
| --- | --- | --- | --- |
| `/v3/auth/sessions` | `GET` | エンドユーザーまたはオペレーター JWT | セッション一覧を取得（`status=active\|revoked\|expired\|all`、`page`、`perPage`）。エンドユーザートークンは自身の `{ authUser, project }` に厳密に固定され、現在のセッションには `isCurrent: true` が返されます |
| `/v3/auth/sessions/:id/revoke` | `POST` | エンドユーザーまたはオペレーター JWT | 1 つのセッションを失効（`{ "reason": "user_revoked" }`）。他ユーザーや他プロジェクトのセッションに対するエンドユーザー呼び出しはフェイルクローズ（`404`）します |
| `/v3/auth/sessions/revoke-all` | `POST` | エンドユーザーまたはオペレーター JWT | 呼び出し元のアクティブセッションを一括失効します。`{ "excludeCurrent": true, "excludeSessionId": "..." }` に対応（デフォルトで現在のセッションは維持）。`account.sessions.revoke_all` に対して `stepUpProof`（`x-step-up-proof` ヘッダーまたはボディ）が必要になる場合があります |

- エンドユーザートークンとともに送信された `client`、`project`、`authUser` のクエリまたはボディによる上書きは無視されます。
- すべての呼び出しで呼び出し元のアクティブな `jti` / `sid` が MongoDB 上で検証されます（失効または期限切れなら `401:session_invalid`、ブロック済みなら `403:auth_user_blocked`）。
- オペレーター向けのユーザーディレクトリ、セッションポリシー設定、GDPR 消去については [認証ユーザー、セッション & 署名付き Webhook](/verifik-ja/access/users-sessions-webhooks) をご覧ください。

---

## 3. パスキータブ & セルフサービスパスキー API

保護されたパスキー登録・管理エンドポイント（`register/{options,verify}`、`GET`、`PATCH`、`DELETE`）は `/v3/passkeys/*` と `/v3/auth/passkeys/*` の双方にマウントされています。

- **機能検出:** ポータルは **Add Passkey** フローを表示する前に `PublicKeyCredential.getClientCapabilities()` を確認します。
- **プロバイダー識別 (`aaguid`):** FIDO `aaguid` 値を認識可能なプロバイダー名とアイコン（iCloud キーチェーン、Google パスワードマネージャー、Windows Hello、1Password、Bitwarden、YubiKey など）へマッピングし、ゼロ AAGUID（`00000000-0000-0000-0000-000000000000`）時にも安全にフォールバックします。
- **インライン名前変更 & 失効:** `PATCH /v3/auth/passkeys/:id` に `{ "deviceName": "Work MacBook Pro" }`（または `{ "nickname": "..." }`）を送信して資格情報の名前を変更（`1`–`120` 文字）し、`DELETE /v3/auth/passkeys/:id` で失効させます（最後に残った認証要素の削除は `409:last_factor_cannot_be_removed` でブロックされます）。
- **パスワードマネージャー同期:** 読み込み時および削除後に、サーバーから返された `rpId` と検証済みの **パディングなし Base64URL** ID（`^[A-Za-z0-9_-]+$`）を使って `PublicKeyCredential.signalAllAcceptedCredentials({ rpId, userId, allAcceptedCredentialIds })` を呼び出します。

### セルフサービス一覧レスポンス (`GET /v3/auth/passkeys`)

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

---

## 4. 認証アプリ (TOTP MFA) タブ

**Authenticator** タブ（`/v3/auth/mfa/*` により動作）では次を行えます。

- **登録 & 確定:** QR コードとコピー可能な Base32 手動シークレットを表示し（`POST /v3/auth/mfa/totp/enroll`）、最初の 6 桁コードを検証すると（`POST /v3/auth/mfa/totp/confirm`）TOTP が有効化され **10 個の使い捨てリカバリーコード** が提示されます。
- **再生成 & 無効化:** 残りのリカバリーコード数を表示し（`GET /v3/auth/mfa/status`）、コピーや `.txt` ダウンロード付きの 10 個の新規コード再生成（`POST /v3/auth/mfa/recovery-codes/regenerate`）、およびネイティブ `<dialog>` 確認モーダル内での TOTP 無効化（`POST /v3/auth/mfa/totp/disable`、`mfaPolicy === "required"` 時は `403:mfa_required_by_policy` でブロック）をサポートします。

---

## 5. セルフサービス Step-Up ガード (`POST /v3/auth/step-up/self`)

セキュリティポータルおよびセルフサービス API における機密性の高いアカウント変更操作は、フェイルクローズ型の Step-Up ガードで保護されています。

- **セルフサービスチャレンジの作成:** `Authorization: Bearer <END_USER_SESSION_JWT>` と `{ "actionType": "<ACTION_TYPE>" }`（`action_type` も可）で `POST /v3/auth/step-up/self` を呼び出します。
  - `account.sessions.revoke_all` — すべてのアクティブセッションを失効（`POST /v3/auth/sessions/revoke-all`）
  - `account.passkey.register` — 新しいパスキーを登録（`POST /v3/passkeys/register/options` + `POST /v3/passkeys/register/verify` および `/v3/auth/passkeys/register/*`）
  - `account.passkey.delete` — 既存のパスキーを削除（`DELETE /v3/passkeys/:id` および `DELETE /v3/auth/passkeys/:id`）
- **Step-Up 必須 (`403 step_up_required`):** Step-Up 検証が必要にもかかわらず有効な証明が添付されていない場合、エンドポイントは `403` と `code: "step_up_required"` および検証が必要なセルフサービス操作を示す `action_type` を返します。
- **証明の送信 (`stepUpProof` / `x-step-up-proof`):** チャレンジ完了後、`proofToken` を `x-step-up-proof` リクエストヘッダーまたは `stepUpProof` JSON ボディフィールドで送信します。
- **登録時の単一証明バインディング:** `register/options` と `register/verify` は、WebAuthn 登録セレモニーの 2 ステップ間で同一の使い捨て `stepUpProof` をバインドします。消費済みの証明を別の登録や変更操作で再利用すると **`409` (`step_up_proof_replayed`)** でフェイルクローズします。
- **最終要素およびセッションの保護:** ユーザーの最後に残った認証要素を削除しようとすると **`409` (`last_factor_cannot_be_removed`)** で失敗し、期限切れ・失効・欠落したセッションは **`401` (`session_invalid`)** で失敗します。

---

## 6. エンドユーザートークン境界スコープ

保護されたルートにオペレーター JWT ではなくエンドユーザーフロー JWT が提示された場合、Verifik は明示的なデフォルト拒否（default-deny）のエンドユーザールート許可リストを強制します。

- **ログインセッション主体（`sub` 必須）:** 認証済みの SmartAccess ログイントークン（`sub` を持つ `accessType: login_*` または `biometric_step_up`）のみがセルフサービス Step-Up、パスキー、セッション、MFA エンドポイントにアクセスできます。オンボーディング/キャプチャトークン（AppRegistration、LivenessSession、Lead、Guest、KYB、SmartLink）は `403` で拒否されます。
- **MFA 保留ゲート (`mfaPending: true`):** TOTP の登録または検証が保留中の間は、`GET /v3/auth/mfa/status` と `POST /v3/auth/mfa/totp/{enroll,confirm,verify}` のみが許可されます。管理用 MFA ルート（`disable`、`recovery-codes/regenerate`）、Step-Up、パスキー、セッション、`GET /v2/app-logins/:id`、および `POST /oauth2/authorize/complete` は MFA 完了までフェイルクローズします。
- **生体 Step-Up 保留ゲート (`stepUpPending: true`):** OTP 後の必須生体 Step-Up 待ちトークンは、生体検証が完了するまでパスキー、セッション、`GET /v2/app-logins/:id` からブロックされます。
- **許可されるセルフサービスルート:**
  - Step-Up: `POST /v3/auth/step-up/self`、`GET /v3/auth/step-up/:id/inspect`、`POST /v3/auth/step-up/:id/passkey/options`、`POST /v3/auth/step-up/:id/complete`
  - パスキー: `POST /v3/passkeys/register/{options,verify}`、`GET /v3/passkeys`、`PATCH /v3/passkeys/:id`、`DELETE /v3/passkeys/:id`（`/v3/auth/passkeys*` エイリアス含む）
  - セッション: `GET /v3/auth/sessions`、`POST /v3/auth/sessions/:id/revoke`、`POST /v3/auth/sessions/revoke-all`
  - MFA: `GET /v3/auth/mfa/status`、`POST /v3/auth/mfa/totp/{enroll,confirm,verify,disable}`、`POST /v3/auth/mfa/recovery-codes/regenerate`、`DELETE /v3/auth/mfa/totp`
  - OIDC 完了: `POST /oauth2/authorize/complete`（および `/v3/oauth2/authorize/complete`）

---

## 関連ガイド

- [パスキー、マジックリンク & TOTP MFA](/verifik-ja/access/passkeys-magic-links-mfa)
- [認証ユーザー、セッション & 署名付き Webhook](/verifik-ja/access/users-sessions-webhooks)
- [SmartAccess SDK (`@verifik/access*`)](/verifik-ja/access/sdks)
