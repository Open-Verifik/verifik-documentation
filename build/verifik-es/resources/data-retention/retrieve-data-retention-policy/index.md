# Consultar Política de Retención

> Obtiene la política efectiva de retención de datos para una cuenta o proyecto
> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/retrieve-data-retention-policy/

### Endpoint

**GET** `https://api.verifik.co/v2/data-retention/policy`

Resuelve la política jerárquica de retención de datos para el cliente autenticado, aplicando sobrescrituras opcionales por proyecto o flujo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | — | ID opcional del proyecto para resolver su configuración específica Example: `6266193db77ccc8111730c90`. |
| `projectFlowId` | `string` | No | — | ID opcional del flujo de proyecto |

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

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/data-retention/policy
```

- Query params: `projectId`, `projectFlowId`
