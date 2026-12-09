# 查询一个成本中心

> 按 id 查询一个成本中心。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/retrieve-a-cost-center/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers/{id}`

返回账户上的一个成本中心，包括代码、国家和是否启用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "6acfbdda92451bac5d0a7ebe"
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
GET https://api.verifik.co/v2/cost-centers/{id}
```

- Path params: `id`
