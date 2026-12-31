# メール検証を取得する

> 一意の識別子を使って特定のメール検証レコードを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-an-email-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations/{id}`

このサービスは、一意の識別子を使って特定のメール検証レコードを取得します。レスポンスには、ステータス、OTP 情報、関連するプロジェクトデータなど、メール検証プロセスの詳細がすべて含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 一意の ID を指定するパスパラメータ。 |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project",
      "description": "Example project description"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 1,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z",
    "validatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "success": false,
  "error": "Email validation not found",
  "code": "EMAIL_VALIDATION_NOT_FOUND"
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

### 特徴

- **ID による取得**: 一意の ID を使って特定のメール検証を取得します
- **完全な情報**: 検証プロセスの詳細がすべて含まれます
- **関連データ**: クライアント、プロジェクト、プロジェクトフローの情報
- **詳細なステータス**: 現在のステータス、試行回数、上限、タイムスタンプ
- **設定**: リダイレクト URL、Webhook、セキュリティ設定
- **複数の言語**: JavaScript、Python、PHP、Swift に対応
- **エラー処理**: ケースごとの詳細なエラーレスポンス

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/email-validations/{id}
```

- パスパラメータ: `id`
