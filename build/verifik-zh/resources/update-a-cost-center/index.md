# 更新成本中心

> 更改成本中心的名称、代码、国家或启用状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/update-a-cost-center/

### Endpoint

**PUT** `https://api.verifik.co/v2/cost-centers/{id}`

更新一个成本中心。只发送要更改的字段。已经记录的请求仍保留当时的成本中心。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 显示名称，最多 120 个字符。 Example: `西班牙运营`. |
| `code` | `string` | No | — | 新的请求头值。字母、数字、.、- 和 _，最多 60 个字符。每个账户唯一。 |
| `country` | `string` | No | — | ISO-2 国家代码。 |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
}
```

### Example Request Body

```json
{
  "name": "西班牙运营",
  "active": true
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
    "updatedAt": "2026-10-14T18:02:11.120Z"
  }
}
```

纯文本 Markdown 参考

### Endpoint

```
PUT https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
- Body params: `name`, `code`, `country`
