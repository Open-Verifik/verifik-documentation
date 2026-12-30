# 验证应用注册的电话号码

> 验证应用注册过程中发送到用户手机的 OTP
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/validate-an-app-registration-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

此接口验证在应用注册（onboarding）过程中发送到用户手机的一次性密码（OTP）。它确认用户提供的 OTP 是否正确，并相应更新验证状态。此路由专为正在进行应用注册流程的用户设计。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | 创建电话验证时使用的电话号码。处理过程中会自动去除空格 Example: `62647737`. |
| `countryCode` | `string` | Yes | — | +XXX 格式的电话国家区号（如巴拿马 +507、美国 +1）。必须为 + 后接 1 至 3 位数字 |
| `otp` | `number` | Yes | — | 发送到用户手机的一次性密码（OTP） Example: `123456`. |
| `project` | `string` | No | — | 项目的唯一标识符。可选，有助于缩小验证范围 |
| `projectFlow` | `string` | No | — | 项目流程的唯一标识符。可选，有助于缩小验证范围 |
| `phoneGateway` | `string` | No | — | 使用的发送方式：sms、whatsapp 或 none |

### Example Request Body

```json
{
  "phone": "62647737",
  "countryCode": "+507",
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
    "countryCode": "+507",
    "phone": "62647737",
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
  "code": "phone_validation_not_found",
  "message": "404:phone_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing phone\n. missing countryCode\n. missing otp"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

> **WARNING**
验证 `App Registration Phone Validations` 时应使用的 JWT 令牌在创建 `App Registration` 时提供。您必须使用创建[应用注册](/verifik-zh/resources/app-registrations/create-an-app-registration)时返回的令牌来认证此请求。

### 说明

- **Onboarding 流程**：此接口专为正在进行应用注册的用户设计，电话验证是其 onboarding 过程的一部分。
- **OTP 过期**：OTP 的有效期有限（通常为 10 分钟），超过预设时间后即失效。已过期的 OTP 无法验证。
- **状态更新**：验证成功后，电话验证状态会自动更新为 "validated"，并可能触发其他 onboarding 步骤。
- **Webhook 事件**：验证事件会触发 Webhook 通知，用于跟踪和集成。
- **人脸活体检测**：在 onboarding 过程中，某些项目流程可能会建议在电话验证后进行人脸活体检测。
- **关联应用注册**：通过此接口验证后，电话验证会自动关联到用户的应用注册记录。
- **电话号码格式**：处理过程中会自动去除电话号码中的空格。
- **国家/地区代码格式**：国家/地区代码必须采用 `+XXX` 格式，其中 X 为数字（1 至 3 位）。

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/phone-validations
```

- 请求体参数：`phone`、`countryCode`、`otp`、`project`、`projectFlow`、`phoneGateway`
