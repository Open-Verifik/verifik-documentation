# Retrieve a Document Validation

> Retrieve a specific document validation record using its unique identifier
> Canonical docs: https://docs.verifik.co/resources/retrieve-a-document-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations/{id}`

Fetch a single Document Validation record by its unique ObjectId, including OCR extraction results, presigned image URLs (governed by Data Retention), validation status, and optional populated relationships.

- Free read call (0 credits)
- Supports populates[]

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique ObjectId of the Document Validation to retrieve. Example: `document_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | Optional related objects to expand (`appRegistration`, `projectFlow`). Values: `appRegistration`, `projectFlow`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "appRegistration",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

Complete Document Validation record with OCR extraction and populated relations.

```json
{
  "data": {
    "_id": "document_validation_123456789",
    "age": "25",
    "appRegistration": {
      "_id": "reg_123456789",
      "email": "user@example.com",
      "status": "completed"
    },
    "backUrl": "https://storage.verifik.co/back.jpg?X-Amz-Signature=...",
    "client": "client_123456789",
    "country": "US",
    "documentData": {
      "firstName": "John",
      "lastName": "Doe",
      "documentNumber": "123456789",
      "birthDate": "1999-01-15"
    },
    "documentType": "id",
    "frontUrl": "https://storage.verifik.co/front.jpg?X-Amz-Signature=...",
    "ocrResults": {
      "confidence": 0.95,
      "rawText": "US DRIVER LICENSE..."
    },
    "project": "project_123456789",
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/document-validations/{id}
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required). Query params: `populates[]` (`appRegistration`, `projectFlow`).
