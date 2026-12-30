# アプリ登録のメール検証を確認する

> アプリ登録中にユーザーのメールアドレスへ送信された OTP を検証します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/validate-an-app-registration-email-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/email-validations/{id}`

このエンドポイントは、オンボーディング（アプリ登録）中にユーザーのメールアドレスへ送信されたワンタイムパスワード（OTP）を検証します。入力された OTP が正しいことを確認し、検証ステータスを更新します。このルートは、アプリ登録フローの途中にいるユーザー専用です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 確認するメール検証の一意の識別子。メール検証の作成時に返される _id です |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | — | メール検証の作成時に使用したメールアドレス。スペースは自動的に削除され、小文字に変換されます Example: `user@example.com`. |
| `otp` | `number` | Yes | — | ユーザーのメールアドレスに送信されたワンタイムパスワード（OTP） Example: `123456`. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "email": "user@example.com",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "email": "user@example.com",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "email_validation_not_found",
  "message": "404:email_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing_email_and_otp"
}
```

#### 412

```json
{
  "code": "emailValidation_has_expired",
  "message": "412:emailValidation_has_expired"
}
```

> **WARNING**
`Onboarding Email Validations` の検証に使用する JWT トークンは、`App Registration` の作成時に発行されます。このリクエストの認証には、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返されたトークンを使用する必要があります。

### 注意事項

- **オンボーディングフロー**: このエンドポイントは、メール検証がオンボーディングの一部となるアプリ登録中のユーザー専用です。
- **OTP の有効期限**: OTP には有効期限があり（通常 10 分）、所定の時間を過ぎると失効します。失効した OTP は検証できません。
- **ステータスの更新**: 検証に成功すると、メール検証のステータスが自動的に "validated" に更新され、追加のオンボーディングステップが開始される場合があります。
- **Webhook イベント**: 検証イベントが発生すると、追跡や連携のための Webhook 通知が送信されます。
- **アプリ登録との紐付け**: このエンドポイントで検証すると、メール検証はユーザーのアプリ登録レコードに自動的に紐付けられます。
- **メールの書式**: 処理時に、メールアドレスは自動的に小文字に変換され、スペースが削除されます。
- **デモモード**: プロジェクトがデモモードの場合、テスト用の特別なデモ OTP が受け付けられることがあります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
PUT https://api.verifik.co/v2/email-validations/{id}
```

- パスパラメータ: `id`
- 本文パラメータ: `email`、`otp`
