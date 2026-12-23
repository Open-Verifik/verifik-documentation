---
id: access
title: Access API
description: メール OTP、電話 OTP（SMS/WhatsApp）、パスキー、マジックリンク、ゼロ知識 HumanID、コンソール DX ツール、公式 npm SDK によるプログラマブルなパスワードレス認証
slug: /access
---

# Access API

**Access API** は SmartAccess の認証機能をプログラマブルに提供します。カスタムログイン画面の構築、ホステッド SmartAccess フローで発行されたセッションの検証、依存関係ゼロの TypeScript およびフレームワーク SDK を用いた統合を行えます。

## ベース URL と認証

```text
https://api.verifik.co
```

公開ログイン開始エンドポイントおよび OTP・生体検証エンドポイントは、[Verifik SmartAccess](https://ai.verifik.co/smart-access/projects) で設定した **Project** と **ProjectFlow**（`type: "login"`）を対象に動作します。セッション検証、セルフサービスポータル API、サーバー主導の Step-Up などの保護されたエンドポイントには次のヘッダーが必要です。

```text
Authorization: Bearer <your_token>
```

## クイックスタート設定 & コンソール DX

[ai.verifik.co/smart-access/projects](https://ai.verifik.co/smart-access/projects) から 30 秒以内でプロジェクトを視覚的に設定できます（Step 0 での DPO 必須化なし、統合 **HumanID** ログイントグル、ワンクリック `/smart-access-callback` テストコールバック、**インタラクティブ Step-Up プレイグラウンド**、**ログイン履歴インスペクタ**を搭載）。

- **[コンソール設定ウィザード & プレイグラウンド](/verifik-ja/access/console-setup-and-playground)** — 30 秒設定ウィザード、テストコールバック、Step-Up プレイグラウンド、`AppLogin` 履歴インスペクタの解説
- **プロジェクト作成（API）** — [Create Project](/verifik-ja/resources/projects/projects-create)
- **ログインフロー設定（`type: "login"`）** — [Update Project Flow](/verifik-ja/resources/project-flows/project-flows-update)
- **Webhook 設定** — [Webhook Integration](/verifik-ja/resources/webhook-integration)
- **App Login 概要** — [App Logins Overview](/verifik-ja/resources/app-logins)

### SmartAccess v3 ガイド & SDK

- **[SmartAccess SDK (`/access/sdks`)](/verifik-ja/access/sdks)** — [`@verifik/access`](/verifik-ja/access/sdks/core)、[`@verifik/access-react`](/verifik-ja/access/sdks/react)、[`@verifik/access-nextjs`](/verifik-ja/access/sdks/nextjs)、[`@verifik/access-angular`](/verifik-ja/access/sdks/angular) 向けモジュラーガイド
- **[OAuth 2.0 / OIDC & ES256 JWKS](/verifik-ja/access/oidc-and-jwks)** — Authorization Code + PKCE（`S256`）、ローテーション対応 ES256 JWKS、再利用検知付きリフレッシュトークンローテーション、UserInfo、Revoke、Introspect、RP-Initiated Logout
- **[パスキー、マジックリンク & TOTP MFA](/verifik-ja/access/passkeys-magic-links-mfa)** — FIDO2/WebAuthn パスキー、同一ブラウザ限定使い捨てマジックリンク、RFC 6238 認証アプリ MFA
- **[ホステッドセキュリティポータル & セルフサービス API](/verifik-ja/access/security-portal)** — ホステッド `/account/security` エンドユーザーポータル、セルフサービスパスキー & AuthSession、TOTP 管理、エンドユーザートークン境界分離
- **[認証ユーザー、セッション & 署名付き Webhook](/verifik-ja/access/users-sessions-webhooks)** — 統合 `AuthUser` ディレクトリ、GDPR 消去、サーバー側 `AuthSession` ポリシー、HMAC-SHA256 署名付き `auth.*` Webhook（`X-Verifik-Signature`）
- **[ボット・不正対策 & アタックモード](/verifik-ja/access/bot-protection-and-attack-mode)** — 6 ポリシー認証リスクシールド、永続デバイスブロックリスト、ワンクリックアタックモード（`1h / 6h / 24h`）
- **[GA Step-Up 認証 API](/verifik-ja/access/step-up-authentication)** & **[Step-Up 検証方式](/verifik-ja/access/step-up-methods)** — 5 要素（`passkey`、`totp`、`face_liveness`、`human_id`、`kyc`）と ES256 JWKS Proof JWT を用いたフェイルクローズ型アクションバインドチャレンジ
- **[MAU 計測 & サンドボックスモード](/verifik-ja/access/usage-mau-and-sandbox)** — 重複排除された月間 MAU 計測（`GET /v3/auth/usage`）および `api.verifik.co` でのサンドボックスモードの仕様

---

## レスポンス形式とエラー仕様

Verifik API のレスポンスは `data`、`signature`、`id` を含む標準エンベロープ形式で返却されます。

```json
{
  "id": "VERIFIK_REQUEST_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "November 29, 2026 8:00 PM",
    "message": "Certified by Verifik.com"
  }
}
```

### レート制限とブルートフォース対策

公開認証エンドポイントではスライディングウィンドウ方式のレート制限および OTP 試行ロックアウトが適用されます。

- **HTTP `402` (`insufficient_credits`)**: プロジェクト所有者のクレジットが、メール、SMS、WhatsApp のコードの料金に足りません。何も送信されません。
- **HTTP `403` (`otp_does_not_match`)**: 無効な OTP コードの送信（1〜4 回目の試行）
- **HTTP `429` (`Too many requests. Try again later.`)**: 5 回連続で誤った OTP を送信すると検証レコードがロック（`status: "failed"`）され、該当識別子が 1 時間ロックされます。
- **HTTP `429` (`otp_resend_cooldown`)**: 60 秒のクールダウン経過前にメール OTP の再送を要求した場合
- **HTTP `429` (`RATE_LIMIT_EXCEEDED`)**: リクエストレート上限超過 — `Retry-After` レスポンスヘッダーを確認してください。

---

## 1. メール OTP 認証

詳細なステップバイステップチュートリアル: [Email Access Example](/verifik-ja/resources/email-access-example)。

### メール OTP の送信

```http
POST https://api.verifik.co/v2/email-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "type": "login",
  "validationMethod": "verificationCode",
  "language": "en"
}
```

### メール OTP の検証

```http
POST https://api.verifik.co/v2/email-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "email": "alex@example.com",
  "otp": "123456"
}
```

成功時、`data` には `{ emailValidation, appLogin, token, showFaceLivenessRecommendation }` が返却されます。フローで `requireBiometricStepUp` が有効な場合、`data.stepUpRequired` は `true` となり、`data.token` は `POST /v2/biometric-validations/app-login` による生体 Step-Up 完了専用にスコープが限定されます。

---

## 2. 電話 OTP 認証（SMS & WhatsApp）

### 電話 OTP の送信

```http
POST https://api.verifik.co/v2/phone-validations
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "type": "login",
  "validationMethod": "verificationCode",
  "phoneGateway": "whatsapp",
  "language": "en"
}
```

`phoneGateway` にはプロジェクトフローの設定に応じて `"sms"`、`"whatsapp"`、または `"both"` を指定できます。

### 電話 OTP の検証

```http
POST https://api.verifik.co/v2/phone-validations/validate
Content-Type: application/json
```

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "countryCode": "+1",
  "phone": "5550100",
  "otp": "123456"
}
```

---

## 3. 生体顔ライブネス認証

:::caution 提供終了
HumanID を使わない顔サインインは提供を終了し、[HumanID サインイン](#human-id-login)に置き換わりました。SmartAccess の設定では選べなくなったため、新しい連携には使用しないでください。API が受け付けるのは、この設定がオンのプロジェクトだけです。それ以外のプロジェクトでは、ライブネスセッションの作成時に `404` (`Project_not_found_or_featured_disabled`) を返します。[Step-Up 認証](/verifik-ja/access/step-up-authentication)の `face_liveness` 要素には影響しません。
:::

顔ライブネスログインは、パッシブライブネス検知とプロジェクトに紐づくコレクション全体での 1:N 顔認識を実行します。

### ステップ 1: ライブネスセッションの作成

- **単体生体ログイン（公開）:** `POST https://api.verifik.co/v2/biometric-validations`
- **OTP 後の生体 Step-Up（step-up/login JWT 必須）:** `POST https://api.verifik.co/v2/biometric-validations/app-login` — [Create App Login Biometric Validation](/verifik-ja/resources/create-an-app-login-biometric-validation)

```json
{
  "project": "YOUR_PROJECT_ID",
  "projectFlow": "YOUR_PROJECT_FLOW_ID",
  "type": "login"
}
```

ステップ 2 で使用する短命なライブネスセッション `token` を返却します。

### ステップ 2: ライブセルフィーの検証

`POST https://api.verifik.co/v2/biometric-validations/validate`（`Authorization: Bearer <liveness_session_token>` を指定） — [Validate App Login Biometric Validation](/verifik-ja/resources/validate-an-app-login-biometric-validation)。

```json
{
  "image": "<BASE64_SELFIE_IMAGE>",
  "os": "WEB"
}
```

---

## 4. ゼロ知識 HumanID ログイン（1:1 暗号化生体認証） {#human-id-login}

SmartAccess プロジェクトに有効な HumanID ソースがリンクされている場合、中央に生体テンプレートを保存せずに 1:1 の生体証明復号でサインインできます。ソースは、HumanID がオンの個人向け **SmartEnroll** プロジェクト（SmartAccess プロジェクトで **HumanID サインイン** がオンの場合に有効）、または **HumanAuthn** プロジェクトです。デモモードのプロジェクトはソースにできません。[選び方](/verifik-ja/access/console-setup-and-playground#human-id-source)を参照してください。ソースがないプロジェクトや、HumanID サインインがオフのプロジェクトでは、HumanID サインインのエンドポイントは `403`（`human_id_login_not_configured`）を返します。

### 任意の事前認証セッションブートストラップ

```http
POST https://api.verifik.co/v2/app-logins/human-id/session
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "identifier": "alex@example.com"
}
```

ホストアプリへの引き渡し用に 5 分間有効な使い捨て `sessionCode` を返却します。

### HumanID 証明 + ライブセルフィーによる認証

```http
POST https://api.verifik.co/v2/app-logins/human-id
Content-Type: application/json
```

```json
{
  "projectId": "YOUR_SMARTACCESS_PROJECT_ID",
  "faceBase64": "<BASE64_SELFIE_IMAGE>",
  "identifier": "alex@example.com"
}
```

`allowDirectHumanIdInput: true` が有効なゼロストレージ（`storage: "none"`）フローでは、`identifier` の代わりに `humanId` または `qrImageBase64`（あるいは `/human-id/session` で取得した `sessionCode`）を指定してください。

### HumanID ログインのエラー

- **HTTP `401` (`biometric_validation_failed`)**: このセルフィーで HumanID を開けなかったか、一致する登録が見つかりませんでした。課金されません。
- **HTTP `402` (`insufficient_credits`)**: プロジェクト所有者のクレジットがサインインの料金に足りません。
- **HTTP `403` (`human_id_login_not_configured`)**: プロジェクトにリンクされた有効な HumanID ソースがないか、HumanID サインインがオフです。
- **HTTP `403` (`registration_not_completed`)**: 一致する登録が完了していません。
- **HTTP `403` (`human_id_contact_not_verified`)**: 一致した登録に、本人宛てに送信されたコードで本人が確認したメールアドレスまたは電話番号がありません。デモモードで確認されたコード、収集しただけの値、後からスタッフが変更した値は対象になりません。
- **HTTP `429` (`human_id_check_limit_reached`)**: チェック単位で、1 時間に課金されるチェックが 10 回に達しました。

---

## 5. 有効な AppLogin セッションの検証

ユーザーへアクセスを許可する前に、必ずバックエンド側で返却された `token` を検証してください。

```bash
curl -X GET "https://api.verifik.co/v2/app-logins/session" \
  -H "Authorization: Bearer <APP_LOGIN_TOKEN>"
```

完全な `AppLogin` レコード、来歴情報（`sourceType`、`sourceProject`、`appRegistration`）、および紐づく検証詳細を返却します。`stepUpPending: true`（`status: "pending_biometric"`）のトークンは、生体 Step-Up が完了するまで `403:biometric_step_up_required` として拒否されます。
