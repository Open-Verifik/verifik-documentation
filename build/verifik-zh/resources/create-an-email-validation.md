# 创建邮箱验证

> 创建新的邮箱验证请求
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations`

邮箱验证是 Verifik 系统中的一个实例，可让您在身份验证和注册过程中处理并验证邮箱地址。该过程确保用户邮箱地址的真实性，并通过邮件发送方式提供安全验证。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | 将使用此邮箱验证的项目的唯一标识符。 Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | 验证方式，设为 verificationCode 或 oneTimeLink。 |
| `email` | `String` | Yes | — | 要验证的邮箱地址（空格会自动去除，并转换为小写）。 Example: `user@example.com`. |
| `type` | `String` | Yes | — | 验证类型：validation、login、onboarding 或 oneTimeLink。 |
| `expiresAt` | `String` | No | — | 验证码的到期日期（可选）。 Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | 验证后的可选重定向 URL。 Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | 用于验证通知的可选 Webhook URL。 Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | 身份核验 URL（可选）。 |
| `requires2FA` | `Boolean` | No | — | 表示是否需要双重认证的可选标志。 Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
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
    "status": "sent",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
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
  "error": "Invalid email address",
  "code": "INVALID_EMAIL"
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

### `validationMethod` 取值

| 值              | 说明                                                            |
| ------------------ | ---------------------------------------------------------------------- |
| `verificationCode` | 向邮箱地址发送 6 位数 OTP 验证码                        |
| `oneTimeLink`      | 向邮箱地址发送一次性链接                          |

### 特点

- **创建验证**：创建配置完整的新邮箱验证
- **多种方式**：支持验证码和一次性链接
- **验证类型**：标准验证、登录、onboarding 和唯一链接
- **高级配置**：重定向 URL、Webhook 和双因素身份验证
- **安全**：尝试次数控制、过期机制和防滥用
- **多种语言**：支持 JavaScript、Python、PHP 和 Swift
- **错误处理**：针对不同场景提供详细的错误响应

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/email-validations
```

- 请求体参数：`project`、`validationMethod`、`email`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`identityUrl`、`requires2FA`
