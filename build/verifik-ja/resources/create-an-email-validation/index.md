# メール検証を作成する

> 新しいメール検証リクエストを作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations`

メール検証は、認証や登録の過程でメールアドレスを処理・検証するための、Verifik システム内のインスタンスです。ユーザーのメールアドレスが本物であることを確認し、メール送信による安全な検証を提供します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | このメール検証を使用するプロジェクトの一意の識別子。 Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | 検証方法。verificationCode または oneTimeLink を設定します。 |
| `email` | `String` | Yes | — | 検証するメールアドレス（スペースは自動的に削除され、小文字に変換されます）。 Example: `user@example.com`. |
| `type` | `String` | Yes | — | 検証の種類: validation、login、onboarding、または oneTimeLink。 |
| `expiresAt` | `String` | No | — | 検証コードの有効期限（任意）。 Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | 検証後のリダイレクト先 URL（任意）。 Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | 検証通知用の Webhook URL（任意）。 Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | 本人確認用の URL（任意）。 |
| `requires2FA` | `Boolean` | No | — | 二要素認証が必要かどうかを示すフラグ（任意）。 Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid email address",
  "code": "INVALID_EMAIL"
}
```

#### `Content-Type`

**型:** String
**必須:** 必須
**値:** `application/json`

#### `Authorization`

**型:** String
**必須:** 必須
**値:** `Bearer {YOUR_ACCESS_TOKEN}`

### `validationMethod` の値

| 値              | 説明                                                            |
| ------------------ | ---------------------------------------------------------------------- |
| `verificationCode` | メールアドレスに 6 桁の OTP コードを送信します                        |
| `oneTimeLink`      | メールアドレスに 1 回限り有効なリンクを送信します                          |

### 特徴

- **検証の作成**: 詳細な設定を備えた新しいメール検証を作成します
- **複数の方法**: 確認コードと 1 回限りのリンクに対応しています
- **検証の種類**: 標準検証、ログイン、オンボーディング、固有リンク
- **詳細設定**: リダイレクト URL、Webhook、二要素認証
- **セキュリティ**: 試行回数の制御、有効期限、不正利用の防止
- **複数の言語**: JavaScript、Python、PHP、Swift に対応
- **エラー処理**: ケースごとの詳細なエラーレスポンス

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/email-validations
```

- 本文パラメータ: `project`、`validationMethod`、`email`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`identityUrl`、`requires2FA`
