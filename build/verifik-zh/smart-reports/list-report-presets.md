# 列出报告预设

> 列出精选的系统 Smart Report 预设及其账户可用性、工作流步骤和已解析的输入模式
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/list-report-presets/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batch-presets`

也可以通过 Smart-Agent 代理 https://ai.verifik.co/v2/smart-batch-presets 访问，并使用你自己的客户专属 Authorization: Bearer  请求头。共享 x402 执行在此路由上会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | 国家代码筛选。服务器会自动去除首尾空格并转为大写（例如 CO）。 |
| `category` | `string` | No | — | 预设类别筛选。允许的值：citizen、company 或 vehicle。 |
| `tier` | `string` | No | — | 预设深度级别筛选。允许的值：essential 或 comprehensive。 |
| `search` | `string` | No | — | 对 name、description 和 systemKey 执行不区分大小写的正则匹配。 |
| `text` | `string` | No | — | search 的别名。 |

### Example Query

```json
{
  "country": "CO",
  "category": "citizen",
  "tier": "essential"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "templateId": "67d1b2c3e4f5a60718293a01",
      "systemKey": "co.citizen.essential",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "category": "citizen",
      "tier": "essential",
      "stepCount": 2,
      "available": true,
      "presetSteps": [
        {
          "sequence": 1,
          "appFeatureCode": "co-cedula",
          "queryMode": "byDocument",
          "featureName": "Colombian Cédula Validation"
        },
        {
          "sequence": 2,
          "appFeatureCode": "co-procuraduria",
          "queryMode": "byDocument",
          "featureName": "Colombian Procuraduría Check"
        }
      ],
      "inputSchema": {
        "stepCount": 2,
        "estimatedCreditsPerRow": 0.15,
        "requiredFields": [
          {
            "field": "documentType",
            "apiField": "documentType",
            "type": "string",
            "required": true,
            "enum": [
              "CC",
              "CE"
            ]
          },
          {
            "field": "documentNumber",
            "apiField": "documentNumber",
            "type": "string",
            "required": true
          }
        ],
        "optionalFields": [],
        "jsonSchema": {
          "type": "object",
          "properties": {
            "documentType": {
              "type": "string",
              "enum": [
                "CC",
                "CE"
              ]
            },
            "documentNumber": {
              "type": "string"
            }
          },
          "required": [
            "documentType",
            "documentNumber"
          ]
        },
        "exampleInput": {
          "documentType": "CC",
          "documentNumber": "123456789"
        }
      }
    }
  ]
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

列出你当前账户可用的精选系统 Smart Report 预设。每个预设都包含 `systemKey`、元数据（`country`、`category`、`tier`）、账户可用性（`available`）、有序的 `presetSteps`，以及包含 `exampleInput`、可直接用于无头执行或 AI 智能体的已解析 `inputSchema`。

已解析的 `inputSchema` 会自动排除内部执行参数以及已通过 `visitaFlow` 链式依赖关系传入的步骤输入，仅保留调用方需要提供的字段。列出预设属于只读发现调用，不消耗积分。该接口同时作为 `smart_report_list_presets` MCP 工具暴露。

### 注意事项

- 在筛选之前，`country` 会被去除首尾空格并转为大写（例如 `co` 会匹配 `CO`）。
- `search` 和 `text` 对 `name`、`description` 和 `systemKey` 执行相同的不区分大小写正则表达式匹配。
- `inputSchema.estimatedCreditsPerRow` 用于估算该预设所有已启用步骤合计的每行积分消耗。
- 当 `available` 为 `true` 时，表示 `presetSteps` 中的所有功能在当前环境下均已启用，可以直接通过[克隆报告预设](/verifik-zh/smart-reports/clone-a-report-preset)进行克隆。
- 对于 AI 智能体集成，该接口对应于 `smart_report_list_presets` MCP 工具。

### 相关文档

- [克隆报告预设](/verifik-zh/smart-reports/clone-a-report-preset)
- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-batch-presets
```

- Query params: `country`, `category`, `tier`, `search`, `text`
