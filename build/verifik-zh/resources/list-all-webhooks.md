# 列出所有 Webhooks

> 获取账号下所有 Webhook 列表，支持可选筛选与分页。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-webhooks/

### Endpoint

**GET** `https://api.verifik.co/v2/webhooks`

通过此服务可查询您已创建的全部 Webhooks。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | 记录较多时指定要查询的页码。 Example: `1`. |
| `perPage` | `number` | No | — | 每页返回的记录条数。 Example: `20`. |
| `like_name` | `string` | No | — | 按 Webhook 名称进行不区分大小写的子串模糊筛选。 |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "like_name": "KYC"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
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
      "updatedAt": "2026-10-30T23:23:57.678Z",
      "createdAt": "2026-10-30T23:23:57.678Z",
      "__v": 0
    }
  ]
}
```

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/webhooks
```

- 查询参数: `page`, `perPage`, `like_name`
