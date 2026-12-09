# 估算 Smart Batch 费用

> 在运行批次前，预览各步骤的积分费用、待处理行数、可用余额以及差额。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/estimate-smart-batch-cost/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/estimate`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches/{id}/estimate 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要估算费用的 SmartBatch ObjectId。 |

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
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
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

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

为 `SmartBatch` 上剩余的所有非终态行计算运行前积分费用估算。响应会按该批次关联的 `BatchConfiguration` 中每个已启用步骤拆解定价，并将预计费用与你客户账户的可用积分余额进行对比。

调用此接口不会执行目录查询，也不会消耗任何积分。

### 注意事项

- `itemCount` 和 `pendingRows` 仅统计尚未进入终态（`completed`、`failed` 或 `partial`）的行。
- `availableCredits` 合并计算了你客户账户的 `credits` 与 `extraCredits`；当 `sufficientCredits` 为 `false` 时，`shortfall` 会指出还缺少的积分数额。
- 单步定价在适用情况下会使用你客户账户的 `ClientFeature` 快照定价。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)
- [获取 Smart Batch 进度](/verifik-zh/smart-reports/get-smart-batch-progress)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

- Path params: `id`
