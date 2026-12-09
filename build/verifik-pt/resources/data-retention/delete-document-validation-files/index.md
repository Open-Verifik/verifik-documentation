# Delete Document Files

> Erase stored document images from DigitalOcean Spaces while preserving verification results
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/delete-document-validation-files/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}/files`

Permanently removes document front and back image files from storage for a single validation record. The verification metadata, status, and scores are preserved for billing and reporting.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique identifier of the document validation record |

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
    "_id": "6add0c680b29eb28766c82ce",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "documentType": "CC",
    "files": [],
    "url": null,
    "backUrl": null,
    "hasFrontImage": false,
    "hasBackImage": false,
    "retention": {
      "purgedAt": "2026-10-26T22:30:00.000Z",
      "purgeReason": "manual_delete"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Document validation not found",
  "code": "NotFound"
}
```

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}/files
```

- Path params: `id`
