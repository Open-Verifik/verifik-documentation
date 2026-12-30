# 获取证件验证

> 使用唯一标识符获取特定的证件验证记录
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/retrieve-a-document-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations/{id}`

通过唯一 ObjectId 获取单条证件验证记录，包括 OCR 提取结果、预签名图像 URL（受数据保留策略约束）、验证状态以及可选展开的关联数据。

- 免费读取调用（0 额度）
- 支持 populates[]

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要获取的证件验证的唯一 ObjectId。 Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 要展开的关联对象（可选：`appRegistration`、`projectFlow`）。 Values: `appRegistration`, `projectFlow`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "appRegistration",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

包含 OCR 提取结果和已展开关联数据的完整证件验证记录。

```json
{
  "data": {
    "_id": "document_validation_123456789",
    "age": "25",
    "appRegistration": {
      "_id": "reg_123456789",
      "email": "user@example.com",
      "status": "completed"
    },
    "backUrl": "https://storage.verifik.co/back.jpg?X-Amz-Signature=...",
    "client": "client_123456789",
    "country": "US",
    "documentData": {
      "firstName": "John",
      "lastName": "Doe",
      "documentNumber": "123456789",
      "birthDate": "1999-01-15"
    },
    "documentType": "id",
    "frontUrl": "https://storage.verifik.co/front.jpg?X-Amz-Signature=...",
    "ocrResults": {
      "confidence": 0.95,
      "rawText": "US DRIVER LICENSE..."
    },
    "project": "project_123456789",
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/document-validations/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。查询参数：`populates[]`（`appRegistration`、`projectFlow`）。
