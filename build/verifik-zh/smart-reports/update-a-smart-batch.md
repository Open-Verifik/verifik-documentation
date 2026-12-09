# 更新 Smart Batch

> 更新 Smart Batch 的名称、状态、执行器或行数据，并自动重新计算行统计信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/update-a-smart-batch/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-batches/{id}`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id} 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要更新的 SmartBatch ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 更新后的批次显示名称。最多 150 个字符。 Example: `Colombia Onboarding — Updated`. |
| `status` | `string` | No | — | 允许的值："draft"、"pending"、"processing"、"completed"、"failed" 或 "cancelled"。如需设为 "paused"，请使用 POST /v2/smart-batches/{id}/pause。 |
| `executor` | `string` | No | — | 允许的值："queue"、"featureRunner" 或 "browser"。仅当当前批次状态为 "draft"、"pending" 或 "cancelled" 时生效。 |
| `rows` | `object[]` | No | — | 用于替换的行列表。包装格式需包含 rowIndex 和 inputData，并可选传入 status、results、errors 和 processedAt；扁平格式行会自动标准化。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Onboarding — Updated",
  "executor": "queue",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "status": "pending"
    }
  ]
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
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

更新由已认证客户拥有的现有 `SmartBatch` 字段。你可以更新 `name`、`status`、`executor`，或替换 `rows`。当请求中提供 `rows` 时，服务器会重新计算 `totalRows`、`completedRows`、`failedRows` 和 `partialRows`，并同步外部行快照。

若要将批次切换为 `"paused"` 状态，请使用专用的[暂停 Smart Batch](/verifik-zh/smart-reports/pause-a-smart-batch) 接口。仅当批次当前处于 `"draft"`、`"pending"` 或 `"cancelled"` 状态时，修改 `executor` 才会生效。

### 注意事项

- `PUT /v2/smart-batches/{id}` 不接受 `"paused"` 状态；请改用[暂停 Smart Batch](/verifik-zh/smart-reports/pause-a-smart-batch)。
- 除非批次当前处于 `"draft"`、`"pending"` 或 `"cancelled"` 状态，否则对 `executor` 的更新将被忽略。
- 若要在不替换现有行的前提下向现有批次追加新行，请使用[向 Smart Batch 追加行](/verifik-zh/smart-reports/append-smart-batch-rows)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [向 Smart Batch 追加行](/verifik-zh/smart-reports/append-smart-batch-rows)
- [暂停 Smart Batch](/verifik-zh/smart-reports/pause-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
PUT https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `executor`, `rows`
