# 创建应用登录生物识别验证

> 创建专用于应用登录流程的生物识别验证
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-login`

创建专用于应用登录流程的生物识别验证

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 将使用此生物识别验证的项目的唯一标识符。 Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | 项目流程配置的唯一标识符。 Example: `507f1f77bcf86cd799439015`. |
| `identifier` | `string` | Yes | — | 用户或会话的唯一标识符（例如邮箱、电话或自定义 ID）。 Example: `user@example.com`. |
| `type` | `string` | Yes | — | 对于此接口，必须设为 login。 |
| `expiresAt` | `string` | No | — | 验证会话的到期日期（可选）。 Example: `2024-12-31T23:59:59.000Z`. |
| `redirectUrl` | `string` | No | — | 验证后的可选重定向 URL。 Example: `https://yourapp.com/success`. |
| `webhookUrl` | `string` | No | — | 用于验证通知的可选 Webhook URL。 Example: `https://yourapp.com/webhook`. |
| `requires2FA` | `boolean` | No | — | 表示是否需要双重认证的可选标志。 Example: `false`. |
| `ipAddress` | `string` | No | — | 用户的 IP 地址（可选）。 Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | — | 通过邮件发送验证链接的可选标志。 Example: `true`. |
| `email` | `string` | No | — | 用于接收验证链接的邮箱地址（sendViaEmail 为 true 时必填）。 Example: `user@example.com`. |
| `language` | `string` | No | `s` | 邮件模板的语言（en/es）。默认为 "en"。 |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "identifier": "user@example.com",
  "type": "login",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "redirectUrl": "https://yourapp.com/success",
  "webhookUrl": "https://yourapp.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "livenessSession": {
      "_id": "674de8df21c72be3cc42b8a7",
      "identifier": "user@example.com",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "active",
      "expiresAt": "2024-12-02T17:15:35.000Z",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "biometricValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "new",
      "livenessSession": "674de8df21c72be3cc42b8a7",
      "type": "login",
      "url": "https://access.verifik.co/sign-in/507f1f77bcf86cd799439011?type=liveness",
      "assignedCollection": "507f1f77bcf86cd799439016",
      "collectionCode": "col_12345",
      "redirectUrl": null,
      "webhook": null,
      "requires2FA": false,
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 403

```json
{
  "code": "token_not_right",
  "message": "403:token_not_right"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project"
}
```

#### 404

```json
{
  "code": "Project_not_found_or_featured_disabled",
  "message": "404:Project_not_found_or_featured_disabled"
}
```

### 概述

生物识别验证是 Verifik 系统中的一个实例，可在登录过程中通过人脸识别和活体检测来处理和验证用户身份。此接口专为正处于应用登录流程中的用户设计。

### 功能

- **登录专用验证**：专为应用登录生物识别验证流程设计
- **活体检测**：具备防伪冒技术的先进人脸识别
- **安全会话**：自动创建带有效期的安全活体检测会话
- **多种编程语言**：支持 JavaScript、Python、PHP 和 Swift
- **邮件集成**：可选的邮件通知，附带验证链接
- **支持 Webhook**：实时通知验证事件
- **多语言模板**：支持英文和西班牙文邮件模板
- **安全功能**：IP 地址跟踪和 2FA 支持

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/biometric-validations/app-login
```

- 请求体参数：`project`、`projectFlow`、`identifier`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`requires2FA`、`ipAddress`、`sendViaEmail`、`email`、`language`
