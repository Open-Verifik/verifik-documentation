# アプリ登録の電話検証を作成

> アプリ登録用の電話検証を作成し、ユーザーの電話番号を確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/create-an-app-registration-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations/app-registration`

電話検証（Phone Validation）は、アプリ登録の過程で電話番号を処理・検証する、Verifik システム内のインスタンスです。ユーザーの電話番号の真正性を確保し、SMS または WhatsApp による送信で安全な確認を行います。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | この電話検証を使用するプロジェクトの一意の識別子 Example: `507f1f77bcf86cd799439011`. |
| `validationMethod` | `string` | Yes | — | 検証方法。verificationCode を指定してください |
| `phone` | `string` | Yes | — | 検証する電話番号。処理時にスペースは自動的に削除されます Example: `62647737`. |
| `countryCode` | `string` | Yes | — | +XXX 形式の電話番号の国番号（例: パナマは +507、米国は +1）。+ に続けて 1～3 桁の数字が必要です |
| `type` | `string` | Yes | — | 検証の種類。validation、login、onboarding、oneTimeLink のいずれかを指定します Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | 検証コードの有効期限（任意）。指定しない場合はデフォルトの有効期限が設定されます。形式: ISO 8601（例: 2024-12-31T23:59:59.000Z） |
| `redirectUrl` | `string` | No | — | 検証後のリダイレクト先 URL（任意） |
| `webhookUrl` | `string` | No | — | 検証通知用の Webhook URL（任意） |
| `identityUrl` | `string` | No | — | 本人確認用の URL（任意） |
| `requires2FA` | `boolean` | No | `s` | 2 要素認証が必要かどうかを示すフラグ（任意）。デフォルトは false です |
| `ipAddress` | `string` | No | — | ユーザーの IP アドレス（任意） |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "validationMethod": "verificationCode",
  "phone": "62647737",
  "countryCode": "+507",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "sent",
    "countryCode": "+507",
    "phone": "62647737",
    "phoneGateway": "whatsapp",
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-12-02T17:15:35.000Z",
    "phoneData": {},
    "type": "validation",
    "redirectUrl": "https://api.verifik.co",
    "requires2FA": false,
    "ipAddress": "172.17.0.1",
    "language": "en",
    "_id": "674de8df21c72be3cc42b8a7",
    "updatedAt": "2024-12-02T17:05:36.788Z",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "__v": 0,
    "new": true
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project\n. missing validationMethod\n. missing phone\n. missing countryCode\n. missing type"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

#### 404 (Project Not Found)

```json
{
  "code": "project_not_found",
  "message": "404:project_not_found"
}
```

#### 404 (Project Flow Not Found)

```json
{
  "code": "projectFlow_not_found",
  "message": "404:projectFlow_not_found"
}
```

> **WARNING**
`App Registration Phone Validations` の作成時に使用する JWT トークンは、`App Registration` の作成時に発行されます。このリクエストの認証には、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返されたトークンを使用する必要があります。

#### 検証方法の値

| 値 | 説明 |
| --- | --- |
| `verificationCode` | 確認のため、電話番号にワンタイムパスワード（OTP）を送信します |

#### type の値

| 値 | 説明 |
| --- | --- |
| `onboarding` | ユーザー登録時の電話確認（アプリ登録に推奨） |
| `validation` | 一般的な電話番号の検証 |
| `login` | ユーザーログイン時の電話確認 |
| `oneTimeLink` | ワンタイムリンクによる検証 |

### 注意事項

- **国番号の形式**: `countryCode` は `+XXX` 形式で指定します。X は数字です（1～3 桁）。例: `+1`、`+507`、`+52`。
- **電話番号**: 電話番号のスペースは、処理時に自動的に削除されます。
- **OTP のセキュリティ**: 安全のため、OTP は保存前に bcrypt で暗号化されます。
- **デフォルトのゲートウェイ**: プロジェクトフローの設定に基づき、電話検証のデフォルトの送信方法は WhatsApp です。
- **自動的な紐づけ**: app-registration エンドポイントで作成した電話検証は、ユーザーのアプリ登録レコードに自動的に紐づけられます。
- **クレジットの消費**: このエンドポイントは SmartEnroll プランから自動的にクレジットを消費します。
- **アプリ登録が必要**: このエンドポイントには有効なアプリ登録セッションが必要です。アプリ登録の作成時に返されたトークンを使用してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/phone-validations/app-registration
```

- 本文パラメータ: `project`、`validationMethod`、`phone`、`countryCode`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`identityUrl`、`requires2FA`、`ipAddress`
