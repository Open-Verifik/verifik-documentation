# Obter uma validação biométrica

> Obtenha um registro de validação biométrica específico pelo seu identificador único
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-biometric-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

Obtenha um registro de validação biométrica específico pelo seu ObjectId único, incluindo pontuações de prova de vida, resultados da verificação e, opcionalmente, relacionamentos populados.

- Consulta gratuita (0 créditos)
- Aceita populates[]

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId único da validação biométrica a ser obtida. Example: `biometric_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | Entidades relacionadas a expandir na resposta. Values: `client`, `project`, `projectFlow`, `appRegistration`. |
| `where_status` | `string` | No | — | Filtro de status opcional. Values: `new`, `sent`, `validated`, `failed`, `expired`. |
| `where_type` | `string` | No | — | Filtro opcional por tipo de validação. Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |

### Example Path Parameters

```json
{
  "id": "biometric_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

Registro de validação biométrica com relações populadas e pontuações de prova de vida.

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "livenessSession": "liveness_123456789",
    "appRegistration": "reg_123456789",
    "status": "validated",
    "identifier": "user@example.com",
    "type": "validation",
    "biometricData": {
      "quality": "good",
      "livenessScore": 0.95
    },
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "riskScore": 0.05,
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:32:00Z"
  }
}
```

#### 404 Not Found

Registro de validação biométrica não encontrado.

```json
{
  "success": false,
  "error": "Biometric validation not found",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- Cabeçalhos: `Accept: application/json`, `Authorization: Bearer <token>`
- Parâmetros de caminho: `id` (obrigatório). Parâmetros de consulta: `populates[]`, `where_status`, `where_type`.
