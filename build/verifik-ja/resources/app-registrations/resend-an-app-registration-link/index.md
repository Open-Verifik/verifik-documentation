# アプリ登録リンクの再送信

> 未完了のアプリ登録を続行するための、新しい SmartEnroll のホスト型 URL を生成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/resend-an-app-registration-link/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations/{id}/resend-link`

既存の未完了のアプリ登録を続行するための、新しい SmartEnroll のホスト型 URL を発行します。エンドユーザーを data.link にリダイレクトすると、新規登録をやり直さずに現在のステップから再開できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 再開するアプリ登録の _id。パスパラメータです。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sendEmail` | `boolean` | No | — | true（または "true"）の場合、続行リンクを登録者にメールで送信します。省略または false の場合は、token と link のみを返します。 |
| `recipientEmail` | `string` | No | — | メールの受信者を上書きします。スーパー管理者専用です。クライアントトークンではこのフィールドを省略する必要があり、登録に保存されている登録者のメールアドレスが使用されます。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sendEmail": false
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "link": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "Alex",
    "lastName": "Rivera",
    "fullName": "Alex Rivera",
    "email": "alex.rivera@example.com",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "optional",
      "liveness": "optional",
      "form": "skip"
    },
    "appRegistrationId": "6a98727a47eb5690a7f0b68f",
    "status": "ONGOING",
    "expiresAt": "2026-09-09 22:14:14",
    "accessType": "app_registration_initiated",
    "issuedAt": 1788990254,
    "emailSent": null
  }
}
```

#### 200 (2)

```json
{
  "sent": true,
  "email": "alex.rivera@example.com",
  "mailgunId": "<message-id>"
}
```

#### 403

```json
{
  "code": "access_denied",
  "message": "403:access_denied"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
  "code": "cannot_resend_link_for_this_status",
  "message": "409:cannot_resend_link_for_this_status"
}
```

### 注意事項

- **Hosted URL**: `data.link` is `{accessAppUrl}/verify/{projectId}?token={token}`. Production host is `https://access.verifik.co`.
- **再作成せずに再開**: 同じメールアドレスや電話番号で `POST /v2/app-registrations` を再度呼び出さないでください。`409:email_is_registered_already` または `409:phone_is_registered_already` が返されます。
- **作成トークンの有効期間**: 作成時の JWT の有効期間は **120 分**です。期限切れ後は、元の URL を再利用せず、ここで新しいリンクを発行してください。
- **再開用 URL ではありません**: [`GET /v2/app-registrations/{id}`](/verifik-ja/resources/app-registrations/retrieve-an-app-registration) と [`PUT /{id}/sync`](/verifik-ja/resources/app-registrations/sync-app-registration-status) は、ホスト型の続行 URL を生成しません。App Registration オブジェクトの `smartLink` は OneTimeLink 製品（`link.verifik.co`）のもので、このフローのものではありません。
- **認可**: 登録者のセッショントークンではこのエンドポイントを呼び出せません。プロジェクトを所有するクライアントの API トークンを使用してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

- パスパラメータ: `id`
- 本文パラメータ: `sendEmail`、`recipientEmail`
