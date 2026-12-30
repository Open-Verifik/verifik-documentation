# Obter política de retenção

> Obtenha a política de retenção de dados efetivamente em vigor para uma conta ou projeto
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/retrieve-data-retention-policy/

### Endpoint

**GET** `https://api.verifik.co/v2/data-retention/policy`

Resolve a política hierárquica de retenção de dados do cliente autenticado, com substituições opcionais por projeto e fluxo de projeto.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | — | ID de projeto opcional para resolver substituições de retenção específicas do projeto Example: `6266193db77ccc8111730c90`. |
| `projectFlowId` | `string` | No | — | ID de fluxo de projeto opcional para resolver substituições de retenção específicas do fluxo |

### Example Query

```json
{
  "projectId": "6266193db77ccc8111730c90"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "store",
    "types": {
      "documentImages": {
        "mode": "store",
        "retentionHours": 720
      },
      "faceImages": {
        "mode": "ephemeral",
        "retentionHours": null
      },
      "ocrExtraction": {
        "mode": "store",
        "retentionHours": null
      },
      "documentLiveness": {
        "mode": "none",
        "retentionHours": null
      }
    },
    "webhookHoldHours": 24,
    "allowManualDelete": true
  }
}
```

#### 401

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/data-retention/policy
```

- Parâmetros de consulta: `projectId`, `projectFlowId`
