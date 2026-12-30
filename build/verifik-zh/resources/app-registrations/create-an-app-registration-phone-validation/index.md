# 创建应用注册电话验证

> 为应用注册创建电话验证，以核验用户的电话号码
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/create-an-app-registration-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations/app-registration`

电话验证是 Verifik 系统中的一个实例，可在应用注册过程中处理和验证电话号码。该流程确保用户电话号码的真实性，并通过短信或 WhatsApp 发送方式提供安全的核验。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | 将使用此电话验证的项目的唯一标识符 Example: `507f1f77bcf86cd799439011`. |
| `validationMethod` | `string` | Yes | — | 验证方式。必须为 verificationCode |
| `phone` | `string` | Yes | — | 要验证的电话号码。处理时会自动去除空格 Example: `62647737`. |
| `countryCode` | `string` | Yes | — | +XXX 格式的电话国家区号（如巴拿马 +507、美国 +1）。必须为 + 后接 1 至 3 位数字 |
| `type` | `string` | Yes | — | 验证类型。必须为以下之一：validation、login、onboarding 或 oneTimeLink Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | 验证码的到期日期（可选）。如未提供，将设置默认到期时间。格式：ISO 8601（例如 2024-12-31T23:59:59.000Z） |
| `redirectUrl` | `string` | No | — | 验证后重定向的 URL（可选） |
| `webhookUrl` | `string` | No | — | 用于验证通知的 Webhook URL（可选） |
| `identityUrl` | `string` | No | — | 身份核验 URL（可选） |
| `requires2FA` | `boolean` | No | `s` | 表示是否需要双因素认证的标志（可选）。默认为 false |
| `ipAddress` | `string` | No | — | 用户的 IP 地址（可选） |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "validationMethod": "verificationCode",
  "phone": "62647737",
  "countryCode": "+507",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "sent",
    "countryCode": "+507",
    "phone": "62647737",
    "phoneGateway": "whatsapp",
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-12-02T17:15:35.000Z",
    "phoneData": {},
    "type": "validation",
    "redirectUrl": "https://api.verifik.co",
    "requires2FA": false,
    "ipAddress": "172.17.0.1",
    "language": "en",
    "_id": "674de8df21c72be3cc42b8a7",
    "updatedAt": "2024-12-02T17:05:36.788Z",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "__v": 0,
    "new": true
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project\n. missing validationMethod\n. missing phone\n. missing countryCode\n. missing type"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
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
创建 `App Registration Phone Validations` 时应使用的 JWT 令牌由 `App Registration` 在创建时提供。您必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的令牌来认证此请求。

#### 验证方式取值

| 值 | 说明 |
| --- | --- |
| `verificationCode` | 向电话号码发送一次性密码（OTP）以进行核验 |

#### 类型取值

| 值 | 说明 |
| --- | --- |
| `onboarding` | 用户注册期间的电话核验（推荐用于应用注册） |
| `validation` | 常规电话号码验证 |
| `login` | 用户登录期间的电话核验 |
| `oneTimeLink` | 一次性链接验证 |

### 说明

- **国家区号格式**：`countryCode` 必须为 `+XXX` 格式，其中 X 为数字（1–3 位）。例如：`+1`、`+507`、`+52`。
- **电话号码**：处理时会自动去除电话号码中的空格。
- **OTP 安全**：为保障安全，OTP 在存储前会使用 bcrypt 加密。
- **默认网关**：根据您的项目流程配置，电话验证默认使用 WhatsApp 发送方式。
- **自动关联**：通过 app-registration 接口创建时，电话验证会自动与用户的应用注册记录关联。
- **额度扣费**：此接口会自动从您的 SmartEnroll 套餐中扣除额度。
- **需要应用注册**：此接口需要有效的应用注册会话。必须使用创建应用注册时返回的令牌。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/phone-validations/app-registration
```

- 请求体参数：`project`、`validationMethod`、`phone`、`countryCode`、`type`、`expiresAt`、`redirectUrl`、`webhookUrl`、`identityUrl`、`requires2FA`、`ipAddress`
