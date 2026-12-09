# 获取 Smart Batch 进度

> 轮询轻量级的行计数器、执行模式以及 Smart Batch 的 FeatureRunner 运行与积分消耗指标。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/get-smart-batch-progress/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/progress`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/progress 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要轮询进度的 SmartBatch ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK（含 FeatureRunner）

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "processing",
    "serverSide": true,
    "totalRows": 25,
    "completedRows": 12,
    "failedRows": 1,
    "partialRows": 2,
    "pendingRows": 10,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "creditsSpent": 1.6,
    "run": {
      "id": "6801a2b3c4d5e6f7a8b9c0e1",
      "status": "processing",
      "mergeStrategy": "sequential",
      "totalItems": 25,
      "completedItems": 12,
      "failedItems": 1,
      "partialItems": 2,
      "startedAt": "2026-11-24T20:10:00.500Z",
      "completedAt": null
    },
    "spend": {
      "credits": 1.6,
      "calls": 28,
      "billableCalls": 24
    }
  }
}
```

#### 200 OK（无运行记录）

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "completed",
    "serverSide": true,
    "totalRows": 10,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "pendingRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "completedAt": "2026-11-24T20:12:30.000Z",
    "creditsSpent": 0.4
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

获取 `SmartBatch` 的轻量级进度摘要，无需传输整个 `rows` 数组。响应包含行计数器（`totalRows`、`completedRows`、`failedRows`、`partialRows`、`pendingRows`）、执行时间戳、`creditsSpent`，以及（当由 `FeatureRunner` 运行驱动时）嵌套的 `run` 和账本 `spend` 详情。

当配置了 `batchConfiguration.notification.webhookUrl` 时，服务端 `FeatureRunner` 运行在完成后还会发送一个 `smart_batch_batch_completed` webhook 事件（包含 `runId` 和 `creditsSpent`）。轮询此接口不消耗积分。

### 注意事项

- 当批次关联了 `FeatureRunner` 运行记录时，响应中会包含 `run` 和 `spend`（如果未返回引用的运行记录，则 `run` 为 `null`）。
- 如果设置了 `batchConfiguration.notification.webhookUrl`，服务端 `FeatureRunner` 运行会在完成时触发 `smart_batch_batch_completed` webhook 事件（附带 `runId` 和 `creditsSpent`）。请参阅 [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)。
- 批次进入终态后，请使用[查询 Smart Batch](/verifik-zh/smart-reports/retrieve-a-smart-batch)查看行级 `results` 和 `errors`。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [查询 Smart Batch](/verifik-zh/smart-reports/retrieve-a-smart-batch)
- [暂停 Smart Batch](/verifik-zh/smart-reports/pause-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/progress
```

- Path params: `id`
