# 列出成本中心

> 列出账户上的成本中心，可按启用状态、国家和页码筛选。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-cost-centers/

### Endpoint

**GET** `https://api.verifik.co/v2/cost-centers`

返回账户上的成本中心，先按国家、再按名称排序。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `boolean` | No | — | true 只返回启用的，false 只返回停用的。省略则两者都返回。 |
| `country` | `string` | No | — | ISO-2 国家代码，例如 ES。 |
| `page` | `number` | No | — | 页码，从 1 开始。 |

### Example Query

```json
{
  "active": true,
  "country": "ES",
  "page": 1,
  "limit": 50
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "6acfbdda92451bac5d0a7ebe",
      "client": "69c2b824295cd7d276e478ad",
      "name": "西班牙运营",
      "code": "SPAIN-OPS",
      "country": "ES",
      "active": true,
      "createdAt": "2026-10-14T17:37:30.469Z",
      "updatedAt": "2026-10-14T17:37:30.469Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pages": 1,
  "limit": 50
}
```

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cost-centers
```

- Query params: `active`, `country`, `page`
