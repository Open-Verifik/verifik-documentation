# 向 Smart Batch 追加行

> 向现有 Smart Batch 追加新的输入行，由服务器分配连续的 rowIndex 值。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/append-smart-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/rows/append`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/rows/append 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要追加行的 SmartBatch ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `object[]` | Yes | — | 非空的包装格式（{ rowIndex?, inputData }）或扁平格式（{ rowIndex?, ...inputFields }）输入行数组（min 1）。服务器会按 rowIndex = maxExisting + 1 顺序分配索引。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rows": [
    {
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1098765432"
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
    "name": "Colombia Onboarding — November",
    "status": "pending",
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
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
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

向现有 `SmartBatch` 追加新的输入行，且不会覆盖已有行或已存储的结果。同时支持包装格式行（`{ rowIndex?, inputData }`）与扁平格式行（`{ rowIndex?, ...inputFields }`），服务器会从 `maxExisting + 1` 开始分配连续的行索引。

当批次处于 `"processing"` 状态时，禁止追加行（返回 `400 batch_append_not_allowed_while_processing`）。如果批次此前处于 `"completed"` 或 `"failed"` 状态，追加行会将 `status` 重置为 `"pending"` 并清除 `completedAt`，以便新行得以运行。

### 注意事项

- 追加行不会执行核验或消耗积分；随后可通过[启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)启动该批次。
- 客户端传入的任何 `rowIndex` 均会被忽略，服务器将从 `maxExisting + 1` 开始按顺序分配编号。
- 如果批次原状态为 `"completed"` 或 `"failed"`，其 `status` 会重置为 `"pending"`，且 `completedAt` 会被清除。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)
- [更新 Smart Batch](/verifik-zh/smart-reports/update-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

- Path params: `id`
- Body params: `rows`
