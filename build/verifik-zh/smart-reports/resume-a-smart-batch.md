# 恢复 Smart Batch

> 重新检查账户功能授权后，恢复处于已暂停状态的 Smart Batch。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/resume-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/resume`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/resume 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要恢复的 SmartBatch ObjectId。 |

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
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:16:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_paused",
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

恢复已暂停的 `SmartBatch`（以及任何底层的 `FeatureRunner` 运行）。服务器会重新验证你的客户账户是否仍拥有所有已配置步骤的功能授权（如果任何端点访问权限已被吊销，则返回 `409 endpoints_not_in_account`），检查批次是否处于 `"paused"` 状态，然后将其重新转为 `"processing"`。

如果批次当前并非 `"paused"` 状态，请求将失败并返回 `400 BadRequest`（`batch_not_paused`，或当底层 `FeatureRunner` 运行未处于暂停状态时返回 `run_not_paused`）。

### 注意事项

- 恢复操作会重新校验客户的功能授权；如果任何步骤端点在你的账户上不再启用，请求将被拒绝并返回 `409 endpoints_not_in_account`。
- 已完成的行会保留其存储的结果，恢复时不会重复执行或重复扣费。
- 如果批次处于 `"draft"`、`"pending"` 或 `"cancelled"` 状态，请改用[启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [暂停 Smart Batch](/verifik-zh/smart-reports/pause-a-smart-batch)
- [获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/resume
```

- Path params: `id`
