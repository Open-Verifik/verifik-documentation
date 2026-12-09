# 查询批处理配置

> 根据 ID 查询客户账户下的单个批处理配置
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/retrieve-a-batch-configuration/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}`

也可以通过 Smart-Agent 代理 https://ai.verifik.co/v2/batch-configurations/{id} 访问，并使用你自己的客户专属 Authorization: Bearer  请求头。共享 x402 执行会被拒绝并返回 403 Forbidden。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 来自创建、克隆或列表接口的 BatchConfiguration ObjectId。 |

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
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
        },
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

#### 200（未找到）

```json
{
  "data": null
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

根据 ObjectId（`{id}`）获取单个 `BatchConfiguration`。查询仅限于已认证客户 JWT 所属的作用域，并返回已填充的 `steps.appFeature` 详情，同时附带你账户的 `ClientFeature` 定价信息。

如果不存在匹配的配置，或者该 ID 属于另一个客户账户，接口将返回 HTTP `200` 且 `data: null`。读取配置不会执行任何查询，也不会消耗积分。

### 注意事项

- 如果 `{id}` 不存在或属于另一个客户账户，此接口将返回 HTTP `200` 及 `{ "data": null }`。
- 在集成代码中读取 `data` 的属性前，请先检查 `data !== null`。
- 若要查看某个配置已解析的必填/可选输入字段及 `exampleInput` 载荷，请调用[获取配置输入模式](/verifik-zh/smart-reports/retrieve-configuration-input-schema)。

### 相关文档

- [获取配置输入模式](/verifik-zh/smart-reports/retrieve-configuration-input-schema)
- [更新批处理配置](/verifik-zh/smart-reports/update-a-batch-configuration)
- [删除批处理配置](/verifik-zh/smart-reports/delete-a-batch-configuration)
- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
