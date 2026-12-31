# 获取 Webhook

> 使用唯一标识符获取特定 Webhook
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/retrieve-a-webhook/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks/{id}`

按 ID 查询存储在我们数据库中的任意 Webhook。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 唯一 ID 路径参数。 |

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
GET https://api.verifik.co/v2/webhooks/{id}
```

- 路径参数：`id`
