# List All Document Validations

> Retrieve a list of all document validations with optional filtering and pagination
> Canonical docs: https://docs.verifik.co/resources/list-all-document-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

Retrieve a paginated, filterable list of Document Validations owned by your authenticated client — filter by status, documentType, validationMethod, type, or inputMethod, and populate related entities.

- Free read call (0 credits)
- Paginated & filterable

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Page number (starts at `1`). |
| `perPage` | `number` | No | `25` | Number of items per page. Example: `10`. |
| `populates[]` | `string[]` | No | — | Related entities to expand. Values: `appRegistration`, `projectFlow`. |
| `where_status` | `string` | No | — | Filter by validation status. Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `NOT_FOUND`, `EXPIRED`, `ACTIVE_BUT_UNVERIFIED`. Example: `ACTIVE`. |
| `where_documentType` | `string` | No | — | Filter by document type (e.g. `CC`, `driver_license`, `passport`). |
| `where_validationMethod` | `string` | No | — | Filter by extraction/validation method. Values: `MANUAL`, `OCR`, `SCAN_PROMPT`, `SCAN_STUDIO`, `SCAN_AGENT`. Example: `OCR`. |
| `where_type` | `string` | No | — | Filter by workflow type. Values: `validation`, `login`, `signup`, `ocr`, `demo`. |
| `where_inputMethod` | `string` | No | — | Filter by capture input method. Values: `CAMERA`, `FILE_UPLOAD`, `NOT_SET`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_status": "ACTIVE",
  "where_documentType": "driver_license",
  "where_validationMethod": "OCR"
}
```

### Sample Responses

#### 200 OK

Paginated list of Document Validation records.

```json
{
  "data": [
    {
      "_id": "document_validation_123456789",
      "documentType": "driver_license",
      "status": "ACTIVE",
      "validationMethod": "OCR",
      "country": "US",
      "documentData": {
        "firstName": "John",
        "lastName": "Doe",
        "documentNumber": "123456789"
      },
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 400 Invalid Params

```json
{
  "error": "Invalid query parameters",
  "message": "INVALID_PARAMETERS"
}
```

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/document-validations
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Query params: `page`, `perPage`, `populates[]`, `where_status`, `where_documentType`, `where_validationMethod`, `where_type`, `where_inputMethod`.
