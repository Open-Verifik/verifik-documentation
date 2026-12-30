# クレジットレコードを取得する

> 一意の識別子を使って特定のクレジットレコードを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/credits/retrieve-a-credit-record/

### Endpoint

**GET** `https://api.verifik.co/v2/credits/{id}`

一意の識別子で特定のクレジットレコードを取得します。このエンドポイントは、ステータス、金額、関連するクライアント情報など、1 件のクレジット取引の詳細情報を返します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `String` | Yes | — | 取得するクレジットレコードの一意の識別子。 |

### Example Path Parameters

```json
{
  "id": "credit_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "superAdmin"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "credit_123456789",
    "amount": 1000,
    "status": "approved",
    "category": "purchase",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "superAdmin": {
      "_id": "admin_123456789",
      "name": "Admin User",
      "email": "admin@verifik.co"
    },
    "description": "Credit purchase for API usage",
    "transactionId": "txn_123456789",
    "paymentMethod": "credit_card",
    "currency": "USD",
    "exchangeRate": 1,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 404

```json
{
  "error": "Credit record not found",
  "message": "CREDIT_RECORD_NOT_FOUND"
}
```

#### 401

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/credits/{id}
```

- パスパラメータ: `id`
