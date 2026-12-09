# 重试 Smart Batch 行步骤

> 重新运行单个 Smart Batch 行上的特定步骤序号，同时保留所有其他步骤的结果。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/retry-batch-row-steps/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-steps`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/retry-steps 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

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
| `rowIndex` | `integer` | Yes | — | 要部分重试的行在批次中从 0 开始的索引（>= 0）。 Example: `2`. |
| `sequences` | `integer[]` | Yes | — | 要在该行上清除并重新执行的步骤序号数组（>= 0，最少 1 项，最多 200 项）。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndex": 2,
  "sequences": [
    2,
    3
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
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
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

#### 404（批次不存在）

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

仅清除并重新入队 `SmartBatch` 单行（`rowIndex`）上的指定 `sequences`，同时保持该行所有其他步骤的已存储输出以及所有其他行完全不变。`rowIndex` 和 `sequences` 均为必填项。

如果批次、目标行、底层 `FeatureRunner` 运行记录或运行项当前正在处理中，服务器将拒绝该请求并返回 `409 Conflict`（`batch_is_processing`、`row_is_processing`、`run_is_processing`、`item_is_processing`）。

### 注意事项

- 仅清除 `rowIndex` 上指定 `sequences` 已存储的 `results` 和 `errors`；其他所有步骤序号的结果将保持不变。
- 可能的 `409 Conflict` 原因包括 `batch_is_processing`、`row_is_processing`、`run_is_processing` 和 `item_is_processing`。
- 传入无效或空的步骤序号引用将返回 `400 BadRequest`（`retry_steps_invalid`）。
- 若要重试整个批次中所有失败或部分完成的行，请使用[重试失败的 Smart Batch 行](/verifik-zh/smart-reports/retry-failed-batch-rows)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [重试失败的 Smart Batch 行](/verifik-zh/smart-reports/retry-failed-batch-rows)
- [获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

- Path params: `id`
- Body params: `rowIndex`, `sequences`
