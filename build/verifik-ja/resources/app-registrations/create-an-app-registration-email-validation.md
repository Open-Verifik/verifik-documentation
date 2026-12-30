# アプリ登録のメール検証を作成

> アプリ登録用のメール検証を作成し、ユーザーのメールアドレスを確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/create-an-app-registration-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/app-registration`

このエンドポイントは、アプリ登録フローの途中にいるユーザー専用のメール検証プロセスを作成します。メール検証をユーザーのアプリ登録に自動的に紐づけ、SmartEnroll プランのクレジット課金を処理します。成功レスポンス（200）は、Verifik が OTP を記載したメールを送信したことを示します…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | このメール検証を実行するプロジェクトの ID。プロジェクトの作成時に生成される _id です Example: `6266193db77ccc8111730c90`. |
| `validationMethod` | `string` | Yes | — | メールの検証方法を定義します。manual または verificationCode を指定します |
| `email` | `string` | Yes | — | 検証するメールアドレス。このフィールドは必須で、自動的に小文字に変換され、空白が削除されます Example: `user@example.com`. |
| `type` | `string` | Yes | — | このメール検証の対象となるプロセスの種類。validation、login、onboarding、oneTimeLink のいずれかを指定します Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | OTP コードの有効期限を示すタイムスタンプ（任意）。指定しない場合はデフォルトの有効期限が設定されます。形式: ISO 8601（例: 2024-12-31T23:59:59.000Z） |
| `redirectUrl` | `string` | No | — | メール検証の完了後にユーザーをリダイレクトする URL（任意） |
| `webhookUrl` | `string` | No | — | 検証ステータスの変更をリアルタイムで受け取るための外部 Webhook URL（任意） |
| `requires2FA` | `boolean` | No | `s` | 2 要素認証が必要かどうかを示すブール値（任意）。デフォルトは false です |
| `ipAddress` | `string` | No | — | メール検証をリクエストするユーザーの IP アドレス（任意） |
| `language` | `string` | No | `s` | 今回送信する OTP メールのロケール（例: en、es）。OTP メールの言語はこの値で決まります。省略時のデフォルトは en です。プロジェクトフローのメールテンプレートエディターで最後に編集した言語タブの影響は受けません。 |

### Example Request Body

```json
{
  "project": "6266193db77ccc8111730c90",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "sent",
    "validationMethod": "verificationCode",
    "extraParams": [],
    "type": "onboarding",
    "requires2FA": false,
    "deleted": false,
    "_id": "65c28d66c3abd708cc9b12e2",
    "email": "user@example.com",
    "project": "6266193db77ccc8322530c90",
    "projectFlow": "658ed28b02589f325134d7b78",
    "ipAddress": "4.246.194.90",
    "emailData": {
      "firstName": "John",
      "title": "Verifik Client App",
      "projectName": "Verifik Client App",
      "contactEmail": "support@verifik.co",
      "logo": "https://cdn.verifik.co/access/verifikprojectlogo.png",
      "authLink": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...&otp="
    },
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-02-06T19:59:58.000Z",
    "client": "613375a1eab2fe01237f81e2",
    "updatedAt": "2024-02-06T19:49:59.397Z",
    "createdAt": "2024-02-06T19:49:59.397Z",
    "__v": 0,
    "existing": false,
    "sent": true
  }
}
```

#### 409

```json
{
  "message": "missing project\n. missing validationMethod\n. missing email\n. missing type",
  "code": "MissingParameter"
}
```

#### 409 (Invalid Email Format)

```json
{
  "message": "Invalid email format",
  "code": "MissingParameter"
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
`App Registration Email Validations` の作成時に使用する JWT トークンは、`App Registration` の作成時に発行されます。このリクエストの認証には、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返されたトークンを使用する必要があります。

#### 検証方法の値

| 値 | 説明 |
| --- | --- |
| `verificationCode` | ユーザー確認のため、OTP コードをメールで送信 |
| `manual` | OTP を使わない手動の確認プロセス |

#### type の値

| 値 | 説明 |
| --- | --- |
| `onboarding` | ユーザー登録プロセス（アプリ登録に推奨） |
| `validation` | 一般的なメール検証プロセス |
| `login` | ユーザー認証プロセス |
| `oneTimeLink` | ワンタイムリンクによる検証 |

### 注意事項

- **アプリ登録との紐づけ**: このエンドポイントは、認証トークンの `appRegistrationId` を使って、メール検証をユーザーのアプリ登録に自動的に紐づけます。
- **クレジットの課金**: メール検証リクエストごとに、SmartEnroll プランのクレジットが消費されます（自動処理）。
- **メールデータの拡充**: 利用可能な場合、情報検証から取得したユーザーの名前など、追加のメールデータをシステムが自動的に入力します。
- **認証リンクの生成**: オンボーディングフローでは、スムーズなユーザー体験のために、安全な JWT トークンと認証リンクが生成されます。
- **重複の防止**: 同じメールアドレス、プロジェクトフロー、種類の有効なメール検証がすでに存在する場合、新しい OTP は作成されず、既存の OTP が再送信されます。
- **セキュリティ機能**: システムは、プロジェクトフローの設定に基づいて、メールのセキュリティポリシーと本人確認の要件を検証します。
- **メールの形式**: メールアドレスは自動的に小文字に変換され、空白が削除されます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/email-validations/app-registration
```

- 本文パラメータ: `project`、`validationMethod`、`email`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`requires2FA`、`ipAddress`、`language`
