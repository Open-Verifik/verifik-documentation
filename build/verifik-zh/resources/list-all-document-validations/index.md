# 列出所有证件验证

> 获取所有证件验证的列表，可选择筛选和分页
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/list-all-document-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

获取您已认证客户端所拥有的证件验证列表，支持分页和筛选：可按 status、documentType、validationMethod、type 或 inputMethod 筛选，并展开关联实体。

- 免费读取调用（0 额度）
- 支持分页与筛选

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 页码（从 `1` 开始）。 |
| `perPage` | `number` | No | `25` | 每页条目数。 Example: `10`. |
| `populates[]` | `string[]` | No | — | 要展开的关联实体。 Values: `appRegistration`, `projectFlow`. |
| `where_status` | `string` | No | — | 按验证状态筛选。 Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `NOT_FOUND`, `EXPIRED`, `ACTIVE_BUT_UNVERIFIED`. Example: `ACTIVE`. |
| `where_documentType` | `string` | No | — | 按证件类型筛选（例如 `CC`、`driver_license`、`passport`）。 |
| `where_validationMethod` | `string` | No | — | 按提取/验证方式筛选。 Values: `MANUAL`, `OCR`, `SCAN_PROMPT`, `SCAN_STUDIO`, `SCAN_AGENT`. Example: `OCR`. |
| `where_type` | `string` | No | — | 按工作流类型筛选。 Values: `validation`, `login`, `signup`, `ocr`, `demo`. |
| `where_inputMethod` | `string` | No | — | 按采集输入方式筛选。 Values: `CAMERA`, `FILE_UPLOAD`, `NOT_SET`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "ACTIVE",
  "where_documentType": "driver_license",
  "where_validationMethod": "OCR"
}
```

### Sample Responses

#### 200 OK

分页的证件验证记录列表。

```json
{
  "data": [
    {
      "_id": "document_validation_123456789",
      "documentType": "driver_license",
      "status": "ACTIVE",
      "validationMethod": "OCR",
      "country": "US",
      "documentData": {
        "firstName": "John",
        "lastName": "Doe",
        "documentNumber": "123456789"
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 400 Invalid Params

```json
{
  "error": "Invalid query parameters",
  "message": "INVALID_PARAMETERS"
}
```

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/document-validations
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 查询参数：`page`、`perPage`、`populates[]`、`where_status`、`where_documentType`、`where_validationMethod`、`where_type`、`where_inputMethod`。
