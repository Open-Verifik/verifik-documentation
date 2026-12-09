# 下载模板示例

> 使用示例数据或自定义 HTML 将 Smart Report 模板渲染为可下载的二进制 PDF 文件
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/download-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/download-sample`

Smart-Agent 代理（https://ai.verifik.co）暴露相同的 /v2/... 路径，并且同样需要提供你自己的 Authorization: Bearer  请求头。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report 模板的 ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sampleData` | `object` | No | — | 示例数据（inputData、results、batchName、rowIndex）。若省略，则回退使用 template.sampleData。 |
| `printHtml` | `string` | No | — | 可选的预渲染 HTML 字符串，用于直接渲染为 PDF。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sampleData": {
    "batchName": "Driver Onboarding Sample",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      }
    }
  }
}
```

### Sample Responses

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

将已保存的 Smart Report 模板（`{id}`）渲染为二进制 PDF 文件，并在 HTTP 响应中直接以流式返回（`Content-Type: application/pdf`）。你可以在请求体中提供 `sampleData`，省略它以回退使用模板上已保存的 `sampleData`，或直接传入预渲染的 `printHtml`。

在无头流水线和 CI 验证测试套件中，建议先通过[预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)迭代排版，再使用此接口在本地磁盘检查真实的 Chromium 或 PDFKit 分页、自定义字体、水印、页眉/页脚及页边距，确认无误后再将该模板投入生产环境的 `SmartBatch` 运行。支持最大 `64MB` 的 JSON 请求体。

### 注意事项

- 请勿对此接口的 `200` 响应调用 `res.json()`；请将响应作为二进制缓冲区（`arraybuffer` / `bytes` / `io.Copy`）读取，并写入磁盘或对象存储。
- 如果同时省略 `sampleData` 和 `printHtml`（例如发送 `{}`），该接口会使用模板自身保存的 `sampleData`。
- 如需快速迭代检查布局而无需生成完整 PDF，请使用[预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [发送模板示例](/verifik-zh/smart-reports/send-template-sample)
- [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)
- [查询报告模板](/verifik-zh/smart-reports/retrieve-a-report-template)

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

- Path params: `id`
- Body params: `sampleData`, `printHtml`
