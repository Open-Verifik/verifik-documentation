# 确认邮箱验证

> 提供验证码以完成邮箱验证
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/validate-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/{id}/validate`

此服务通过所提供的验证码完成邮箱验证。系统会将其与已存储的验证码进行比对，并相应更新验证状态。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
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

### Example Request Body

```json
{
  "verificationCode": "123456"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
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

#### 400

```json
{
  "success": false,
  "error": "Invalid verification code",
  "code": "INVALID_CODE"
}
```

#### 409

```json
{
  "success": false,
  "error": "Verification code expired",
  "code": "CODE_EXPIRED"
}
```

#### 410

```json
{
  "success": false,
  "error": "Maximum attempts exceeded",
  "code": "MAX_ATTEMPTS_EXCEEDED"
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

- **验证码验证**：验证通过邮件发送的 6 位 OTP 验证码
- **尝试次数控制**：跟踪验证尝试次数和最大限制
- **过期**：对过期验证码返回相应的响应
- **状态更新**：验证成功后更新验证状态
- **时间戳**：记录验证完成的时间
- **多种语言**：支持 JavaScript、Python、PHP 和 Swift
- **错误处理**：针对不同场景提供详细的错误响应

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/email-validations/{id}/validate
```

- 路径参数：`id`
