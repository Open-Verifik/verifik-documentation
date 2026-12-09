# Actualizar Política de Retención de Cuenta

> Configura los modos de almacenamiento y retención predeterminados para toda tu cuenta Verifik
> Canonical docs: https://docs.verifik.co/verifik-es/resources/data-retention/update-client-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/client-settings/data`

Actualiza la política global de retención de datos en ClientSettings.data. Todos los proyectos y flujos heredan esta configuración salvo que definan una sobrescritura explícita.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | Modo predeterminado (store, ephemeral, none) |
| `types` | `object` | No | — | Reglas granulares para documentImages, faceImages, ocrExtraction y documentLiveness |
| `webhookHoldHours` | `number` | No | — | Horas de retención para webhooks (24 a 72) |
| `allowManualDelete` | `boolean` | No | — | Habilita o deshabilita las rutas de borrado manual Example: `true`. |

### Example Request Body

```json
{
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

#### 400

```json
{
  "message": "Invalid webhook hold: must be between 24 and 72 hours",
  "code": "BadRequest"
}
```

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/client-settings/data
```

- Body params: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
