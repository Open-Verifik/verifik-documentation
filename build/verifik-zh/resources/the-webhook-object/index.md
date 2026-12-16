# Webhook 对象

> Webhook 对象表示用于从 Verifik 接收实时通知的 Webhook 配置。

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/the-webhook-object/
### 概览

Webhook 对象表示用于从 Verifik 向您的后端发送事件通知的配置信息。

### 属性

#### `client`

**类型：** string（引用 ID）
**必填：** 是

关联到此 Webhook 的客户引用。必填字段，用于将 Webhook 绑定至特定客户账号。

#### `projectFlow`

**类型：** string 数组（引用 ID）
**必填：** 否

关联的 `ProjectFlow` 对象引用数组。若未提供，默认为空数组。关联或取消关联 ProjectFlow 会同时更新 `projectFlow.integrations.webhook` 与旧版 `projectFlow.webhook`。

#### `batchConfigurations`

**类型：** string 数组（引用 ID）
**必填：** 否

关联到此 Webhook 的 SmartBatch / SmartReports 批次配置引用数组。

#### `events`

**类型：** string 数组
**必填：** 否

可选的订阅事件类型列表。空数组 `[]`（或 `["*"]`）表示订阅关联 ProjectFlow 和产品的全部事件。支持精确事件名（如 `onboarding_app_registration_completed`、`document_liveness_failed`）与前缀通配符（如 `onboarding_*`、`document_liveness_*`、`fleet_*`、`smart_batch_*`）。

#### `signingSecretPreview`

**类型：** String | null
**必填：** 否（只读）

当前生效的 HMAC-SHA256 签名密钥脱敏预览（例如 `whsec_••••7e6f`）。完整 `signingSecret` 仅在通过 `POST /v2/webhooks` 创建或 `POST /v2/webhooks/:id/rotate-secret` 轮换时**返回一次**，并在服务端静态加密存储。

#### `timeoutMs`

**类型：** Number
**必填：** 否

单次 HTTP 投递超时时间（毫秒）。默认 `10000`（允许范围 `2000`–`15000`）。

#### `statistics`

**类型：** Object
**必填：** 否

存储与该 Webhook 相关的统计数据，默认为空对象 `{}`。

#### `isActive`

**类型：** Boolean
**必填：** 是

指示该 Webhook 是否启用（`true` 或 `false`）。

#### `name`

**类型：** String
**必填：** 是

便于识别该 Webhook 的名称。

#### `url`

**类型：** String
**必填：** 是

用于接收 Webhook 通知的目标 HTTPS URL。

#### `description`

**类型：** String
**必填：** 否

可选的简短说明，用于记录该 Webhook 的用途。

#### `notification`

**类型：** Object
**必填：** 否

Webhook 的邮件告警通知配置，包含以下可选子字段：

* **email** - `String` - 可选 - 接收告警的电子邮箱地址。
* **success** - `Boolean` - 可选 - 是否在成功事件时发送告警，默认 `false`。
* **fail** - `Boolean` - 可选 - 是否在失败事件时发送告警，默认 `true`。

### 对象示例

```json
{
  "_id": "66df272bf82f3bfab17dea9b",
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "batchConfigurations": [],
  "events": ["onboarding_*", "document_liveness_*"],
  "signingSecretPreview": "whsec_••••7e6f",
  "timeoutMs": 10000,
  "statistics": {},
  "isActive": true,
  "name": "KYC & Document Liveness Webhook",
  "url": "https://api.example.com/webhooks/verifik",
  "description": "Receives signed SmartEnroll and Document Liveness callbacks.",
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  }
}
```

### 主要特性

- **客户绑定**：将 Webhook 关联至指定客户账号
- **ProjectFlow 集成**：一个 Webhook 可绑定多个项目流程
- **HMAC 签名与过滤**：支持 `whsec_` 密钥、`events` 订阅过滤及自定义 `timeoutMs`
- **邮件告警配置**：支持配置失败或成功时的邮件通知
- **统计追踪**：监控 Webhook 性能与使用情况
