# Actualizar Política de Retención de Proyecto

> Configura sobrescrituras de retención y almacenamiento para un proyecto específico
> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/update-project-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/projects/{id}/data-retention`

Configura una política de retención específica a nivel de proyecto. Las validaciones e inscripciones realizadas bajo este proyecto aplicarán estas reglas en lugar de las predeterminadas de la cuenta.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único del proyecto |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | Modo de almacenamiento (store, ephemeral, none) |
| `types` | `object` | No | — | Reglas granulares para documentImages, faceImages, ocrExtraction y documentLiveness |
| `webhookHoldHours` | `number` | No | — | Horas de retención para webhooks (24 a 72) |
| `allowManualDelete` | `boolean` | No | — | Habilita o deshabilita el borrado manual en este proyecto Example: `true`. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "mode": "ephemeral",
  "types": {
    "documentImages": {
      "mode": "ephemeral",
      "retentionHours": null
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
```

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "ephemeral",
    "types": {
      "documentImages": {
        "mode": "ephemeral",
        "retentionHours": null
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

> **NOTE**
Las configuraciones por proyecto no pueden flexibilizar restricciones más estrictas definidas a nivel de cuenta (por ejemplo, si la cuenta usa `none`, un proyecto no puede volver a `store`).

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

- Path params: `id`
- Body params: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
