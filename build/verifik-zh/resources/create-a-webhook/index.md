# 创建 Webhook

> 创建一个新的 Webhook 以接收来自 Verifik 的签名通知。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/create-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks`

此接口用于在您的账号下创建新的 Webhook。您可以在创建时或后续更新时将其关联到 ProjectFlow。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | Verifik 通过 POST 发送事件的目标 HTTPS URL。 Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | Yes | — | 便于识别该 Webhook 的名称。 Example: `KYC Onboarding Events`. |
| `isActive` | `boolean` | Yes | — | 布尔值，可随时启用或停用该 Webhook。 Example: `true`. |
| `description` | `string` | No | — | 说明此 Webhook 用途的可选描述。 Example: `Receives signed KYC verification completion events`. |
| `link` | `array` | No | — | 创建后立即绑定的 ProjectFlow ID 数组（同时同步 integrations.webhook 与旧版 webhook）。 Example: `["66df24f4c80823e06a348019"]`. |
| `events` | `array` | No | — | 可选的事件订阅过滤。空数组 [] 表示订阅全部事件。支持精确事件名或前缀通配符（如 onboarding_*、document_liveness_*）。 Example: `["onboarding_*", "document_liveness_*"]`. |
| `notification` | `object` | No | — | 邮件告警配置（{ email, success, fail }），默认 { success: false, fail: true }。 Example: `{"email":"alerts@example.com","success":false,"fail":true}`. |
| `timeoutMs` | `number` | No | — | 投递超时时间（毫秒，限制在 2000 至 15000 之间，默认 10000）。 |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "KYC Onboarding Events",
  "isActive": true,
  "description": "Receives signed KYC verification completion events",
  "link": [
    "66df24f4c80823e06a348019"
  ],
  "events": [
    "onboarding_*",
    "document_liveness_*"
  ],
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  },
  "timeoutMs": 10000
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [
      "66df24f4c80823e06a348019"
    ],
    "events": [
      "onboarding_*",
      "document_liveness_*"
    ],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "timeoutMs": 10000,
    "signingSecret": "whsec_4f8e2a1b9c3d7e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
    "signingSecretPreview": "whsec_••••4c5d",
    "notification": {
      "email": "alerts@example.com",
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2026-10-30T16:49:47.373Z",
    "createdAt": "2026-10-30T16:49:47.373Z",
    "__v": 0
  }
}
```

#### 400 Bad Request

```json
{
  "code": "MissingParameter",
  "message": "missing url\n"
}
```

:::important 妥善保存仅显示一次的 `signingSecret`
明文 `signingSecret`（`whsec_...`）在 `POST /v2/webhooks` 响应中**仅返回一次**。请立即将其存入密钥管理器或环境变量。后续 `GET` 请求仅返回 `signingSecretPreview`。如遗失密钥，请调用 [轮换 Webhook 密钥](/verifik-zh/resources/rotate-webhook-secret)。

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- 请求体参数: `url`, `name`, `isActive`, `description`, `link`, `events`, `notification`, `timeoutMs`
