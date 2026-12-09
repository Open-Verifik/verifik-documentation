# 删除报告模板

> 删除属于你客户账户的自定义 Smart Report 模板
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/delete-a-report-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-report-templates/{id}`

Smart-Agent 代理（https://ai.verifik.co）暴露了完全相同的 /v2/... 路径，并同样要求携带你自己的 Authorization: Bearer  请求头。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report 模板 ObjectId。 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "country": "CO",
    "category": "citizen",
    "isActive": true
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
  "message": "system_template_readonly",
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

删除归属于已认证客户的自定义 Smart Report 模板。被删除的模板文档会在 `{ "data": ... }` 中返回。

在无头工作流与自动化测试流水线中，可使用此端点清理临时模板或下线已弃用的报告设计。内置的 `"System"` 模板不可删除，将返回 `403`（`system_template_readonly`）。删除模板不会消耗积分，也不会移除此前已生成的 `SmartBatch` 报告。

### 注意事项

- 内置 `"System"` 模板不可删除（返回 `403` `system_template_readonly`）。
- 删除后，后续针对同一 `{id}` 发起的 `GET`、`PUT` 或 `DELETE` 请求将分别返回 `{ "data": null }`（`GET`）或 `404` `not_found`（`PUT`/`DELETE`）。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [列出报告模板](/verifik-zh/smart-reports/list-report-templates)
- [创建报告模板](/verifik-zh/smart-reports/create-a-report-template)
- [获取报告模板](/verifik-zh/smart-reports/retrieve-a-report-template)

纯文本 Markdown 参考

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
