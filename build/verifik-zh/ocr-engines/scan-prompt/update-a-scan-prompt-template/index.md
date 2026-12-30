# 更新 Scan Prompt 模板

> 更新现有的 Scan Prompt 模板
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-prompt/update-a-scan-prompt-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

更新现有的 Scan Prompt 模板。客户可以更新自己的自定义模板；系统模板受保护。

- 仅限客户拥有的模板
- 系统模板受保护

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要更新的模板的唯一 ObjectId。 Example: `template_id_123`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 模板名称。 Example: `Updated CC Template`. |
| `description` | `string` | No | — | 模板说明。 Example: `Updated description`. |
| `prompt` | `string` | No | — | 提示词文本（至少 `50` 个字符）。 |
| `documentTypes` | `string[]` | No | — | 此模板适用的证件类型数组。 |
| `fields` | `string[]` | No | — | 要提取的字段数组。 |
| `format` | `string` | No | — | 输出格式（例如 `json`）。 |
| `requiresBackSide` | `boolean` | No | — | 该模板是否需要背面图像。 |
| `active` | `boolean` | No | — | 该模板是否处于启用状态。 |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Example Request Body

```json
{
  "name": "Updated CC Template",
  "description": "更新后的说明",
  "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber"
  ],
  "format": "json",
  "requiresBackSide": false,
  "active": true
}
```

### Sample Responses

#### 200 OK

更新后的 Scan Prompt 模板。

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Updated CC Template",
    "description": "Updated description",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber"
    ],
    "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
    "format": "json",
    "requiresBackSide": false,
    "system": false,
    "client": "client_id_789",
    "active": true,
    "version": 1,
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 403 Forbidden

尝试修改系统模板。

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot update system templates"
}
```

#### 404 Not Found

未找到模板 ID。

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## 功能

- **模板更新**：更新现有模板属性
- **访问控制**：客户只能更新自己的模板
- **系统模板保护**：客户端无法更新系统模板
- **灵活更新**：按需更新任意模板属性

纯文本 Markdown 参考

### 端点

```
PUT https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。请求体参数：`name`、`description`、`prompt`、`documentTypes`、`fields`、`format`、`requiresBackSide`、`active`。
