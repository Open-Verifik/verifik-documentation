# Obter uma validação de Vivacidade de documentos

> Obtenha uma única validação armazenada de Vivacidade de documentos pelo ID, restrita à sua conta e com URLs de imagem pré-assinadas de validade limitada.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness/{id}`

Retrieves a single stored Document Liveness validation owned by your client (or active onboarding AppRegistration). If the check was created with saveImage: true and retained under your Data Retention policy, imageUrl is automatically returned as a time-limited presigned URL.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 24-character hexadecimal MongoDB ObjectId of the Document Liveness record (e.g., 69001b0d3440483cbaae2d68). Malformed IDs return 400:invalid_id. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | Optional related objects to expand (client, appRegistration). |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "imageUrl": "https://storage.verifik.co/document-liveness/69001b0d3440483cbaae2d68.jpg?X-Amz-Signature=...",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": null,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/document-liveness/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros de consulta: `populates[]`
