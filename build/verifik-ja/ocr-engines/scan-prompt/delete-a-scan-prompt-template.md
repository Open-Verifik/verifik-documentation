# Delete a Scan Prompt Template

> Delete a scan prompt template
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-prompt/delete-a-scan-prompt-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Permanently delete a client-owned scan prompt template. System templates cannot be deleted by client tokens.

- Permanent Deletion
- System Templates Protected

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique ObjectId of the template to delete. Example: `template_id_123`. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Sample Responses

#### 200 OK

Deleted template confirmation.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Custom CC Template",
    "deleted": true
  }
}
```

#### 403 Forbidden

Attempted to delete a system template.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot delete system templates"
}
```

#### 404 Not Found

Template not found.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Features

- **Template Deletion**: Permanently delete templates
- **Access Control**: Clients can only delete their own templates
- **System Template Protection**: Clients cannot delete system templates
- **Safe Deletion**: Verify template ownership before deletion

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required).
