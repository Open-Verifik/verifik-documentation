# 获取邮箱验证

> 使用唯一标识符获取特定的邮箱验证记录
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/retrieve-an-email-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/email-validations/{id}`

此服务使用唯一标识符获取特定的邮箱验证记录。响应包含邮箱验证过程的全部详情，包括状态、OTP 信息和关联的项目数据。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 唯一 ID 路径参数。 |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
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
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 1,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z",
    "validatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "success": false,
  "error": "Email validation not found",
  "code": "EMAIL_VALIDATION_NOT_FOUND"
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

- **按 ID 获取**：使用唯一 ID 获取特定的邮箱验证
- **完整信息**：包含验证过程的所有详情
- **关联数据**：客户端、项目和项目流程信息
- **详细状态**：当前状态、尝试次数、限制和时间戳
- **配置**：重定向 URL、Webhook 和安全配置
- **多种语言**：支持 JavaScript、Python、PHP 和 Swift
- **错误处理**：针对不同场景提供详细的错误响应

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/email-validations/{id}
```

- 路径参数：`id`
