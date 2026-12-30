# 列出所有邮箱验证

> 获取所有邮箱验证的列表，可选择筛选和分页
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-email-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations`

此服务获取所有邮箱验证的列表，可选择筛选和分页。您可以按项目、状态、类型及其他参数筛选，以查找特定的邮箱验证。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | 分页页码（默认值：1）。 |
| `limit` | `Number` | No | — | 每页记录数（默认值：10，最大值：100）。 |
| `project` | `String` | No | — | 按项目 ID 筛选。 |
| `status` | `String` | No | — | 按状态筛选：new、sent、validated、expired、failed。 |
| `type` | `String` | No | — | 按类型筛选：validation、login、onboarding、oneTimeLink。 |
| `email` | `String` | No | — | 按邮箱地址筛选。 |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "populates[]": [
    "client",
    "project"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "email_validation_123456789",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "project": {
        "_id": "project_123456789",
        "name": "Example Project",
        "description": "Example project description"
      },
      "status": "validated",
      "email": "user@example.com",
      "type": "validation",
      "validationMethod": "verificationCode",
      "expiresAt": "2024-01-15T11:30:00Z",
      "attempts": 1,
      "maxAttempts": 3,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validatedAt": "2024-01-15T10:32:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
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

#### `Content-Type`

**类型：** String
**必填：** 必填
**值：** `application/json`

#### `Authorization`

**类型：** String
**必填：** 必填
**值：** `Bearer {YOUR_ACCESS_TOKEN}`

### 特点

- **完整列表**：获取您账户中的所有邮箱验证
- **分页**：支持通过页码和条数限制进行分页
- **高级筛选**：按项目、状态、类型和邮箱地址筛选
- **数据展开**：包含客户端和项目数据等关联信息
- **多种状态**：按状态筛选（new、sent、validated、expired、failed）
- **多种语言**：支持 JavaScript、Python、PHP 和 Swift
- **详细信息**：包含尝试次数、限制和验证时间戳

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/email-validations
```

- 查询参数：`page`、`limit`、`project`、`status`、`type`、`email`
