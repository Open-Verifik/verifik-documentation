# Delete a Document Validation

> Permanently remove a specific document validation record
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-document-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

With this service, you can permanently remove a specific Document Validation record from your Verifik account. This action cannot be undone and will completely remove the document validation data.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200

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

#### 404

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

#### 401

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

### Important Notes

* **Permanent Deletion**: This action cannot be undone. All document validation data will be permanently removed.
* **Associated Data**: Deleting a document validation may affect related app registrations or project flows.
* **Backup**: Consider backing up important data before deletion.
```

### Important Notes

* **Permanent Deletion**: This action cannot be undone. All document validation data will be permanently removed.
* **Associated Data**: Deleting a document validation may affect related app registrations or project flows.
* **Backup**: Consider backing up important data before deletion.

### Features

- **Permanent Deletion**: Completely removes the document validation record
- **ID Identification**: Uses unique ID to identify the validation to delete
- **Success Confirmation**: Confirmation response when deletion is successful
- **Error Handling**: Error responses for not found and unauthorized cases
- **Multiple Languages**: Support for JavaScript, Python, PHP, and Swift
- **Security**: Requires authentication with access token
- **Warnings**: Important notes about the permanent nature of deletion

<details>
<summary>Referência Markdown em texto simples</summary>

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- Path params: `id`
