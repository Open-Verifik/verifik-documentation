# 列出所有额度记录

> 获取所有额度记录的列表，可选择筛选和分页
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-credit-records/

### Endpoint

**GET** `https://api.verifik.co/v2/credits`

获取 Verifik 系统中的额度记录列表。此接口返回额度对象数组，每个对象都包含额度交易、余额及关联客户端账户的详细信息。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | 指定分页的页码，从 1 开始。 |
| `perPage` | `Number` | No | — | 定义分页时每页的条目数。 Example: `20`. |
| `populates[]` | `String` | No | — | 展开指定字段，将标识符引用转换为完整对象。可用选项：client、superAdmin Values: `client`, `superAdmin`. |
| `wherestatus` | `String` | No | — | 按状态筛选的 where 条件。选项：approved、pending、failed、postPaid Values: `approved`, `pending`, `failed`, `postPaid`. |
| `wherecategory` | `String` | No | — | 按类别筛选的 where 条件。选项：purchase、usage Values: `purchase`, `usage`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "populates[]": [
    "client"
  ],
  "where_status": "approved",
  "where_category": "purchase"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "credit_123456789",
      "amount": 1000,
      "status": "approved",
      "category": "purchase",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "description": "Credit purchase for API usage",
      "transactionId": "txn_123456789",
      "paymentMethod": "credit_card",
      "currency": "USD",
      "exchangeRate": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 20,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/credits
```

- 查询参数：`page`、`perPage`、`populates[]`、`wherestatus`、`wherecategory`
