# 预览模板 HTML

> 在内存中将 Smart Report 模板渲染为 HTML，无需写入数据库或启动 Chromium
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/preview-template-html/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/preview-html`

Smart-Agent 代理（https://ai.verifik.co）暴露了完全相同的 /v2/... 路径，并同样要求携带你自己的 Authorization: Bearer ...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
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

#### 409（unknown_score_profile）

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409（MissingParameter）

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

完全在内存中将任意 Smart Report 模板定义渲染为独立的 HTML 文档。预览渲染过程中不会创建或更新数据库记录，也不会启动 Chromium，从而为交互式模板编辑器、CI 校验检查及 AI 设计迭代保持极快的响应速度。

在无头与 AI 流水线中，可在通过 [创建报告模板](/verifik-zh/smart-reports/create-a-report-template) 或 [更新报告模板](/verifik-zh/smart-reports/update-a-report-template) 持久化模板之前，使用此端点对 `sections`、`reportTheme`、页边距以及核验评分设置（`score`、`scoreProfile`、`scoreScale`）进行迭代调试。如果在渲染带主题或带评分的模板时未在 `sampleData` 中提供 `steps` 或 `results`，渲染器会自动注入合成的司机示例数据，以确保预览完整呈现。

### 注意事项

- 仅当启用核验评分时（`score: true` 或在 `reportTheme` 中启用），`data` 中才会包含 `verificationScore`。
- 由于此端点纯内存渲染、无数据库写入且不启动 Chromium，因此非常适合在调用 [下载模板示例](/verifik-zh/smart-reports/download-template-sample) 进行最终 PDF 分页检查前用于快速排版迭代。
- 当通过 [创建报告模板](/verifik-zh/smart-reports/create-a-report-template) 或 [更新报告模板](/verifik-zh/smart-reports/update-a-report-template) 持久化已预览的设计时，请将顶层预览辅助字段（`scoreScale`、`themeTokens`、`scoreSettings`）放入 `reportTheme`（`reportTheme.scoreScale`、`reportTheme.tokens`、`reportTheme.scoreEnabled`/`reportTheme.scoreProfile`）中。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [列出评分配置](/verifik-zh/smart-reports/list-score-profiles)
- [生成模板布局](/verifik-zh/smart-reports/generate-template-layout)
- [下载模板示例](/verifik-zh/smart-reports/download-template-sample)
- [创建报告模板](/verifik-zh/smart-reports/create-a-report-template)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

- Body params: `name`, `preview`, `score`, `scoreProfile`, `scoreScale`, `themeTokens`, `scoreSettings`, `sections`, `reportTheme`, `sampleData`, `pageSize`, `orientation`, `margins`
