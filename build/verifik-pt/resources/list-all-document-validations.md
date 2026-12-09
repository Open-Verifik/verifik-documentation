# List All Document Validations

> Retrieve a list of all document validations with optional filtering and pagination
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-document-validations/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations`

This endpoint allows you to retrieve a list of all Document Validations within the Verifik API. You can use this to get a detailed overview of multiple document validations, including their status, associated project, validation methods, and more.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | — | Specifies the page number for pagination, starting from 1. |
| `perPage` | `number` | No | — | Defines the number of items per page for pagination. Example: `10`. |
| `populates[]` | `string` | No | — | Populates the specified field, transforming identifier references into full objects. Available options: appRegistration, projectFlow Values: `appRegistration`, `projectFlow`. |
| `wherestatus` | `string` | No | — | Where condition to filter by status. Options: ASSESSING, ACTIVE, FAILED, NEEDS_MANUAL_VERIFICATION, NOT_FOUND, EXPIRED, ACTIVE_BUT_UNVERIFIED Values: `ASSESSING`, `ACTIVE`, `FAILED`, `NEEDSMANUALVERIFICATION`, `NOTFOUND`, `EXPIRED`, `ACTIVEBUTUNVERIFIED`. |
| `wheredocumentType` | `string` | No | — | Filter by document type (e.g., "driver_license", "passport", "national_id") |
| `wherevalidationMethod` | `string` | No | — | Filter by validation method. Options: MANUAL, OCR, SCAN_PROMPT, SCAN_STUDIO Values: `MANUAL`, `OCR`, `SCANPROMPT`, `SCANSTUDIO`. |
| `wheretype` | `string` | No | — | Filter by validation type. Options: validation, login, signup, ocr, demo Values: `validation`, `login`, `signup`, `ocr`, `demo`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "populates[]": [
    "appRegistration",
    "projectFlow"
  ],
  "where_status": "ACTIVE",
  "where_documentType": "driver_license",
  "where_validationMethod": "OCR"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "document_validation_123456789",
      "age": "25",
      "appRegistration": {
        "_id": "reg_123456789",
        "email": "user@example.com",
        "status": "completed"
      },
      "backUrl": "https://example.com/back",
      "client": "client_123456789",
      "country": "US",
      "createdAt": "2024-01-15T10:30:00Z",
      "documentData": {
        "firstName": "John",
        "lastName": "Doe",
        "documentNumber": "123456789",
        "birthDate": "1999-01-15"
      },
      "documentType": "driver_license",
      "frontUrl": "https://example.com/front",
      "project": "project_123456789",
      "projectFlow": {
        "_id": "flow_123456789",
        "name": "Example Flow",
        "type": "onboarding"
      },
      "status": "ACTIVE",
      "updatedAt": "2024-01-15T10:32:00Z",
      "validationResults": {
        "documentAuthenticity": "passed",
        "dataConsistency": "passed"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "error": "Invalid query parameters",
  "message": "INVALID_PARAMETERS"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/document-validations
```

- Query params: `page`, `perPage`, `populates[]`, `wherestatus`, `wheredocumentType`, `wherevalidationMethod`, `wheretype`
