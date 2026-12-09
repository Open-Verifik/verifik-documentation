# 获取配置批次统计

> 获取特定 BatchConfiguration 的批次汇总计数、行完成总数以及按状态分布的统计信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/get-configuration-batch-stats/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/stats/{configId}`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/stats/{configId} 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `configId` | `string` | Yes | — | 用于汇总批次统计信息的 BatchConfiguration ObjectId。 |

### Example Path Parameters

```json
{
  "configId": "configId_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
    }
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

#### 409

```json
{
  "message": "\"configId\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

获取已认证客户账户下属于特定 `BatchConfiguration` 的所有 `SmartBatch` 记录的汇总执行统计信息。响应返回批次总数、行完成总数，以及按 `"draft"`、`"pending"`、`"processing"`、`"completed"`、`"failed"` 和 `"cancelled"` 划分的状态分布。

读取配置统计信息不会执行核验，也不会消耗积分。

### 注意事项

- 统计信息仅限于已认证客户（JWT 中的 `clientId`）作用域。
- `pendingRows` 的计算方式为 `totalRows - completedRows - failedRows - partialRows`。
- 如需查看属于此配置的单个批次详情，可将 `batchConfiguration` 传给[列出 Smart Batch](/verifik-zh/smart-reports/list-smart-batches)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [列出 Smart Batch](/verifik-zh/smart-reports/list-smart-batches)
- [获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

- Path params: `configId`
