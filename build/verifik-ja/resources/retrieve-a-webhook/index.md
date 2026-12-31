# Webhook を取得

> 一意の識別子で特定の Webhook を取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-webhook/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks/{id}`

データベースに保存されている Webhook を ID で照会します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 一意の ID を指定するパスパラメータ。 |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66de320d6a5c6ef0e02d4223",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66de320d6a5c6ef0e02d4222"
    },
    "updatedAt": "2024-09-08T23:23:57.678Z",
    "createdAt": "2024-09-08T23:23:57.678Z",
    "__v": 0
  }
}
```

#### エラー

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/webhooks/{id}
```

- パスパラメータ: `id`
