# 取消 Smart Batch

> 取消处于非终态的 Smart Batch 及任何活跃的运行记录，将状态标记为 cancelled 并记录 completedAt。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/cancel-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/cancel`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/cancel 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要取消的 SmartBatch ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — November",
    "status": "cancelled",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "completedAt": "2026-11-24T20:25:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:25:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_already_terminal",
  "code": "BadRequest"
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

取消 `SmartBatch`（以及任何关联的 `FeatureRunner` 运行）。该批次将转为 `status: "cancelled"` 状态并设置 `completedAt`。

已处于终态（`"completed"`、`"failed"` 或 `"cancelled"`）的批次无法被取消，并将返回 `400 BadRequest`（`batch_already_terminal`）。

### 注意事项

- 已取消的批次会保留之前收集的所有行结果，之后可以通过[启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)重新启动。
- 如果你想暂时停止处理并在之后直接继续而无需重新启动，请使用[暂停 Smart Batch](/verifik-zh/smart-reports/pause-a-smart-batch)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [暂停 Smart Batch](/verifik-zh/smart-reports/pause-a-smart-batch)
- [启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/cancel
```

- Path params: `id`
