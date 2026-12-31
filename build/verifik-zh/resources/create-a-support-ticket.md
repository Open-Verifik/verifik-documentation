# 创建支持工单

> 为客户支持创建新的工单
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-support-ticket/

### Endpoint

**POST** `https://api.verifik.co/v2/support-tickets`

此接口用于为客户支持和问题跟踪创建新的支持工单。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | — | 支持工单的标题或主题。 Example: `API Integration Issue`. |
| `description` | `string` | Yes | — | 问题或请求的详细描述。 |
| `priority` | `string` | Yes | — | 优先级：low、medium、high、urgent |
| `category` | `string` | Yes | — | Category: technical, billing, account, feature_request, general |
| `tags` | `array of string` | No | — | 用于对工单分类的标签数组。 |

### Example Request Body

```json
{
  "title": "API 集成问题",
  "description": "集成生物识别验证 API 时遇到问题，认证时出现 401 错误。",
  "priority": "high",
  "category": "technical",
  "tags": [
    "api",
    "authentication",
    "biometric"
  ],
  "attachments": [
    {
      "filename": "error_logs.txt",
      "url": "https://storage.verifik.co/attachments/error_logs.txt",
      "size": 1024,
      "type": "text/plain"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "support_ticket_123456789",
    "title": "API Integration Issue",
    "description": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
    "status": "open",
    "priority": "high",
    "category": "technical",
    "client": "client_123456789",
    "assignedTo": null,
    "threads": [
      {
        "author": "client_123456789",
        "message": "Having trouble integrating the biometric validation API. Getting 401 errors when trying to authenticate.",
        "timestamp": "2024-01-15T10:30:00Z",
        "type": "user"
      }
    ],
    "attachments": [
      {
        "filename": "error_logs.txt",
        "url": "https://storage.verifik.co/attachments/error_logs.txt",
        "size": 1024,
        "type": "text/plain"
      }
    ],
    "tags": [
      "api",
      "authentication",
      "biometric"
    ],
    "resolution": null,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z",
    "resolvedAt": null
  }
}
```

#### 错误

```json
{
  "error": "Title is required",
  "message": "TITLE_REQUIRED"
}
```

#### 错误 (2)

```json
{
  "error": "Invalid priority level",
  "message": "INVALID_PRIORITY"
}
```

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/support-tickets
```

- 请求体参数：`title`、`description`、`priority`、`category`、`tags`
