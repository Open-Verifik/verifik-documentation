# 创建 Smart Batch

> 创建绑定到现有 BatchConfiguration 并包含输入数据行的 Smart Batch。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/create-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches`

此接口也可通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batches 访问，需使用你自己的客户专属 Authorization: Bearer 。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | 定义工作流步骤的 BatchConfiguration ObjectId。 Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | 批次显示名称。最多 150 个字符。 Example: `Colombia Onboarding — November`. |
| `executor` | `string` | No | — | 执行模式："queue"、"featureRunner" 或 "browser"。从 batchConfiguration 派生时，会被标准化为 "queue" 或 "browser"。 |
| `source` | `string` | No | — | 来源产品标识："smart_batch"（默认值）或 "smart_fleet"。 |
| `rows` | `object[]` | Yes | — | 至少包含 1 行数据的数组（min 1）。接受包装格式 { rowIndex?, inputData } 或扁平格式 { rowIndex?, ...inputFields }。创建时请勿发送 status、results 或 errors。 |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "Colombia Onboarding — November",
  "source": "smart_batch",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1007463534"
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
    "status": "draft",
    "executor": "browser",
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
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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
  "message": "\"rows[0].status\" is not allowed",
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

创建一个关联到现有 `BatchConfiguration` 的 `SmartBatch`。你需要提供显示名称 `name` 以及至少一行位于 `rows` 中的输入数据。创建批次会将输入行持久化保存为 `status: "draft"` 状态，并且在执行开始前不会运行目录步骤或消耗积分。

`rows` 中的每一项既支持包装对象（`{ rowIndex?, inputData }`），也支持扁平对象（`{ rowIndex?, ...inputFields }`），校验层会自动将其标准化为 `{ rowIndex, inputData }`。创建时请**勿**包含 `status`、`results` 或 `errors`。

### 注意事项

- 创建批次时切勿在 `rows` 内传入 `status`、`results` 或 `errors`；新创建的行始终以 `pending` 状态开始。
- 若省略 `executor`，将从 `batchConfiguration.executor` 解析并标准化为 `"queue"` 或 `"browser"`。
- 创建完成后，可调用[估算 Smart Batch 费用](/verifik-zh/smart-reports/estimate-smart-batch-cost)预览积分扣费，并调用[启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)开始处理。
- 如需批量导入 CSV、XLSX 或 JSONL 并享受依赖校验及可选的立即执行功能，请使用[从文件创建 Smart Batch](/verifik-zh/smart-reports/create-smart-batch-from-file)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [从文件创建 Smart Batch](/verifik-zh/smart-reports/create-smart-batch-from-file)
- [启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches
```

- Body params: `batchConfiguration`, `name`, `executor`, `source`, `rows`
