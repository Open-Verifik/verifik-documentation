# Obter uma validação de documento

> Obtenha um registro de validação de documento específico pelo seu identificador único
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-document-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations/{id}`

With this service, you can bring all Document Validations that you have created or if you only want one, you can specify the ID of the document validation and the endpoint will return only the selected validation.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ID of the Document Validation that you want to bring the information. |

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

#### 200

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
    "documentType": "id",
    "frontUrl": "https://example.com/front",
    "images": {
      "frontImage": "base64_encoded_image",
      "backImage": "base64_encoded_image"
    },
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
    "status": "completed",
    "updatedAt": "2024-01-15T10:32:00Z",
    "validationResults": {
      "documentAuthenticity": "passed",
      "dataConsistency": "passed"
    }
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/document-validations/{id}
```

- Parâmetros de caminho: `id`
