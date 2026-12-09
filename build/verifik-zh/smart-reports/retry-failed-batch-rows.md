# 重试失败的 Smart Batch 行

> 重新入队处于失败或部分完成状态的 Smart Batch 行，且不会重新运行或重复对已完成行计费。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/retry-failed-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-failed`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/retry-failed 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndexes` | `integer[]` | No | — | 要重试的从 0 开始的行索引数组（>= 0，最多 10000 项）。若省略，则重试所有 "failed" 和 "partial" 行。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndexes": [
    2,
    5
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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

#### 409（批次处理中）

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

将 `SmartBatch` 上处于 `"failed"` 或 `"partial"` 状态的行重新入队执行，且不会影响已经完成的行。你可以可选地传入 `rowIndexes`，仅重试特定子集的行；若省略 `rowIndexes`，则会重试该批次中所有处于 `"failed"` 和 `"partial"` 状态的行。

如果批次当前正处于 `"processing"` 状态，请求将失败并返回 `409 Conflict`（`batch_is_processing`）。响应中返回 `retried: 0` 表示没有符合条件的失败或部分完成行匹配。

### 注意事项

- 发送 `{}`（或省略 `rowIndexes`）可一次性重试所有 `"failed"` 和 `"partial"` 行。
- 传入 `rowIndexes` 时，即使索引包含处于 `"completed"` 或 `"pending"` 状态的行，这些行也会被忽略。
- 若需仅重新运行单行中的特定步骤序号同时保留其他步骤结果，请使用[重试 Smart Batch 行步骤](/verifik-zh/smart-reports/retry-batch-row-steps)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [重试 Smart Batch 行步骤](/verifik-zh/smart-reports/retry-batch-row-steps)
- [获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

- Path params: `id`
- Body params: `rowIndexes`
