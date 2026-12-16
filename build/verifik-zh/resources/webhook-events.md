# Webhook 事件与重发

> 通过 /v2/webhook-events 列出、查看重试历史、同步并手动重发核心平台 Webhook 投递事件。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/webhook-events/

每次核心平台 Webhook 派发都会生成一条持久化的 `WebhookEvent` 记录，保存投递状态、HTTP 状态码、延迟（`latencyMs`）、尝试次数、错误诊断及发送的载荷。使用 `/v2/webhook-events` 审计投递记录、查看重试链路并触发手动重发。

---

## 端点概览

| 方法 | 端点 | 用途 |
| --- | --- | --- |
| `GET` | `/v2/webhook-events` | 列出并筛选账号下的 Webhook 投递日志 |
| `GET` | `/v2/webhook-events/:id` | 获取单条投递记录（传入 `?allSameEvents=true` 可包含所有重试记录） |
| `PUT` | `/v2/webhook-events/:id/resend` | 同步重发历史 Webhook 事件（同时支持 ProjectFlow 与产品级事件） |
| `POST` | `/v2/webhook-events/sync` | 同步 / 刷新待处理的 Webhook 事件状态 |

---

## 1. 列出 Webhook 事件 (`GET /v2/webhook-events`)

按 Webhook、ProjectFlow、AppRegistration、事件类型或投递结果筛选查询投递日志。

### 查询参数

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `page` | `number` | 页码（默认 `1`） |
| `perPage` | `number` | 每页条数（默认 `20`） |
| `where_webhook` | `string` | 按 Webhook `_id` 筛选 |
| `where_projectFlow` | `string` | 按 ProjectFlow `_id` 筛选 |
| `where_appRegistration` | `string` | 按 AppRegistration `_id` 筛选 |
| `where_type` | `string` | 精确事件 `type`（例如 `onboarding_app_registration_completed`、`onboarding_document_liveness_failed`） |
| `where_status` | `string` | 队列状态（`sent`、`queue`、`processing`、`received`、`failed`） |
| `where_response.status` | `string` | 投递结果（`success` 或 `fail`） |

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events?where_webhook=66df272bf82f3bfab17dea9b&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 投递记录示例

```json
{
  "_id": "674fa0129c114e0019b10021",
  "eventId": "evt_674fa0129c114e0019b10021",
  "webhook": "66df272bf82f3bfab17dea9b",
  "projectFlow": "66df24f4c80823e06a348019",
  "appRegistration": "674f9e2b1d8c3a001f4b9012",
  "type": "onboarding_document_liveness_failed",
  "status": "sent",
  "attempt": 1,
  "signed": true,
  "sentAt": "2026-10-30T22:25:01.104Z",
  "response": {
    "status": "success",
    "httpStatus": 200,
    "latencyMs": 118,
    "errorCode": null
  }
}
```

---

## 2. 查看事件与重试链路 (`GET /v2/webhook-events/:id`)

获取特定事件的完整载荷详情。传入 `allSameEvents=true` 可返回与同一首次投递（`firstEvent`）关联的全部重试尝试。

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021?allSameEvents=true" \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## 3. 重发 Webhook 事件 (`PUT /v2/webhook-events/:id/resend`)

使用该 Webhook 当前的 URL 和生效签名密钥，立即同步重发已记录的事件。同时支持 ProjectFlow 流程事件（SmartEnroll）及产品级事件（Document Liveness、SmartFleet、SmartBatch、SmartSign）。

```bash
curl -X PUT "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021/resend" \
  -H "Authorization: Bearer <your_jwt_token>"
```

重发尝试保留相同的 `X-Verifik-Event-Id`，递增 `X-Verifik-Attempt`，并重新生成 `X-Verifik-Timestamp` 和 `X-Verifik-Signature`。

---

## 4. 同步 Webhook 事件 (`POST /v2/webhook-events/sync`)

触发工作区中待处理 Webhook 事件投递状态的同步。

```bash
curl -X POST "https://api.verifik.co/v2/webhook-events/sync" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json"
```

---

## 相关资源

- [Webhooks 概览](/verifik-zh/resources/webhooks)
- [测试 Webhook](/verifik-zh/resources/test-a-webhook)
- [轮换 Webhook 密钥](/verifik-zh/resources/rotate-webhook-secret)
- [支持的事件](/verifik-zh/resources/supported-events)
