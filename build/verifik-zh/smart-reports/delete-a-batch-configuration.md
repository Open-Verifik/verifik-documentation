# 删除批处理配置

> 删除客户账户拥有的批处理配置并接收被移除的文档
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/delete-a-batch-configuration/

### Endpoint

**DELETE** `https://api.verifik.co/v2/batch-configurations/{id}`

也可以通过 Smart-Agent 代理 https://ai.verifik.co/v2/batch-configurations/{id} 访问，并使用你自己的客户专属 Authorization: Bearer  请求头。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要删除的 BatchConfiguration ObjectId。 |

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
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": "65f0a1b2c3d4e5f607182901",
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T14:20:00.000Z"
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
  "message": "Access forbidden",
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

删除你客户账户拥有的 `BatchConfiguration`。此接口会移除该配置文档，并在 `data` 中返回被删除的文档。

如果 `{id}` 不存在或属于另一个客户账户，接口将返回 `404`（`not_found`）。删除配置不会执行查询，也不会消耗积分。

### 注意事项

- 删除配置会在 `data` 中返回被删除的文档。随后使用同一 `{id}` 发起的 `GET`、`PUT` 或 `DELETE` 请求将不再找到该记录（`GET` 返回 `data: null`；`GET /input-schema`、`PUT` 和 `DELETE` 返回 `404` `not_found`）。
- 删除配置不会消耗积分。

### 相关文档

- [列出批处理配置](/verifik-zh/smart-reports/list-batch-configurations)
- [创建批处理配置](/verifik-zh/smart-reports/create-a-batch-configuration)
- [查询批处理配置](/verifik-zh/smart-reports/retrieve-a-batch-configuration)
- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)

纯文本 Markdown 参考

### Endpoint

```
DELETE https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
