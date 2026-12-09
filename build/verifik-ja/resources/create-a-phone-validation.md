# 電話番号認証を作成

> 新しい電話番号認証リクエストを作成する
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-a-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations`

Phone Validation は、認証および登録プロセス中に電話番号を処理・検証できる、Verifik システム内のインスタンスです。このプロセスによりユーザーの電話番号の真正性が確保され、SMS または WhatsApp の配信方法による安全な確認が可能になります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | この電話番号認証が使用されるプロジェクトの一意の識別子。 Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | 検証方法。verificationCode または manual を設定します。 |
| `phone` | `String` | Yes | — | 検証対象の電話番号（スペースは自動的に除去されます）。 Example: `1234567890`. |
| `countryCode` | `String` | Yes | — | 電話番号の国コード。形式は +XXX（例: パナマは +507）。 |
| `type` | `String` | Yes | — | 検証の種類: validation、login、onboarding、または oneTimeLink。 |
| `expiresAt` | `String` | No | — | 検証コードの任意の有効期限。 Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | 検証後のリダイレクト用の任意の URL。 Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | 検証通知用の任意の Webhook URL。 Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | 任意のアイデンティティ検証 URL。 |
| `requires2FA` | `Boolean` | No | — | 二要素認証が必要かどうかを示す任意のフラグ。 Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "phone": "1234567890",
  "countryCode": "+1",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "phone_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "countryCode": "+1",
    "phone": "1234567890",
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

#### Error

```json
{
  "success": false,
  "error": "Invalid phone number",
  "code": "INVALID_PHONE"
}
```

> **CAUTION: 専用の作成エンドポイントを推奨**
**Smart Tools / スタンドアロン OTP**（プロジェクトなし）の場合は
[`POST /v2/phone-validations/manual`](/verifik-ja/resources/create-a-manual-phone-validation) を使用してください。

**Smart Enroll / App Registration** フローの場合は
[`POST /v2/phone-validations/app-registration`](/verifik-ja/resources/phone-validations/create-an-app-registration-phone-validation) を使用してください。

どのパスを使うか不明な場合は、[電話番号認証の概要](/verifik-ja/resources/phone-validations) から始めてください。

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

### `validationMethod` Values

| Value              | Description                                                           |
| ------------------ | --------------------------------------------------------------------- |
| `verificationCode` | 確認用のワンタイムパスワード（OTP）を電話番号に送信します。 |
| `manual`           | OTP なしの手動検証プロセス。                              |

### `type` Values

| Value        | Description                                                                                                                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validation` | 一般的な電話番号検証。                                                                                                                                                                                             |
| `login`      | ユーザーログイン時の電話番号確認。                                                                                                                                                                                        |
| `onboarding` | ユーザー登録時の電話番号確認。オンボーディングの場合は create-an-app-registration-phone-validation を使用する必要があります |

プレーンテキスト Markdown リファレンス

### Endpoint

```
POST https://api.verifik.co/v2/phone-validations
```

- Body params: `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
