# Update a Scan Prompt Template

> Update an existing scan prompt template
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-prompt/update-a-scan-prompt-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Update an existing scan prompt template. Clients can update their own custom templates; system templates are protected.

- Client-owned Templates Only
- System Templates Protected

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique ObjectId of the template to update. Example: `template_id_123`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Template name. Example: `Updated CC Template`. |
| `description` | `string` | No | — | Template description. Example: `Updated description`. |
| `prompt` | `string` | No | — | The prompt text (minimum `50` characters). |
| `documentTypes` | `string[]` | No | — | Array of document types this template applies to. |
| `fields` | `string[]` | No | — | Array of fields to extract. |
| `format` | `string` | No | — | Output format (e.g. `json`). |
| `requiresBackSide` | `boolean` | No | — | Whether the template requires a back side image. |
| `active` | `boolean` | No | — | Whether the template is active. |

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
  "description": "Updated description",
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

Updated Scan Prompt template.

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

Attempted to modify a system template.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot update system templates"
}
```

#### 404 Not Found

Template ID not found.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Features

- **Template Updates**: Update existing template properties
- **Access Control**: Clients can only update their own templates
- **System Template Protection**: Clients cannot update system templates
- **Flexible Updates**: Update any template property as needed

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Body params: `name`, `description`, `prompt`, `documentTypes`, `fields`, `format`, `requiresBackSide`, `active`.
