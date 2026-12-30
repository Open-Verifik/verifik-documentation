# アプリ登録の作成

> ユーザーの認証と検証のための新しいアプリ登録を作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/create-an-app-registration/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations`

特定のプロジェクトとプロジェクトフローについて、ユーザーのオンボーディング、KYC 検証、認証を開始するアプリ登録インスタンスを作成します。書類・メール・電話・生体認証の各検証を紐づけるための、スコープが限定された有効期間 120 分の JWT トークンを返します。

- ホスト型 SmartEnroll のエントリーポイント
- セッショントークンの TTL: 120 分
- 重複セッションの作成なし

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | この登録に紐づくプロジェクトの一意の ID。 Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | 登録と検証のプロセスを定義するプロジェクトフローの一意の ID。 Example: `507f1f77bcf86cd799439015`. |
| `email` | `string` | Conditional | — | 登録するユーザーのメールアドレス。`email` または `phone` のいずれかが必須です。 Example: `user@example.com`. |
| `phone` | `string` | Conditional | — | The phone number for the user to be registered (digits only, no spaces). Either `email` or `phone` is required. Example: `1234567890`. |
| `countryCode` | `string` | Conditional | — | 電話番号の国番号。`phone` を指定する場合は必須です。形式: `+123`（1～3 桁）。 |
| `fullName` | `string` | No | — | 登録する人の氏名。 Example: `John Doe`. |
| `firstName` | `string` | No | — | 登録する人の名。 |
| `lastName` | `string` | No | — | 登録する人の姓。 |
| `language` | `string` | No | `en` | Locale for OTP and related emails during registration (for example `en`, `es`). The hosted SmartEnroll SDK sends the enrollee's active UI language. This is **not** controlled by which language tab you last edited in the project-flow email template editor. Values: `en`, `es`, `fr`, `pt`. |

少なくとも `email` または `phone`（`countryCode` 付き）を指定してください。作成後に未完了の登録を再開するには、このエンドポイントを再度呼び出すのではなく、`POST /v2/app-registrations/{id}/resend-link` を呼び出します。

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

初期ステータス STARTED と有効期間 120 分の登録トークンでアプリ登録が作成されました。

```json
{
  "data": {
    "appRegistration": {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "STARTED",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 409 Missing Contact

メールアドレスも電話番号も指定されていません。

```json
{
  "message": "Needs an email or a phone at least",
  "code": "MissingParameter",
  "status": 409
}
```

#### 409 Email Domain

プロジェクトフローのポリシーによりメールドメインがブロックされています。

```json
{
  "message": "email domain not allowed",
  "code": "PreconditionFailed",
  "status": 409
}
```

#### 409 Country Code

必須の countryCode なしで電話番号が指定されています。

```json
{
  "message": "missing countryCode",
  "code": "MissingParameter",
  "status": 409
}
```

> **WARNING: セッショントークンと登録の再開**
アプリ登録を作成すると、`token` が返されます。**アプリ登録用**の[書類検証](/verifik-ja/resources/app-registrations/create-an-app-registration-document-validation)、[メール検証](/verifik-ja/resources/app-registrations/create-an-app-registration-email-validation)、[電話検証](/verifik-ja/resources/app-registrations/create-an-app-registration-phone-validation)、[生体認証](/verifik-ja/resources/app-registrations/create-an-app-registration-biometric-validation)を作成する際は、このトークンを使用する必要があります。これにより、各検証が登録者に確実に紐づけられます。

作成時のトークンの有効期間は **120 分**です。セッションを「更新」するために、同じ `email` や `phone` でこのエンドポイントを再度呼び出**さないでください**。`409:email_is_registered_already` または `409:phone_is_registered_already` が返されます。未完了のホスト型登録を再開するには、[アプリ登録リンクの再送信](/verifik-ja/resources/app-registrations/resend-an-app-registration-link)を呼び出し、ユーザーを `data.link` にリダイレクトします。製品ガイド: [未完了の登録を再開する](/verifik-ja/smartenroll/resume)

## 注意事項

- **トークンの生成**: レスポンスで JWT トークンが返されます。以降の検証リクエスト（メール、電話、書類、生体認証）で必ず使用してください。
- **連絡先情報**: `email` または `phone`（`countryCode` 付き）のいずれかを指定する必要があります。両方を指定することもできます。
- **氏名フィールド**: `fullName`、または `firstName`/`lastName` の組み合わせを使用できます。
- **電話番号の形式**: 電話番号には数字のみを使用してください（スペース、ハイフン、その他の文字は不可）。
- **国番号**: `+XXX` 形式で指定します。X は数字です（1～3 桁）。
- **ステータス**: 新しいアプリ登録は、ステータス `STARTED` で開始します。
- **言語**: 指定しない場合のデフォルトは `"en"` です。
- **未完了セッションの再開**: [アプリ登録リンクの再送信](/verifik-ja/resources/app-registrations/resend-an-app-registration-link)を使用してください。同じ連絡先情報で登録を作り直さないでください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/app-registrations
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須パラメータ: `project`、`projectFlow`、および `email` または `phone`（`countryCode` 付き）の少なくとも一方。
- 任意のパラメータ: `fullName`、`firstName`、`lastName`、`language`（既定値 `"en"`）。
