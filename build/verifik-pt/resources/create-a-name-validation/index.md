# Criar uma validação de nome

> Valide nomes comparando os extraídos dos documentos com registros oficiais do governo
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-name-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}/validate`

This endpoint performs name validation by comparing the names extracted from a user's document with official government records. It validates that the user's provided names match their official identity records through government API integrations.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Parâmetro de caminho com o id único. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Query

```json
{
  "force": false
}
```

### Sample Responses

#### 200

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

#### 400

```json
{
  "error": "Name validation not supported for this document type",
  "message": "UNSUPPORTED_DOCUMENT_TYPE"
}
```

#### 409

```json
{
  "error": "Prerequisites not met",
  "message": "MISSING_PREREQUISITES"
}
```

### Supported Regions and Document Types

Name validation is currently supported for the following regions and document types:

| Região       | Tipo de documento | Descrição                  |
| ------------ | ------------- | ---------------------------- |
| **Panamá**   | `CCPA`        | Documento nacional de identidade do Panamá      |
| **Colômbia** | `CC`          | Documento nacional de identidade da Colômbia   |
| **Colômbia** | `DRCC`        | Colombian Diplomatic ID Card |
| **Chile**    | `CL`          | Documento nacional de identidade do Chile     |

> **INFO**
**Note**: Support for additional regions and document types may be available. Contact your account manager for the most up-to-date list of supported countries and document types.

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}/validate
```

- Parâmetros de caminho: `id`
