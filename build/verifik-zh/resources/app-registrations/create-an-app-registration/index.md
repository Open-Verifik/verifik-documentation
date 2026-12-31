# 创建应用注册

> 创建新的应用注册，用于用户认证和验证
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/create-an-app-registration/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations`

创建应用注册实例，为特定项目和项目流程启动用户开户、KYC 验证和认证。返回有效期 120 分钟的限定范围 JWT 令牌，用于关联证件、邮箱、电话和生物识别验证。

- 托管 SmartEnroll 入口
- 会话令牌 TTL：120 分钟
- 不会创建重复会话

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 与此注册关联的项目的唯一 ID。 Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | 定义注册和验证流程的项目流程的唯一 ID。 Example: `507f1f77bcf86cd799439015`. |
| `email` | `string` | Conditional | — | 要注册的用户的邮箱地址。`email` 或 `phone` 必须提供其一。 Example: `user@example.com`. |
| `phone` | `string` | Conditional | — | The phone number for the user to be registered (digits only, no spaces). Either `email` or `phone` is required. Example: `1234567890`. |
| `countryCode` | `string` | Conditional | — | 与电话号码关联的国家区号。提供 `phone` 时必填。格式：`+123`（1–3 位数字）。 |
| `fullName` | `string` | No | — | 注册人的全名。 Example: `John Doe`. |
| `firstName` | `string` | No | — | 注册人的名字。 |
| `lastName` | `string` | No | — | 注册人的姓氏。 |
| `language` | `string` | No | `en` | Locale for OTP and related emails during registration (for example `en`, `es`). The hosted SmartEnroll SDK sends the enrollee's active UI language. This is **not** controlled by which language tab you last edited in the project-flow email template editor. Values: `en`, `es`, `fr`, `pt`. |

请至少提供 `email` 或 `phone`（附 `countryCode`）。创建后如需恢复未完成的注册，请调用 `POST /v2/app-registrations/{id}/resend-link`，而不要再次调用此接口。

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

应用注册已创建，初始状态为 STARTED，并附有效期 120 分钟的注册令牌。

```json
{
  "data": {
    "appRegistration": {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "STARTED",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 409 Missing Contact

未提供邮箱或手机号。

```json
{
  "message": "Needs an email or a phone at least",
  "code": "MissingParameter",
  "status": 409
}
```

#### 409 Email Domain

邮箱域名被项目流程策略阻止。

```json
{
  "message": "email domain not allowed",
  "code": "PreconditionFailed",
  "status": 409
}
```

#### 409 Country Code

提供了电话号码但缺少必填的 countryCode。

```json
{
  "message": "missing countryCode",
  "code": "MissingParameter",
  "status": 409
}
```

> **WARNING: 会话令牌与继续注册**
创建应用注册时会返回一个 `token`。您必须使用此令牌为**应用注册**创建[证件验证](/verifik-zh/resources/app-registrations/create-an-app-registration-document-validation)、[邮箱验证](/verifik-zh/resources/app-registrations/create-an-app-registration-email-validation)、[电话验证](/verifik-zh/resources/app-registrations/create-an-app-registration-phone-validation)和[生物识别验证](/verifik-zh/resources/app-registrations/create-an-app-registration-biometric-validation)，以确保这些验证与应用注册人关联。

创建令牌的有效期为 **120 分钟**。请**勿**使用相同的 `email` 或 `phone` 再次调用此接口来“刷新”会话，否则会返回 `409:email_is_registered_already` 或 `409:phone_is_registered_already`。如需恢复未完成的托管注册，请调用[重新发送应用注册链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)，并将用户重定向到 `data.link`。产品指南：[恢复未完成的注册](/verifik-zh/smartenroll/resume)。

## 说明

- **生成令牌**：响应中会返回 JWT 令牌，后续验证请求（邮箱、电话、证件、生物识别）必须使用该令牌。
- **联系信息**：必须提供 `email` 或 `phone`（附 `countryCode`），也可以两者都提供。
- **姓名字段**：可以使用 `fullName`，或使用 `firstName`/`lastName` 组合。
- **电话格式**：电话号码只能包含数字（不含空格、连字符或其他字符）。
- **国家区号**：必须为 `+XXX` 格式，其中 X 为数字（1–3 位）。
- **状态**：新的应用注册以 `STARTED` 状态开始。
- **语言**：如未提供，默认为 `"en"`。
- **恢复未完成的会话**：请使用[重新发送应用注册链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)。不要使用相同的联系信息重新创建注册。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/app-registrations
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填参数：`project`、`projectFlow`，以及至少 `email` 或 `phone`（附 `countryCode`）之一。
- 可选参数：`fullName`、`firstName`、`lastName`、`language`（默认 `"en"`）。
