# 更新 Webhook

> 更新现有 Webhook 配置
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/update-a-webhook/

### Endpoint

**PUT** `https://api.verifik.co/v2/webhooks/{id}`

用于更新现有 Webhook 的方法。需要提供 _id 参数，该参数在 Webhook 成功创建时生成。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 唯一 ID 路径参数。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Webhook 的新名称。 Example: `Updated webhook name`. |
| `url` | `string` | No | — | 您可以更新接收 POST 调用的 URL。 Example: `https://your-app.example.com/webhooks/verifik`. |
| `description` | `string` | No | — | Webhook 的新描述。 Example: `Updated description`. |
| `link` | `array` | No | — | 要与此 Webhook 关联的 projectFlows 数组。 |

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
  "description": "更新后的说明"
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

#### 错误

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/webhooks/{id}
```

- 路径参数：`id`
- 请求体参数：`name`、`url`、`description`、`link`
