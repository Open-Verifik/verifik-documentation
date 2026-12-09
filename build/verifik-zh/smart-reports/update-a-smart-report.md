# 更新 Smart Report

> 更新现有 SmartReport 记录上的字段，包括名称、状态、快照、元数据、评分摘要或 Webhook 设置。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/update-a-smart-report/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-reports/{id}`

使用你自己的每客户 Authorization: Bearer ，也可通过 Smart-Agent 代理地址 https://ai.verifik.co/v2/smart-reports/{id} 访问此端点。共享 x402 执行会被拦截并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要更新的 SmartReport ObjectId。 |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 报告显示名称。 Example: `Background Check - Applicant 42 (Reviewed)`. |
| `status` | `string` | No | — | 报告状态："draft"、"generating"、"generated"、"sent" 或 "failed"。 |
| `pdfUrl` | `string` | No | — | 已生成 PDF 产物的存储 URL。 |
| `pdfSize` | `number` | No | — | 已生成 PDF 的字节大小。 |
| `htmlSnapshot` | `string` | No | — | 已保存的渲染后报告 HTML 快照。 |
| `pageCount` | `number` | No | — | 已生成 PDF 的页数。 |
| `pdfEngine` | `string` | No | — | 渲染引擎："pdfkit" 或 "puppeteer"。 |
| `generatedAt` | `string` | No | — | 报告生成的 ISO 8601 时间戳。 |
| `generationDurationMs` | `number` | No | — | PDF 生成耗时（毫秒）。 |
| `dataSnapshot` | `object` | No | — | 用于该报告的行数据或输入数据快照。 |
| `externalRefId` | `string` | No | — | 调用方关联标识符。 Example: `applicant-42-v2`. |
| `webhookUrl` | `string` | No | — | 单份报告级别的 http 或 https Webhook 覆盖地址。 Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `number` | No | — | 与该报告关联的从零开始的行索引。 |
| `createdByChannel` | `string` | No | — | 来源渠道："portal"、"api"、"mcp"、"x402" 或 "webhook"。 |
| `verificationScoreSummary` | `object` | No | — | 来自核验评分的摘要元数据。 |
| `error` | `object 或 string` | No | — | 为失败状态记录的错误负载或错误消息。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Background Check - Applicant 42 (Reviewed)",
  "externalRefId": "applicant-42-v2",
  "webhookUrl": "https://webhooks.example.com/verifik"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42 (Reviewed)",
    "status": "generated",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:05:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, generating, generated, sent, failed]",
  "code": "MissingParameter"
}
```

更新属于已认证客户的现有 `SmartReport`。只需发送你希望修改的字段；请求中省略的字段保持不变。

如果报告 ID 不存在或属于其他客户，该端点会返回 `404 Not Found`（`{ "message": "not_found", "code": "NotFound" }`）。

### Webhooks 与 MCP 集成

- 更新 `webhookUrl` 或 `externalRefId` 后，后续的 [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf) 与 [通过邮件发送 Smart Report](/verifik-zh/smart-reports/send-smart-report-email) 调用将采用新的回调 URL 与关联 ID。详见 [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)。
- 如需通过 AI 智能体查看更新后的记录或执行无头报告操作，请参阅 [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)。

### 注意事项

- 更新 `SmartReport` 仅会更新已存储的报告字段，不会自动重新生成 PDF 或发送邮件。当需要重新渲染或投递时，请调用 [生成 Smart Report PDF](/verifik-zh/smart-reports/generate-smart-report-pdf) 或 [通过邮件发送 Smart Report](/verifik-zh/smart-reports/send-smart-report-email)。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [获取 Smart Report](/verifik-zh/smart-reports/retrieve-a-smart-report)
- [删除 Smart Report](/verifik-zh/smart-reports/delete-a-smart-report)

纯文本 Markdown 参考

### Endpoint

```
PUT https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `pdfUrl`, `pdfSize`, `htmlSnapshot`, `pageCount`, `pdfEngine`, `generatedAt`, `generationDurationMs`, `dataSnapshot`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`, `verificationScoreSummary`, `error`
