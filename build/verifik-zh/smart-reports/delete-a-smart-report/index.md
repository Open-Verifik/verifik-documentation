# 删除 Smart Report

> 删除属于当前已认证客户的 SmartReport，并返回被移除的文档。
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/delete-a-smart-report/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-reports/{id}`

使用你自己的每客户 Authorization: Bearer ，也可通过 Smart-Agent 代理地址 https://ai.verifik.co/v2/smart-reports/{id} 访问此端点。共享 x402 执行会被拦截并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的 SmartReport ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

删除属于已认证客户的 `SmartReport` 记录。成功后，API 会在 `{ "data": ... }` 中返回被删除的 `SmartReport` 文档。

如果报告 ID 不存在或属于其他客户，该端点会返回 `404 Not Found`（`{ "message": "not_found", "code": "NotFound" }`）。删除报告只会移除 `SmartReport` 文档，不会删除底层的 `SmartBatch` 核验数据。

### 注意事项

- 后续对 `GET /v2/smart-reports/{id}` 的调用会返回 `{ "data": null }`，而 `PUT`、`DELETE`、`/generate`、`/download`、`/html` 和 `/send-email` 会返回 `404`（`not_found`）。
- 删除 `SmartReport` 不会触发报告投递或生成类的 Webhook；有关生命周期自动化的详细信息，请参阅 [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks) 与 [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [列出 Smart Reports](/verifik-zh/smart-reports/list-smart-reports)
- [创建 Smart Report](/verifik-zh/smart-reports/create-a-smart-report)

纯文本 Markdown 参考

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-reports/{id}
```

- Path params: `id`
