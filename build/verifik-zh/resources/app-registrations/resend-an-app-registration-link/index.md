# 重新发送应用注册链接

> 为未完成的应用注册生成新的 SmartEnroll 托管续办 URL
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/app-registrations/resend-an-app-registration-link/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations/{id}/resend-link`

为已有但未完成的应用注册生成新的 SmartEnroll 托管续办 URL。将最终用户重定向到 data.link，使其从当前步骤继续，而无需重新注册。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要恢复的应用注册的 _id。路径参数。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sendEmail` | `boolean` | No | — | 如果为 true（或 "true"），则将续办链接通过邮件发送给注册人。如果省略或为 false，则仅返回 token 和 link。 |
| `recipientEmail` | `string` | No | — | 覆盖邮件收件人。仅限超级管理员。客户端令牌必须省略此字段；系统将使用注册记录中的注册人邮箱。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sendEmail": false
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "link": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "Alex",
    "lastName": "Rivera",
    "fullName": "Alex Rivera",
    "email": "alex.rivera@example.com",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "optional",
      "liveness": "optional",
      "form": "skip"
    },
    "appRegistrationId": "6a98727a47eb5690a7f0b68f",
    "status": "ONGOING",
    "expiresAt": "2026-09-09 22:14:14",
    "accessType": "app_registration_initiated",
    "issuedAt": 1788990254,
    "emailSent": null
  }
}
```

#### 200 (2)

```json
{
  "sent": true,
  "email": "alex.rivera@example.com",
  "mailgunId": "<message-id>"
}
```

#### 403

```json
{
  "code": "access_denied",
  "message": "403:access_denied"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
  "code": "cannot_resend_link_for_this_status",
  "message": "409:cannot_resend_link_for_this_status"
}
```

### 说明

- **Hosted URL**: `data.link` is `{accessAppUrl}/verify/{projectId}?token={token}`. Production host is `https://access.verifik.co`.
- **恢复，而非重新创建**：请勿使用相同的邮箱或电话再次调用 `POST /v2/app-registrations`，否则会返回 `409:email_is_registered_already` 或 `409:phone_is_registered_already`。
- **创建令牌有效期**：创建时返回的 JWT 有效期为 **120 分钟**。过期后，请在此处生成新链接，而不要重复使用原始 URL。
- **并非恢复 URL**：[`GET /v2/app-registrations/{id}`](/verifik-zh/resources/app-registrations/retrieve-an-app-registration) 和 [`PUT /{id}/sync`](/verifik-zh/resources/app-registrations/sync-app-registration-status) 不会生成托管续办 URL。App Registration 对象中的 `smartLink` 属于 OneTimeLink 产品（`link.verifik.co`），而非此流程。
- **授权**：注册人会话令牌无法调用此接口。请使用拥有该项目的客户 API 令牌。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

- 路径参数：`id`
- 请求体参数：`sendEmail`、`recipientEmail`
