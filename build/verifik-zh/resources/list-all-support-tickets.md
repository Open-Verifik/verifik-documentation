# 列出所有支持工单

> 获取所有支持工单列表，支持可选筛选和分页
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-support-tickets/

### Endpoint

**GET** `https://api.verifik.co/v2/support-tickets`

获取支持工单列表，支持可选筛选和分页。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | 分页页码。 Example: `1`. |
| `limit` | `number` | No | — | 每页条目数。 Example: `10`. |
| `status` | `string` | No | — | 按工单状态筛选。 Example: `open`. |
| `category` | `string` | No | — | 按工单类别筛选。 Example: `technical`. |
| `priority` | `string` | No | — | 按工单优先级筛选。 Example: `high`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "open",
  "category": "technical",
  "priority": "high",
  "countByStatus": true
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": [
    {
      "_id": "support_ticket_123456789",
      "title": "API Integration Issue",
      "description": "Having trouble integrating the biometric validation API...",
      "status": "open",
      "priority": "high",
      "category": "technical",
      "client": "client_123456789",
      "assignedTo": null,
      "tags": [
        "api",
        "authentication",
        "biometric"
      ],
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "counts": {
    "open": 5,
    "pending": 3,
    "in_progress": 2,
    "resolved": 10,
    "closed": 8
  }
}
```

#### 错误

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
GET https://api.verifik.co/v2/support-tickets
```

- 查询参数：`page`、`limit`、`status`、`category`、`priority`
