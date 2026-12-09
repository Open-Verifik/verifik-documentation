# 下载 Smart Report PDF

> 以二进制流形式下载指定 SmartReport 行的已渲染 PDF 文件。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/download-smart-report-pdf/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/download`

使用你自己的每客户 Authorization: Bearer ，也可通过 Smart-Agent 代理地址 https://ai.verifik.co/v2/smart-reports/{id}/download 访问此端点。共享 x402 执行会被拦截并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/pdf` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | SmartReport ObjectId。 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `number` | No | — | 要下载的从零开始的行索引。省略时依次回退至 dataSnapshot.rowIndex 和 0。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "rowIndex": 0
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
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

以二进制流形式下载 `SmartReport` 的已渲染 PDF 文件（`Content-Type: application/pdf`）。当你的后端、门户或集成需要原始 PDF 字节而非 [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf) 返回的 base64 JSON 信封时，请使用此端点。

可选的 `rowIndex` 查询参数用于选择要渲染或下载关联 `SmartBatch` 中的哪一行。如果省略 `rowIndex`，端点会依次回退到 `SmartReport` 上的 `dataSnapshot.rowIndex` 以及默认值 `0`。

#### 错误码说明

| 状态码 | 错误码 / 类型 | 原因 |
| --- | --- | --- |
| `401` | `Unauthorized` | JWT 缺失或无效。 |
| `403` | `Forbidden` | 尝试使用共享 x402 执行；请改用你自己的每客户 JWT。 |
| `404` | `not_found` | 报告 ID 不存在或属于其他客户。 |
| `404` | `template_not_found` | 无法找到关联的模板。 |
| `409` | `MissingParameter` | 查询参数或路径参数未通过 Joi 校验。 |
| `409` | `row_not_found` | 解析得到的 `rowIndex` 在批次中不存在。 |
| `422` | `UnprocessableEntity` | Mongoose 校验错误。 |

### Webhooks 与 MCP 集成

- **Webhooks**：`downloadUrl` 路径（`/v2/smart-reports/{id}/download`）会随 [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)、[获取 Smart Report](/verifik-zh/smart-reports/retrieve-a-smart-report)、[生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf) 的响应返回，也会包含在 [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks) 文档所述的报告生命周期通知中。
- **MCP 等效工具**：AI 智能体可通过 `smart_report_download_pdf` MCP 工具获取报告 PDF 下载信息。详见 [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf)
- [获取 Smart Report HTML](/verifik-zh/smart-reports/retrieve-smart-report-html)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

- Path params: `id`
- Query params: `rowIndex`
