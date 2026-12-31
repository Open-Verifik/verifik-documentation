# アプリログインの生体認証を作成

> アプリログインフロー専用の生体認証を作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-login`

アプリログインフロー専用の生体認証を作成します

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | この生体認証を使用するプロジェクトの一意の識別子。 Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | プロジェクトフロー設定の一意の識別子。 Example: `507f1f77bcf86cd799439015`. |
| `identifier` | `string` | Yes | — | ユーザーまたはセッションの一意の識別子（例: メールアドレス、電話番号、カスタム ID）。 Example: `user@example.com`. |
| `type` | `string` | Yes | — | このエンドポイントでは login を指定する必要があります。 |
| `expiresAt` | `string` | No | — | 検証セッションの有効期限（任意）。 Example: `2024-12-31T23:59:59.000Z`. |
| `redirectUrl` | `string` | No | — | 検証後のリダイレクト先 URL（任意）。 Example: `https://yourapp.com/success`. |
| `webhookUrl` | `string` | No | — | 検証通知用の Webhook URL（任意）。 Example: `https://yourapp.com/webhook`. |
| `requires2FA` | `boolean` | No | — | 二要素認証が必要かどうかを示すフラグ（任意）。 Example: `false`. |
| `ipAddress` | `string` | No | — | ユーザーの IP アドレス（任意）。 Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | — | 検証リンクをメールで送信するための任意のフラグ。 Example: `true`. |
| `email` | `string` | No | — | 検証リンクの送信先メールアドレス（sendViaEmail が true の場合は必須）。 Example: `user@example.com`. |
| `language` | `string` | No | `s` | メールテンプレートの言語（en/es）。デフォルトは "en" です。 |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "identifier": "user@example.com",
  "type": "login",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "redirectUrl": "https://yourapp.com/success",
  "webhookUrl": "https://yourapp.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "livenessSession": {
      "_id": "674de8df21c72be3cc42b8a7",
      "identifier": "user@example.com",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "active",
      "expiresAt": "2024-12-02T17:15:35.000Z",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "biometricValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "new",
      "livenessSession": "674de8df21c72be3cc42b8a7",
      "type": "login",
      "url": "https://access.verifik.co/sign-in/507f1f77bcf86cd799439011?type=liveness",
      "assignedCollection": "507f1f77bcf86cd799439016",
      "collectionCode": "col_12345",
      "redirectUrl": null,
      "webhook": null,
      "requires2FA": false,
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 403

```json
{
  "code": "token_not_right",
  "message": "403:token_not_right"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project"
}
```

#### 404

```json
{
  "code": "Project_not_found_or_featured_disabled",
  "message": "404:Project_not_found_or_featured_disabled"
}
```

### 概要

生体認証（Biometric Validation）は、ログイン時に顔認証とライブネス検知でユーザーの本人確認を処理・検証する、Verifik システム内のインスタンスです。このエンドポイントは、アプリログインフローの途中にいるユーザー専用に設計されています。

### 機能

- **ログイン専用の検証**: アプリログインの生体認証フロー専用に設計
- **ライブネス検知**: なりすまし防止技術を備えた高度な顔認証
- **安全なセッション**: 有効期限付きの安全なライブネスセッションを自動作成
- **複数のプログラミング言語**: JavaScript、Python、PHP、Swift に対応
- **メール連携**: 検証リンク付きの任意のメール通知
- **Webhook 対応**: 検証イベントのリアルタイム通知
- **多言語テンプレート**: 英語とスペイン語のメールテンプレートに対応
- **セキュリティ機能**: IP アドレスの追跡と 2FA に対応

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/biometric-validations/app-login
```

- 本文パラメータ: `project`、`projectFlow`、`identifier`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`requires2FA`、`ipAddress`、`sendViaEmail`、`email`、`language`
