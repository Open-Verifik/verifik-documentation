# List of Scan Prompt Templates

> Retrieve a list of available scan prompt templates
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-prompt/list-of-scan-prompt-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/ocr/scan-prompt/templates`

Retrieve a list of available scan prompt templates. Clients see their own custom templates alongside Verifik system templates.

- Free read call (0 credits)
- System & Client Templates

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Optional filter by document type (e.g. `CC`, `DNI`). |

### Example Query

```json
{
  "documentType": "CC"
}
```

### Sample Responses

#### 200 OK

List of matching system and client templates.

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

Missing or invalid Bearer token.

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

## Features

- **Template Management**: Retrieve all available templates
- **Filtering**: Filter templates by document type
- **Access Control**: Super admins see all templates, clients see their own and system templates
- **System Templates**: Access to pre-configured system templates
- **Client Templates**: Access to custom client-created templates

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ocr/scan-prompt/templates
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Optional query params: `documentType`.
