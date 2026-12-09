# Create a Name Validation

> Perform name validation by comparing names extracted from documents with official government records
> Canonical docs: https://docs.verifik.co/resources/create-a-name-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}/validate`

Compare the names extracted from a Document Validation against official government registry records (Colombia CC/DRCC, Panama CCPA, Chile CL) and return per-field match confidence scores.

- Official Government Cross-Check
- Requires completed signUpForm + document

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique ObjectId of the Document Validation record to cross-check. Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `force` | `boolean` | No | `false` | Force re-validation even if already validated. Example: `false`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "force": "false"
}
```

### Sample Responses

#### 200 OK

Official name comparison result and confidence scores.

```json
{
  "success": true,
  "data": {
    "_id": "document_validation_123456789",
    "status": "ACTIVE",
    "nameValidation": {
      "firstName": {
        "provided": "John",
        "official": "John",
        "match": true,
        "confidence": 0.95
      },
      "lastName": {
        "provided": "Doe",
        "official": "Doe",
        "match": true,
        "confidence": 0.95
      },
      "overallMatch": true,
      "validationDate": "2024-01-15T10:32:00Z"
    },
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 Unsupported Type

```json
{
  "error": "Name validation not supported for this document type",
  "message": "UNSUPPORTED_DOCUMENT_TYPE"
}
```

#### 409 Prerequisites

```json
{
  "error": "Prerequisites not met",
  "message": "MISSING_PREREQUISITES"
}
```

## Supported Regions & Document Types

| Region       | Document Type | Description                  |
| ------------ | ------------- | ---------------------------- |
| **Panama**   | `CCPA`        | Panama National ID Card      |
| **Colombia** | `CC`          | Colombian National ID Card   |
| **Colombia** | `DRCC`        | Colombian Driver's License   |
| **Chile**    | `CL`          | Chilean National ID Card     |

> **WARNING: Prerequisites & Billing**
Users must complete both the `signUpForm` step and the `document` step before name validation can run. Name validations incur a per-validation fee based on your SmartEnroll plan.

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}/validate
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Optional query: `force` (boolean).
