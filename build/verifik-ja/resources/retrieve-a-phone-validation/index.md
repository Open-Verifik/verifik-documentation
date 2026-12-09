# 電話番号認証を取得

> 一意の識別子を使用して特定の電話番号認証レコードを取得する
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-phone-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations/{id}`

このサービスは、一意の識別子を使用して特定の電話番号認証レコードを取得します。レスポンスには、ステータス、OTP 情報、関連するプロジェクトデータを含む、電話番号認証プロセスの詳細がすべて含まれます。このエンドポイントは、電話番号認証の現在のステータスを確認したり、監査目的で詳細を取得したりするのに役立ちます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "phone_validation_123456789"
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
    "_id": "phone_validation_123456789",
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
  "error": "Phone validation not found",
  "code": "PHONE_VALIDATION_NOT_FOUND"
}
```

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

## Features

- **ID による取得**: 一意の ID を使用して特定の電話番号認証を取得
- **完全な情報**: 検証プロセスの詳細をすべて含む
- **関連データ**: クライアント、プロジェクト、プロジェクトフローの情報
- **詳細なステータス**: 現在のステータス、試行回数、上限、タイムスタンプ
- **設定**: リダイレクト URL、Webhook、セキュリティ設定
- **国コード**: 完全な国コードと番号情報
- **複数言語**: JavaScript、Python、PHP、Swift に対応
- **エラーハンドリング**: さまざまなシナリオ向けの詳細なエラーレスポンス

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations/{id}
```

- Path params: `id`
