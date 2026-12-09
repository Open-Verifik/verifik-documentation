# Update a Document Validation

> Update an existing document validation record via PUT /v2/document-validations/{id}.
> Canonical docs: https://docs.verifik.co/resources/update-a-document-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

Update an existing Document Validation record by its _id. Note: generic updates currently return method_not_set; use dedicated action endpoints such as PUT /v2/document-validations/{id}/validate (Name Validation) for supported state transitions.

- See PUT .../validate for Name Validation
- Tenant-scoped

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique ObjectId of the Document Validation. Example: `document_validation_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Target validation status. |
| `documentData` | `object` | No | — | Document data payload. |
| `riskScore` | `number` | No | — | Risk assessment score. |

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

Generic Document Validation update returns method_not_set.

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING: Current Update Behavior**
Generic updates on `PUT /v2/document-validations/{id}` currently return `method_not_set`. Use dedicated action endpoints instead:
- [Create a Name Validation](/resources/create-a-name-validation) (`PUT /v2/document-validations/{id}/validate`)
- [Create a Document Validation](/resources/create-a-document-validation) (`POST /v2/document-validations`)

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Note: returns `method_not_set`; use `PUT /v2/document-validations/{id}/validate` for name validation.
