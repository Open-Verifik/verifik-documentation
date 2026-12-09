# Create a Scan Prompt Template

> Create a custom Scan Prompt OCR extraction template with custom fields, document types, and prompt instructions via POST /v2/ocr/scan-prompt/template.
> Canonical docs: https://docs.verifik.co/ocr-engines/scan-prompt/create-a-scan-prompt-template/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt/template`

Create a reusable client-scoped Scan Prompt extraction template defining target documentTypes, extracted fields, output format, and prompt instructions.

- Client-scoped Template
- Reusable across Scan Prompt & Scan Agent

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Display name for the OCR template. Example: `Custom CC Template`. |
| `code` | `string` | Yes | — | Unique machine-readable code for the template. Example: `custom_cc_v1`. |
| `prompt` | `string` | Yes | — | Prompt instruction text (minimum `50` characters). Example: `From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.`. |
| `documentTypes` | `string[]` | Yes | — | Non-empty array (`1`–`100`) of document types this template applies to (e.g. `["CC"]`). |
| `fields` | `string[]` | Yes | — | Non-empty array (`1`–`100`) of structured field keys to extract. |
| `format` | `string` | Yes | — | Desired output format (for example `json`). |
| `description` | `string` | No | — | Optional human-readable template description. Example: `Custom template for Colombian ID cards`. |
| `project` | `string` | No | — | Optional 24-hex Project ObjectId to scope the template to. |
| `version` | `number` | No | `1` | Optional template version (`0.1`–`9999`). |

### Example Request Body

```json
{
  "name": "Custom CC Template",
  "code": "custom_cc_v1",
  "description": "Custom template for Colombian ID cards",
  "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber",
    "dateOfBirth"
  ],
  "format": "json",
  "version": 1
}
```

### Sample Responses

#### 200 OK

Newly created Scan Prompt template.

```json
{
  "data": {
    "_id": "67a1b2c3d4e5f6a7b8c9d0e1",
    "name": "Custom CC Template",
    "code": "custom_cc_v1",
    "description": "Custom template for Colombian ID cards",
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
    "system": false,
    "client": "68f18d25aafc7dbd2a0bd416",
    "active": true,
    "version": 1,
    "createdAt": "2026-12-09T12:00:00.000Z"
  }
}
```

#### 409 MissingParameter

Prompt shorter than 50 characters or missing required field.

```json
{
  "code": "MissingParameter",
  "message": "\"prompt\" length must be at least 50 characters long"
}
```

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt/template
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `name`, `code`, `prompt` (min 50 chars), `documentTypes` (1–100 items), `fields` (1–100 items), `format`.
- Optional body: `description`, `project`, `version`.
