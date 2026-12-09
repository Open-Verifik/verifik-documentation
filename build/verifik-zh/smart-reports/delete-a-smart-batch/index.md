# 删除 Smart Batch

> 删除你客户账户拥有的 Smart Batch 并返回被移除的文档。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/delete-a-smart-batch/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-batches/{id}`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id} 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的 SmartBatch ObjectId。 |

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
    "status": "draft",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T19:58:00.000Z"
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

删除已认证客户拥有的 `SmartBatch`。如果该批次存在且属于你的客户账户，服务器会将其删除并在 `data` 中返回被移除的 `SmartBatch` 文档。

如果批次 ID 不存在或属于另一个客户，接口将返回 `404`（`not_found`）。删除批次不会退还此前已消耗的积分。

### 注意事项

- 若要停止运行中的批次同时保留其历史行与输出结果，请使用[取消 Smart Batch](/verifik-zh/smart-reports/cancel-a-smart-batch)，而非直接删除。
- 属于其他客户账户的批次将返回 `404`（`not_found`）。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [列出 Smart Batch](/verifik-zh/smart-reports/list-smart-batches)
- [取消 Smart Batch](/verifik-zh/smart-reports/cancel-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
