# 更新批处理配置

> 更新批处理配置的工作流步骤、格式、通知、模板关联或启用状态
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/update-a-batch-configuration/

### Endpoint

**PUT** `https://api.verifik.co/v2/batch-configurations/{id}`

也可以通过 Smart-Agent 代理 https://ai.verifik.co/v2/batch-configurations/{id} 访问，并使用你自己的客户专属 Authorization: Bearer  请求头。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要更新的 BatchConfiguration ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 配置的显示名称。去除首尾空格，最多 150 个字符。 Example: `Colombia KYC Workflow (Updated)`. |
| `description` | `string` | No | — | 可选的工作流摘要说明。最多 800 个字符。 |
| `country` | `string` | No | — | 国家范围。服务器会自动去除首尾空格并转为大写。 |
| `steps` | `object[]` | No | — | 替换整个有序步骤数组。缺失的 sequence 默认设为 index + 1；retryDelayBaseSeconds 限制为 >= 1，timeoutSeconds 限制为 >= 5。 |
| `inputFormat` | `string` | No | — | 默认输入格式：csv、jsonl 或 xlsx。 |
| `outputFormat` | `string` | No | — | 默认输出格式：csv、jsonl 或 xlsx。 |
| `mergeStrategy` | `string` | No | — | 步骤执行策略：sequential、parallel-independent 或 parallel-with-fallback。 |
| `notification` | `object` | No | — | 完成通知设置（webhookUrl 和 emailOnCompletion）。设置 webhookUrl 时会自动同步创建一个启用状态的 Verifik Webhook。 |
| `scheduleExpression` | `string` | No | — | 用于自动运行的定时调度表达式。 |
| `preferredReportTemplate` | `string` | No | — | 关联到此配置的 SmartReportTemplate ObjectId。 |
| `visitaFlow` | `object` | No | — | 定义步骤链的可视化节点图（{{results.N.field}} 表达式会从派生输入模式的手动输入字段中排除）。 |
| `isActive` | `boolean` | No | — | 配置是否处于启用状态。 Example: `true`. |
| `executor` | `string` | No | — | 执行目标：queue、featureRunner 或 browser（featureRunner 会持久化保存为 browser）。变更时会同步更新非终态的子批次。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia KYC Workflow (Updated)",
  "mergeStrategy": "parallel-independent",
  "notification": {
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "emailOnCompletion": [
      "compliance@example.com"
    ]
  },
  "isActive": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia KYC Workflow (Updated)",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "parallel-independent",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": [
        "compliance@example.com"
      ]
    },
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
        },
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T15:45:00.000Z"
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
  "message": "Access forbidden",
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

#### 422

```json
{
  "message": "BatchConfiguration validation failed: mergeStrategy: `invalid` is not a valid enum value for path `mergeStrategy`.",
  "code": "UnprocessableEntity"
}
```

更新你客户账户下已有的 `BatchConfiguration`。只需发送需要修改的字段；省略的字段将保留其当前值。

如果请求中包含 `steps`，服务器会将缺失的 `sequence` 值标准化为 `index + 1`，并将 `retryDelayBaseSeconds` 限制为 `>= 1`、`timeoutSeconds` 限制为 `>= 5`。更新 `notification` 会自动同步关联的 Verifik Webhook，修改 `executor` 则会将新的执行器传播至非终态的子批次。更新配置不会执行查询，也不会消耗积分。

### 注意事项

- 发送 `steps` 会替换配置上的整个 `steps` 数组，而不会就地局部修补单个步骤。
- `steps` 中缺失的 `sequence` 值会被标准化为 `index + 1`，`retryDelayBaseSeconds` 会限制为 `>= 1`，`timeoutSeconds` 会限制为 `>= 5`。
- 更改 `executor` 会同步更新属于此配置的任何非终态子批次。
- ID 不存在或跨客户时返回 `404`（`not_found`），而 Mongoose 模式校验错误则返回 `422`（`UnprocessableEntity`）。

### 相关文档

- [查询批处理配置](/verifik-zh/smart-reports/retrieve-a-batch-configuration)
- [获取配置输入模式](/verifik-zh/smart-reports/retrieve-configuration-input-schema)
- [删除批处理配置](/verifik-zh/smart-reports/delete-a-batch-configuration)
- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)

纯文本 Markdown 参考

### Endpoint

```
PUT https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
- Body params: `name`, `description`, `country`, `steps`, `inputFormat`, `outputFormat`, `mergeStrategy`, `notification`, `scheduleExpression`, `preferredReportTemplate`, `visitaFlow`, `isActive`, `executor`
