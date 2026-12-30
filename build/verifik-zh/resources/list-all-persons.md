# 列出所有人员

> 获取人脸识别系统中所有人员的列表
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

返回为您的客户端存储的已注册人员，支持分页、集合/状态筛选以及可选的关联数据展开。

- 免费读取调用（0 额度）
- 分页（每页最多 100 条）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 页码。 Example: `1`. |
| `limit` | `number` | No | `10` | 每页数量（最大 `100`）。 |
| `collection` | `string` | No | — | 按集合 ID 筛选。 |
| `status` | `string` | No | — | 按注册状态筛选。 Values: `active`, `inactive`, `pending`. Example: `active`. |
| `populates[]` | `string[]` | No | — | 要包含的关联数据（`collections`、`client`）。 Values: `collections`, `client`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": [
    "collections"
  ]
}
```

### Sample Responses

#### 200 OK

分页的已注册人员数组。

```json
{
  "id": "PL7Q1",
  "data": [
    {
      "_id": "person_123456789",
      "name": "John Doe",
      "gender": "M",
      "date_of_birth": {
        "year": 1990,
        "month": 1,
        "day": 15
      },
      "nationality": "US",
      "collections": [
        {
          "_id": "collection_123456789",
          "name": "VIP Customers"
        }
      ],
      "notes": "VIP customer",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Invalid Params

```json
{
  "message": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## 说明

- `limit` 上限为 **100**；请使用 `page` 遍历较大的结果集。
- 如果需要内嵌的 `collections` 或 `client` 对象而非原始 ID，请使用 `populates[]`。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 查询参数：`page`、`limit`、`collection`、`status`、`populates[]`。
