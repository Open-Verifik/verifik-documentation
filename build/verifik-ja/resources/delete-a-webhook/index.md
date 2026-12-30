# Webhook を削除

> 特定の Webhook を完全に削除します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/delete-a-webhook/

### Endpoint

**DELETE** `https://api.verifik.co/v2/webhooks/{id}`

特定の Webhook を削除するには、{id} を削除対象の Webhook の一意の識別子に置き換えて、DELETE リクエストを送信します。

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
  "id": "66df1c0ad08b9d244bd1c806"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df1c0ad08b9d244bd1c806",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df1c0ad08b9d244bd1c805"
    },
    "updatedAt": "2024-09-09T16:02:18.713Z",
    "createdAt": "2024-09-09T16:02:18.713Z",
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
DELETE https://api.verifik.co/v2/webhooks/{id}
```

- パスパラメータ: `id`
