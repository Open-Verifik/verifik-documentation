# Delete a Document Validation

> Permanently remove a specific document validation record
> Canonical docs: https://docs.verifik.co/resources/delete-a-document-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

Permanently delete a specific Document Validation record from your Verifik account. To purge only the stored document images while keeping audit metadata, use DELETE /v2/document-validations/{id}/files.

- Permanent irreversible delete
- Tenant-scoped

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique ObjectId of the Document Validation to permanently remove. Example: `document_validation_123456789`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200 OK

Document validation deleted.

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

> **WARNING: Permanent Deletion**
This action cannot be undone and may affect related App Registrations or project flow records. Consider exporting audit data before deleting.

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required).
