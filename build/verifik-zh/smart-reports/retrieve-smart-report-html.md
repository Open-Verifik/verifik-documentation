# 获取 Smart Report HTML

> 在 JSON 信封中获取已渲染的报告 HTML、批次行数据以及可选的核验评分。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/retrieve-smart-report-html/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/html`

使用你自己的每客户 Authorization: Bearer </head><body><h1>Verification Report</h1></body></html>",
    "verificationScore": {},
    "row": {
      "rowIndex": 0,
      "status": "completed",
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "results": {},
      "errors": []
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

#### 404

```json
{
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "unknown_score_profile",
  "code": "unknown_score_profile"
}
```

获取 `SmartReport` 渲染后的 HTML，以及关联的 `batchId`、`templateId`、`rowIndex`、可选的 `verificationScore` 和对应的 `row` 负载（`rowIndex`、`status`、`inputData`、`results`、`errors`）。

**重要提示**：此端点返回的响应头为 `Content-Type: application/json`，并将 HTML 字符串放在 `data.html` 字段中，**而不会**直接返回原始 `text/html` 文档。

#### 错误码说明

| 状态码 | 错误码 / 类型 | 原因 |
| --- | --- | --- |
| `401` | `Unauthorized` | JWT 缺失或无效。 |
| `403` | `Forbidden` | 尝试使用共享 x402 执行；请改用你自己的每客户 JWT。 |
| `404` | `not_found` | 报告 ID 不存在或属于其他客户。 |
| `404` | `template_not_found` | 无法找到关联的模板。 |
| `409` | `MissingParameter` | 查询参数或路径参数未通过 Joi 校验。 |
| `409` | `row_not_found` | 所请求的 `rowIndex` 在批次中不存在。 |
| `409` | `unknown_score_profile` | 所提供的 `scoreProfile` 未被识别。 |
| `422` | `UnprocessableEntity` | Mongoose 校验错误。 |

### Webhooks 与 MCP 集成

- **MCP 等效工具**：AI 智能体可通过 `smart_report_get_html` MCP 工具获取已渲染的报告 HTML 与行结构。详见 [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)。
- **Webhooks**：`htmlUrl` 路径（`/v2/smart-reports/{id}/html`）包含在 [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)、[获取 Smart Report](/verifik-zh/smart-reports/retrieve-a-smart-report) 与 [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf) 的响应中。详见 [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)。

### 注意事项

- 由于 HTTP 响应采用 `application/json`，在将其嵌入 WebView、iframe 或 PDF 渲染器之前，请先从 JSON 负载中提取 `data.html`。
- 传入 `score=true` 时响应中会包含 `data.verificationScore`。
- 如果当前上下文没有关联任何批次行对象，`data.row` 将为 `null`。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf)
- [下载 Smart Report PDF](/verifik-zh/smart-reports/download-smart-report-pdf)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/html
```

- Path params: `id`
- Query params: `rowIndex`, `preview`, `score`, `scoreProfile`
