# 列出清单

> 列出客户账号上已保存的 Check List，最新的在前
> Canonical docs: https://docs.verifik.co/verifik-zh/check-list/list-all-check-lists/

### Endpoint

**GET** `https://api.verifik.co/v2/check-lists`

返回该客户已保存的列表。每条包含 name、countries、domains、featureCodes 和 status。当带有 page 时，响应还会包含 total、limit、page 和 pages。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | — | 设置后，API 会分页并返回 total、limit、page 和 pages。省略则只返回匹配的数组。 Example: `1`. |
| `perPage` | `integer` | No | — | 每页条数。limit 的别名。即使省略 page 也会生效。 Example: `20`. |
| `limit` | `integer` | No | — | 每页条数。perPage 的别名。 |
| `search` | `string` | No | — | 不区分大小写的名称筛选。 Example: `Colombia`. |
| `text` | `string` | No | — | search 的别名。 |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "search": "Colombia"
}
```

### Sample Responses

#### 200 with page

```json
{
  "data": [
    {
      "_id": "6aa224c87034a338385c28c0",
      "client": "507f1f77bcf86cd799439013",
      "name": "KYC Colombia",
      "countries": [
        "Colombia",
        "Chile"
      ],
      "domains": [
        "people"
      ],
      "featureCodes": [
        "co-cedula"
      ],
      "status": "draft",
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:33:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 without page

```json
{
  "data": [
    {
      "_id": "6aa224c87034a338385c28c0",
      "client": "507f1f77bcf86cd799439013",
      "name": "KYC Colombia",
      "countries": [
        "Colombia",
        "Chile"
      ],
      "domains": [
        "people"
      ],
      "featureCodes": [
        "co-cedula"
      ],
      "status": "draft",
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:33:00.000Z"
    }
  ]
}
```

#### 403

```json
{
  "message": "Client context required",
  "code": "Forbidden"
}
```

列出已认证客户上保存的 Check List。结果只属于该客户，并按 `updatedAt` 降序排列（最新的在前）。此调用不会执行查询，也不会消耗积分。

使用 `search`（或 `text`）按名称筛选。需要分页元数据时发送 `page`。省略 `page` 时，匹配的数组放在 `data` 中，不包含 `total` / `pages` 字段。

### Notes

- 列表属于 JWT 上的客户。你无法读取其他客户的列表。
- 排序始终按最新的 `updatedAt` 在前。
- `search` 和 `text` 做同样的不区分大小写名称匹配。
- `perPage` 和 `limit` 是别名。如果发送 `limit` 而不发送 `page`，数组仍会被截断。
- 此接口不消耗积分，也不会执行已保存的服务。
- 产品说明：[Check List](/verifik-zh/check-list)。创建：[创建清单](/verifik-zh/check-list/create-a-check-list)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/check-lists
```

- Query params: `page`, `perPage`, `limit`, `search`, `text`
