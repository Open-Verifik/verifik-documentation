# 列出主题起步模板

> 获取内置的主题化 Smart Report 起步模板，可直接用于预览或克隆为自定义模板
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/list-theme-starters/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/theme-starters`

Smart-Agent 代理（https://ai.verifik.co）暴露了完全相同的 /v2/... 路径，并同样要求携带你自己的 Authorization: Bearer  请求头。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `theme` | `string` | No | — | 可选主题筛选："premium_dark"、"light_cards"、"editorial"、"dashboard" 或 "smart_enroll_v2"（"light_cards" 的别名；建议使用规范名称 "light_cards"）。 |

### Example Query

```json
{
  "theme": "light_cards"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "name": "Light Cards KYC Starter",
      "description": "Clean card-based background verification report with score gauge",
      "type": "System",
      "systemKey": "starter_light_cards_kyc",
      "country": "CO",
      "category": "citizen",
      "tier": "comprehensive",
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "pageBackgroundColor": "#ffffff",
      "sections": [
        {
          "id": "sec-cover",
          "type": "coverPage",
          "order": 0,
          "label": "Verification Summary"
        },
        {
          "id": "sec-score",
          "type": "scoreGauge",
          "order": 1,
          "label": "Verification Score"
        }
      ],
      "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": true,
        "scoreProfile": "kyc",
        "scoreScale": "percent"
      },
      "sampleData": {
        "batchName": "KYC Sample",
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "results": {}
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

#### 409

```json
{
  "message": "\"theme\" must be one of [premium_dark, light_cards, editorial, dashboard, smart_enroll_v2]",
  "code": "MissingParameter"
}
```

获取 Verifik 内置的主题化起步模板，并支持按 `theme` 进行可选筛选。每个起步模板均预配置了 `sections`、`reportTheme`、`sampleData`、页面布局属性与配色方案，使你无需从零组装区块树即可快速上线生产级报告设计。

在无头准入流程与 AI 智能体中，可调用此端点挑选精心编排的视觉起点，立即通过 [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html) 进行预览，按需自定义品牌配色或 Logo，然后通过 [创建报告模板](/verifik-zh/smart-reports/create-a-report-template) 保存为可编辑的自定义模板。

### 注意事项

- `"smart_enroll_v2"` 可作为 `"light_cards"` 的别名使用，但建议按规范主题 ID `"light_cards"` 进行筛选。
- 此处返回的起步模板携带 `type: "System"` 以供参考。当通过 [创建报告模板](/verifik-zh/smart-reports/create-a-report-template) 保存自定义副本时，只需传入你的 `name` 及设计字段（`sections`、`reportTheme`、`sampleData`、配色和 PDF 设置）。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [列出报告模板](/verifik-zh/smart-reports/list-report-templates)
- [创建报告模板](/verifik-zh/smart-reports/create-a-report-template)
- [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)
- [列出评分配置](/verifik-zh/smart-reports/list-score-profiles)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

- Query params: `theme`
