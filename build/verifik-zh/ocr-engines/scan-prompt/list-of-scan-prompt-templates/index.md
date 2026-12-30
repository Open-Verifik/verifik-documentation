# Scan Prompt 模板列表

> 获取可用的 Scan Prompt 模板列表
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-prompt/list-of-scan-prompt-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/ocr/scan-prompt/templates`

获取可用的 Scan Prompt 模板列表。客户可以看到自己的自定义模板以及 Verifik 系统模板。

- 免费读取调用（0 额度）
- 系统与客户端模板

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 按证件类型筛选（可选，例如 `CC`、`DNI`）。 |

### Example Query

```json
{
  "documentType": "CC"
}
```

### Sample Responses

#### 200 OK

匹配的系统模板和客户模板列表。

```json
{
  "data": [
    {
      "_id": "template_id_123",
      "name": "CC - Escaneo de cédulas de Colombia",
      "description": "Template for scanning Colombian ID cards",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber",
        "dateOfBirth"
      ],
      "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": true,
      "system": true,
      "active": true,
      "version": 1
    },
    {
      "_id": "template_id_456",
      "name": "Custom CC Template",
      "description": "Custom template for CC documents",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber"
      ],
      "prompt": "Extract these fields from the document: {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": false,
      "system": false,
      "client": "client_id_789",
      "active": true,
      "version": 1
    }
  ]
}
```

#### 401 Unauthorized

Bearer 令牌缺失或无效。

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

## 功能

- **模板管理**：获取所有可用模板
- **筛选**：按证件类型筛选模板
- **访问控制**：超级管理员可查看所有模板，客户可查看自己的模板和系统模板
- **系统模板**：可使用预配置的系统模板
- **客户模板**：可使用客户创建的自定义模板

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/ocr/scan-prompt/templates
```

- 标头：`Accept: application/json`、`Authorization: Bearer <token>`
- 可选查询参数：`documentType`。
