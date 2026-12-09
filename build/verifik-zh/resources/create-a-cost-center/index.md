# 创建成本中心

> 用显示名称、唯一代码和 ISO-2 国家创建成本中心。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-cost-center/

### Endpoint

**POST** `https://api.verifik.co/v2/cost-centers`

在账户上创建一个成本中心。管理成本中心不消耗积分。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | 显示名称，最多 120 个字符。 Example: `西班牙运营`. |
| `code` | `string` | Yes | — | 将在 x-cost-center 中发送的值。字母、数字、.、- 和 _，最多 60 个字符。每个账户唯一。 Example: `SPAIN-OPS`. |
| `country` | `string` | Yes | — | ISO-2 国家代码，例如 ES。 |

### Example Request Body

```json
{
  "name": "西班牙运营",
  "code": "SPAIN-OPS",
  "country": "ES"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6acfbdda92451bac5d0a7ebe",
    "client": "69c2b824295cd7d276e478ad",
    "name": "西班牙运营",
    "code": "SPAIN-OPS",
    "country": "ES",
    "active": true,
    "createdAt": "2026-10-14T17:37:30.469Z",
    "updatedAt": "2026-10-14T17:37:30.469Z"
  }
}
```

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/cost-centers
```

- Body params: `name`, `code`, `country`
