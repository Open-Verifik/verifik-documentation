# 更新证件验证

> 通过 PUT /v2/document-validations/{id} 更新现有的证件验证记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/update-a-document-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

通过 _id 更新现有的证件验证记录。注意：通用更新目前会返回 method_not_set；对于支持的状态转换，请使用专用操作接口，例如 PUT /v2/document-validations/{id}/validate（姓名验证）。

- 姓名验证请参阅 PUT .../validate
- 租户级别

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 证件验证的唯一 ObjectId。 Example: `document_validation_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | 目标验证状态。 |
| `documentData` | `object` | No | — | 证件数据载荷。 |
| `riskScore` | `number` | No | — | 风险评估分数。 |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Request Body

```json
{
  "status": "ACTIVE"
}
```

### Sample Responses

#### 405 Not Implemented

通用的证件验证更新会返回 method_not_set。

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING: 当前更新行为**
`PUT /v2/document-validations/{id}` 的通用更新目前会返回 `method_not_set`。请改用专用操作接口：
- [创建姓名验证](/verifik-zh/resources/create-a-name-validation)（`PUT /v2/document-validations/{id}/validate`）
- [创建证件验证](/verifik-zh/resources/create-a-document-validation)（`POST /v2/document-validations`）

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。注意：会返回 `method_not_set`；姓名验证请使用 `PUT /v2/document-validations/{id}/validate`。
