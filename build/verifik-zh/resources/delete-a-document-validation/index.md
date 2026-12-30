# 删除证件验证

> 永久移除特定的证件验证记录
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/delete-a-document-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

从您的 Verifik 账户中永久删除特定的证件验证记录。如果只想清除已存储的证件图像并保留审计元数据，请使用 DELETE /v2/document-validations/{id}/files。

- 永久删除，不可恢复
- 租户级别

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 要永久移除的证件验证的唯一 ObjectId。 Example: `document_validation_123456789`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200 OK

证件验证已删除。

```json
{
  "success": true,
  "message": "Document validation deleted successfully",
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

#### 401 Unauthorized

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

> **WARNING: 永久删除**
此操作无法撤销，并可能影响相关的应用注册或项目流程记录。请考虑在删除前导出审计数据。

纯文本 Markdown 参考

### 端点

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 路径参数：`id`（必填）。
