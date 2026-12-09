# 查询 Smart Batch

> 根据 ID 查询 Smart Batch，合并存储的行结果并修复未完成的行。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/retrieve-a-smart-batch/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id} 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartBatch ObjectId。 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `select` | `string` | No | — | 字段投影表达式（例如 "-rows" 表示排除行载荷）。 |
| `columns` | `string` | No | — | 要在返回文档中包含的字段子集。 |
| `populates[]` | `string[]` | No | — | 要填充的关联文档："batchConfiguration" 和/或 "client"。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "batchConfiguration",
    "client"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d4",
      "name": "Colombia Identity Check"
    },
    "client": {
      "_id": "507f1f77bcf86cd799439013"
    },
    "name": "Colombia Onboarding — November",
    "status": "completed",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE",
            "documentNumber": "1032386359"
          }
        },
        "errors": [],
        "creditsSpent": 0.04,
        "attemptCount": 1,
        "processedAt": "2026-11-24T20:01:00.000Z"
      }
    ],
    "totalRows": 1,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:00:00.000Z",
    "completedAt": "2026-11-24T20:01:00.000Z",
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:01:00.000Z"
  }
}
```

#### 200 OK（未找到）

```json
{
  "data": null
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

#### 409

```json
{
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

根据 ID 为已认证客户获取单个 `SmartBatch` 文档。在返回载荷之前，服务器会将外部存储的 `smartbatchrows` 输出合并到 `rows[].results` 中，并执行 `healIncompleteRows()`，以重新打开已标记为 `completed` 但缺少已启用配置步骤输出的行。

如果该批次不存在或属于另一个客户账户，接口将返回 `200` 及 `{ "data": null }`。读取批次不会执行核验，也不会消耗积分。

### 注意事项

- 读取批次时，外部 `smartbatchrows` 步骤结果会自动合并到 `rows[].results` 中。
- `healIncompleteRows()` 会对照已启用的 `batchConfiguration` 步骤检查每个 `completed` 行，并将任何缺少步骤输出或错误信息（errors）的行重新打开为 `pending`。
- 若需频繁轮询状态，建议优先使用[获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)，以避免重复拉取完整的行载荷。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)
- [更新 Smart Batch](/verifik-zh/smart-reports/update-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Query params: `select`, `columns`, `populates[]`
