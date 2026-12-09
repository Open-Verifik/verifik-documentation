# 启动 Smart Batch

> 校验账户权限并将处于草稿、待处理或已取消状态的 Smart Batch 转为处理中状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/start-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/start`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/start 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要启动的 SmartBatch ObjectId。 |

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
    "status": "processing",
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
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:10:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_in_startable_state",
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

启动现有 `SmartBatch` 的执行。批次当前必须处于 `"draft"`、`"pending"` 或 `"cancelled"` 状态；其他任何状态都将失败并返回 `400 BadRequest`（`batch_not_in_startable_state`）。

启动前，服务器会校验关联的 `BatchConfiguration` 中每个已启用的步骤是否均已授权给你的客户账户（若缺少任何功能，将返回 `409 endpoints_not_in_account`），随后设置 `status: "processing"` 和 `startedAt`，并返回更新后的 `SmartBatch`。

### 注意事项

- 只有处于 `"draft"`、`"pending"` 或 `"cancelled"` 状态的批次才能启动；已暂停的批次必须使用[恢复 Smart Batch](/verifik-zh/smart-reports/resume-a-smart-batch)。
- 重新启动 `"cancelled"` 状态的批次会清除 `completedAt`，并将所有 `"processing"` 状态的行重置为 `"pending"`。
- 建议事先通过[估算 Smart Batch 费用](/verifik-zh/smart-reports/estimate-smart-batch-cost)核对预计积分扣费，并通过[获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)监控执行状态。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [估算 Smart Batch 费用](/verifik-zh/smart-reports/estimate-smart-batch-cost)
- [获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/start
```

- Path params: `id`
