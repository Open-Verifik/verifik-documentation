# 测试 Webhook

> 向 Webhook URL 发送实时测试载荷（可使用现有 Webhook 的 whsec_ 密钥签名），并查看延迟、HTTP 状态码和请求头。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/test-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/test`

向您的 Webhook URL 同步派发一条测试事件，并返回 HTTP 状态码、延迟及投递诊断信息。传入 webhookId 时会使用该 Webhook 真实的 whsec_ 密钥签名，便于端到端验证您的 HMAC 签名校验逻辑。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | 用于接收测试 POST 请求的公网 HTTPS 端点 URL。 Example: `https://your-app.example.com/webhooks/verifik`. |
| `webhookId` | `string` | No | — | 可选的现有 Webhook ID。提供后，Verifik 将使用其当前有效的 whsec_ 密钥对测试载荷签名并附带完整的 X-Verifik-* 请求头。 Example: `66df272bf82f3bfab17dea9b`. |
| `type` | `string` | No | — | 要合成的示例事件类型。支持的值：health_check（默认）、onboarding_app_registration_completed、onboarding_document_liveness_failed、document_liveness_completed、smart_batch_batch_completed、fleet_alert。 |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "webhookId": "66df272bf82f3bfab17dea9b",
  "type": "onboarding_document_liveness_failed"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "success": true,
    "statusCode": 200,
    "latencyMs": 142,
    "signed": true,
    "type": "onboarding_document_liveness_failed",
    "headersSent": [
      "Content-Type",
      "User-Agent",
      "X-Verifik-Event",
      "X-Verifik-Event-Id",
      "X-Verifik-Timestamp",
      "X-Verifik-Attempt",
      "X-Verifik-Signature"
    ]
  }
}
```

#### 400 Bad Request

```json
{
  "code": "InvalidParameter",
  "message": "url must be a valid public HTTPS endpoint"
}
```

## 示例事件类型

| `type` 值 | 模拟内容 |
| --- | --- |
| `health_check` *（默认）* | 轻量级探测载荷，用于验证连通性与签名处理 |
| `onboarding_app_registration_completed` | 已完成的 SmartEnroll 注册事件（含示例 `zelfKey` HumanID 元数据） |
| `onboarding_document_liveness_failed` | SmartEnroll 第 2 步证件活体检测拒绝（`isLive: false`）及取证评分摘要 |
| `document_liveness_completed` | 独立调用 / SmartScan 证件活体检测完成事件 |
| `smart_batch_batch_completed` | 已完成的 SmartBatch / SmartReports 批次摘要 |
| `fleet_alert` | SmartFleet 监控告警事件 |

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/test
```

- 请求体参数：`url`（必填）、`webhookId`（可选）、`type`（可选）
