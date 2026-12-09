# Recuperar un Flujo de Proyecto

> Recupera un flujo de proyecto específico usando su identificador único
> Canonical docs: https://docs.verifik.co/verifik-es/resources/project-flows/retrieve-a-project-flow/

### Endpoint

**GET** `https://api.verifik.co/v3/project-flows/{id}`

Recupera un flujo de proyecto específico usando su identificador único.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ID del flujo de proyecto a recuperar |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012346",
    "project": "64a1b2c3d4e5f6789012345",
    "type": "onboarding",
    "status": "active",
    "version": 3,
    "name": "Onboarding Estándar",
    "description": "Flujo con documentos y vitalidad",
    "signUpForm": {
      "fullName": true,
      "email": true,
      "phone": true
    },
    "documents": {
      "attemptLimit": 5,
      "verificationMethods": [
        "SCAN_PROMPT"
      ]
    },
    "liveness": {
      "attemptLimit": 3,
      "minScore": 0.7
    },
    "steps": {
      "document": "mandatory",
      "liveness": "mandatory"
    },
    "integrations": {
      "webhook": "64a1b2c3...",
      "redirectUrl": "https://example.com/success"
    },
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  }
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/project-flows/{id}
```

- Path params: `id`
