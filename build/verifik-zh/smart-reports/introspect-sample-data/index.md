# 探测示例数据

> 检查示例核验 JSON 以发现字段路径、数据结构以及推荐的 ReportSection 配置
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/introspect-sample-data/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/introspect`

Smart-Agent 代理（https://ai.verifik.co）暴露了完全相同的 /v2/... 路径，并同样要求携带你自己的 Authorization: Bearer  请求头。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sampleData` | `object` | Yes | — | 示例核验负载，包含可选的 batchName（string）、rowIndex（number）、inputData（object）和 results（object）。 |

### Example Request Body

```json
{
  "sampleData": {
    "batchName": "Driver Onboarding",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      },
      "fines": [
        {
          "code": "C02",
          "amount": 580000,
          "status": "pending"
        }
      ]
    }
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "nodes": [
      {
        "path": "results.identity",
        "shape": "object",
        "sectionType": "keyValueGrid",
        "alternatives": [
          "card",
          "table"
        ],
        "columns": [
          {
            "key": "fullName",
            "label": "Full Name"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "keyValueGrid",
          "dataPath": "results.identity"
        }
      },
      {
        "path": "results.fines",
        "shape": "array",
        "sectionType": "dataTable",
        "alternatives": [
          "repeater",
          "table"
        ],
        "columns": [
          {
            "key": "code",
            "label": "Code"
          },
          {
            "key": "amount",
            "label": "Amount"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "dataTable",
          "dataPath": "results.fines"
        }
      }
    ],
    "batch": [
      {
        "path": "inputData",
        "shape": "object",
        "sectionType": "keyValueGrid"
      }
    ],
    "count": 2,
    "truncated": false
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

#### 409

```json
{
  "message": "\"sampleData\" is required",
  "code": "MissingParameter"
}
```

检查 `sampleData` 核验负载，返回包含字段路径、值结构形态、推荐的 `sectionType` 选择、备选区块类型、建议表格列以及绑定建议的结构化映射。

在无头报告编排与 AI 智能体流水线中，可在从 [获取模拟响应](/verifik-zh/smart-reports/retrieve-simulated-response) 获取负载或捕获 `SmartBatch` 行数据后立即调用此端点。你的 UI 或智能体无需猜测 `dataPath` 字符串或编写脆弱的 JSON 遍历逻辑，即可使用探测得到的 `nodes` 与 `batch` 元数据直接构建有效的 `sections`，或丰富传入 [生成模板布局](/verifik-zh/smart-reports/generate-template-layout) 的 `prompt` 上下文。遍历器最多检查至第 `5` 层深度和最多 `600` 个节点。

### 注意事项

- 遍历会在第 `5` 层深度停止，且节点上限为 `600` 个。当超大负载触及该上限时，`truncated` 为 `true`。
- 此端点为只读且无状态；不会保存模板，也不会消耗核验积分。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [获取模拟响应](/verifik-zh/smart-reports/retrieve-simulated-response)
- [生成模板布局](/verifik-zh/smart-reports/generate-template-layout)
- [创建报告模板](/verifik-zh/smart-reports/create-a-report-template)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/introspect
```

- Body params: `sampleData`
