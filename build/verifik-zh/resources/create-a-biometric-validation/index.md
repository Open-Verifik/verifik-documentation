# 创建生物识别验证

> 通过 POST /v2/biometric-validations 创建新的生物识别验证请求。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

创建生物识别验证会话，在验证、登录、onboarding 或一次性链接流程中，通过人脸识别和被动活体检测核验用户身份。

- 支持 SmartAccess 与 SmartEnroll
- 可选的邮件链接与 Webhook

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 将运行此生物识别验证的项目的唯一 ObjectId。 Example: `project_123456789`. |
| `projectFlow` | `string` | Yes | — | 项目流程配置的唯一 ObjectId。 Example: `flow_123456789`. |
| `identifier` | `string` | Yes | — | 用户或会话的唯一标识符（邮箱、电话或自定义用户 ID）。 Example: `user@example.com`. |
| `type` | `string` | Yes | — | 验证流程类型（`validation`、`login`、`onboarding` 或 `oneTimeLink`）。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | — | 验证会话的 ISO-8601 过期时间戳（可选）。 Example: `2026-12-15T11:30:00Z`. |
| `redirectUrl` | `string` | No | — | 完成后的重定向 URL（可选）。 Example: `https://example.com/success`. |
| `webhookUrl` | `string` | No | — | 用于接收完成通知的 Webhook URL（可选）。 Example: `https://example.com/webhook`. |
| `requires2FA` | `boolean` | No | `false` | 是否需要双因素身份验证。 |
| `ipAddress` | `string` | No | — | 最终用户的客户端 IP 地址（可选）。 Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | `false` | 是否通过邮件发送验证链接的标志（可选）。 |
| `email` | `string` | Conditional | — | 收件人邮箱地址（当 `sendViaEmail` 为 `true` 时必填）。 Example: `user@example.com`. |
| `language` | `string` | No | `en` | 邮件模板的语言（`en` 或 `es`）。 Values: `en`, `es`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2026-12-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

已创建生物识别验证会话。

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "new",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2026-12-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:30:00Z"
  }
}
```

#### 409 MissingParameter

缺少必填参数或参数无效。

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

## `type` 取值

- `validation` — 常规生物识别身份验证。
- `login` — 用户身份验证时的生物识别验证。
- `onboarding` — 用户注册时的生物识别验证。
- `oneTimeLink` — 一次性托管生物识别验证链接。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/biometric-validations
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 必填请求体：`project`、`projectFlow`、`identifier`、`type`（`validation` | `login` | `onboarding` | `oneTimeLink`）。
