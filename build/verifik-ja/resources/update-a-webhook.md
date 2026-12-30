# Webhook を更新

> 既存の Webhook の設定を更新します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/update-a-webhook/

### Endpoint

**PUT** `https://api.verifik.co/v2/webhooks/{id}`

既存の Webhook を更新するメソッドです。Webhook が正しく作成されたときに生成される _id パラメータが必要です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 一意の ID を指定するパスパラメータ。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Webhook の新しい名前。 Example: `Updated webhook name`. |
| `url` | `string` | No | — | POST 呼び出しを受け取る URL を更新できます。 Example: `https://your-app.example.com/webhooks/verifik`. |
| `description` | `string` | No | — | Webhook の新しい説明。 Example: `Updated description`. |
| `link` | `array` | No | — | この Webhook を紐付ける projectFlows の配列。 |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Updated webhook name",
  "description": "更新後の説明"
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
    "name": "Updated webhook name",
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
PUT https://api.verifik.co/v2/webhooks/{id}
```

- パスパラメータ: `id`
- 本文パラメータ: `name`、`url`、`description`、`link`
