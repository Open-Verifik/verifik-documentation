# 列出所有手机验证

> 检索所有手机验证列表，支持可选筛选与分页
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-phone-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/phone-validations`

此服务检索所有手机验证列表，支持可选筛选与分页。您可以按项目、状态、类型及其他参数筛选，以查找特定的手机验证。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `： Number` | No | — | 类型： Number 必需： 否 分页页码（默认：1）。 |
| `limit` | `： Number` | No | — | 类型： Number 必需： 否 每页记录数（默认：10，最大：100）。 |
| `project` | `： String` | No | — | 类型： String 必需： 否 按项目 ID 筛选。 |
| `status` | `： String` | No | — | 类型： String 必需： 否 按状态筛选：new、sent、validated、failed。 |
| `type` | `： String` | No | — | 类型： String 必需： 否 按类型筛选：validation、login、onboarding。 |
| `countryCode` | `： String` | No | — | 类型： String 必需： 否 按国家代码筛选。 Example: `+1`. |
| `phone` | `： String` | No | — | 类型： String 必需： 否 按手机号码筛选。 |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "validated",
  "type": "validation",
  "countryCode": "+1",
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
      "_id": "phone_validation_123456789",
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
      "countryCode": "+1",
      "phone": "1234567890",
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
**必需：** 必需
**值：** `application/json`

#### `Authorization`

**类型：** String
**必需：** 必需
**值：** `Bearer {YOUR_ACCESS_TOKEN}`

## 功能

- **完整列表**：检索您账户中的所有手机验证
- **分页**：支持使用 page 与 limit 控制分页
- **高级筛选**：按项目、状态、类型、国家代码与手机号码筛选
- **数据填充**：包含客户端与项目等关联信息
- **多种状态**：按状态筛选（new、sent、validated、failed）
- **国家代码**：按国际国家代码进行特定筛选
- **多语言**：支持 JavaScript、Python、PHP 和 Swift
- **详细信息**：包含尝试次数、限制与验证时间戳

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/phone-validations
```

- Query params: `page`, `limit`, `project`, `status`, `type`, `countryCode`, `phone`
