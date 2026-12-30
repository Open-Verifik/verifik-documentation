# 验证应用注册的邮箱

> 验证应用注册过程中发送到用户邮箱的 OTP
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/validate-an-app-registration-email-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/email-validations/{id}`

此接口验证在 onboarding（应用注册）过程中发送到用户邮箱的一次性密码（OTP）。它确认用户提供的 OTP 是否正确，并相应更新验证状态。此路由专为正在进行应用注册流程的用户设计。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要确认的邮箱验证的唯一标识符，即创建邮箱验证时返回的 _id |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | — | 创建邮箱验证时使用的邮箱地址。空格会自动去除，并转换为小写 Example: `user@example.com`. |
| `otp` | `number` | Yes | — | 发送到用户邮箱的一次性密码（OTP） Example: `123456`. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "email": "user@example.com",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "email": "user@example.com",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "email_validation_not_found",
  "message": "404:email_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing_email_and_otp"
}
```

#### 412

```json
{
  "code": "emailValidation_has_expired",
  "message": "412:emailValidation_has_expired"
}
```

> **WARNING**
验证 `Onboarding Email Validations` 时应使用的 JWT 令牌在创建 `App Registration` 时提供。您必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的令牌来认证此请求。

### 说明

- **Onboarding 流程**：此接口专为正在进行应用注册的用户设计，邮箱验证是其 onboarding 过程的一部分。
- **OTP 过期**：OTP 的有效期有限（通常为 10 分钟），超过预设时间后即失效。已过期的 OTP 无法验证。
- **状态更新**：验证成功后，邮箱验证状态会自动更新为 "validated"，并可能触发其他 onboarding 步骤。
- **Webhook 事件**：验证事件会触发 Webhook 通知，用于跟踪和集成。
- **关联应用注册**：通过此接口验证后，邮箱验证会自动关联到用户的应用注册记录。
- **邮箱格式**：处理过程中，邮箱地址会自动转换为小写并去除空格。
- **演示模式**：如果项目处于演示模式，可接受特殊的演示 OTP 用于测试。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/email-validations/{id}
```

- 路径参数：`id`
- 请求体参数：`email`、`otp`
