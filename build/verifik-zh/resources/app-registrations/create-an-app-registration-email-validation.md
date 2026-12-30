# 创建应用注册邮箱验证

> 为应用注册创建邮箱验证，以核验用户的邮箱地址
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/create-an-app-registration-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/app-registration`

此接口专为正处于应用注册流程中的用户创建邮箱验证流程。它会自动将邮箱验证与用户的应用注册关联，并处理 SmartEnroll 套餐的额度扣费。成功响应（200）表示 Verifik 已发送包含 OTP 的邮件…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 将执行此邮箱验证的项目 ID，即创建项目时生成的 _id Example: `6266193db77ccc8111730c90`. |
| `validationMethod` | `string` | Yes | — | 定义邮箱的验证方式。必须为 manual 或 verificationCode |
| `email` | `string` | Yes | — | 要验证的邮箱地址。此字段为必填项，会自动转换为小写并去除空格 Example: `user@example.com`. |
| `type` | `string` | Yes | — | 此邮箱验证所属的流程类型。必须为以下之一：validation、login、onboarding 或 oneTimeLink Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | OTP 验证码到期的时间戳（可选）。如未提供，将设置默认到期时间。格式：ISO 8601（例如 2024-12-31T23:59:59.000Z） |
| `redirectUrl` | `string` | No | — | 用户完成邮箱验证后重定向的 URL（可选） |
| `webhookUrl` | `string` | No | — | 用于接收验证状态变更实时通知的外部 Webhook URL（可选） |
| `requires2FA` | `boolean` | No | `s` | 表示是否需要双因素认证的布尔值（可选）。默认为 false |
| `ipAddress` | `string` | No | — | 请求邮箱验证的用户的 IP 地址（可选） |
| `language` | `string` | No | `s` | 本次发送的 OTP 邮件语言区域（例如 en、es）。OTP 邮件使用的语言以此值为准。省略时默认为 en。不受项目流程邮件模板编辑器中最后编辑的语言标签页影响。 |

### Example Request Body

```json
{
  "project": "6266193db77ccc8111730c90",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "sent",
    "validationMethod": "verificationCode",
    "extraParams": [],
    "type": "onboarding",
    "requires2FA": false,
    "deleted": false,
    "_id": "65c28d66c3abd708cc9b12e2",
    "email": "user@example.com",
    "project": "6266193db77ccc8322530c90",
    "projectFlow": "658ed28b02589f325134d7b78",
    "ipAddress": "4.246.194.90",
    "emailData": {
      "firstName": "John",
      "title": "Verifik Client App",
      "projectName": "Verifik Client App",
      "contactEmail": "support@verifik.co",
      "logo": "https://cdn.verifik.co/access/verifikprojectlogo.png",
      "authLink": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...&otp="
    },
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-02-06T19:59:58.000Z",
    "client": "613375a1eab2fe01237f81e2",
    "updatedAt": "2024-02-06T19:49:59.397Z",
    "createdAt": "2024-02-06T19:49:59.397Z",
    "__v": 0,
    "existing": false,
    "sent": true
  }
}
```

#### 409

```json
{
  "message": "missing project\n. missing validationMethod\n. missing email\n. missing type",
  "code": "MissingParameter"
}
```

#### 409 (Invalid Email Format)

```json
{
  "message": "Invalid email format",
  "code": "MissingParameter"
}
```

#### 404 (Project Not Found)

```json
{
  "code": "project_not_found",
  "message": "404:project_not_found"
}
```

#### 404 (Project Flow Not Found)

```json
{
  "code": "projectFlow_not_found",
  "message": "404:projectFlow_not_found"
}
```

> **WARNING**
创建 `App Registration Email Validations` 时应使用的 JWT 令牌由 `App Registration` 在创建时提供。您必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的令牌来认证此请求。

#### 验证方式取值

| 值 | 说明 |
| --- | --- |
| `verificationCode` | 通过邮件发送 OTP 验证码以核验用户 |
| `manual` | 无需 OTP 的人工核验流程 |

#### 类型取值

| 值 | 说明 |
| --- | --- |
| `onboarding` | 用户注册流程（推荐用于应用注册） |
| `validation` | 常规邮箱验证流程 |
| `login` | 用户身份认证流程 |
| `oneTimeLink` | 一次性链接验证 |

### 说明

- **关联应用注册**：此接口使用认证令牌中的 `appRegistrationId`，自动将邮箱验证与用户的应用注册关联。
- **额度扣费**：每次邮箱验证请求都会消耗您 SmartEnroll 套餐的额度（自动处理）。
- **增强的邮件数据**：系统会自动填充额外的邮件数据，包括来自用户信息验证的名字（如有）。
- **生成认证链接**：对于开户流程，系统会生成安全的 JWT 令牌和认证链接，提供流畅的用户体验。
- **防止重复**：如果相同邮箱、项目流程和类型已存在有效的邮箱验证，系统将重新发送现有 OTP，而不会创建新的。
- **安全功能**：系统会根据您的项目流程配置验证邮箱安全策略和身份核验要求。
- **邮箱格式**：邮箱地址会自动转换为小写并去除空格。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/email-validations/app-registration
```

- 请求体参数：`project`、`validationMethod`、`email`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`requires2FA`、`ipAddress`、`language`
