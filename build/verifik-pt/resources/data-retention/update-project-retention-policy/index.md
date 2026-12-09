# Update Project Retention Policy

> Configure project-specific data retention and storage override settings
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/update-project-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/projects/{id}/data-retention`

Configures a project-level data retention override. When saved, enrollments and validations conducted under this project will honor these settings instead of account defaults.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique identifier of the project |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | Override storage mode (store, ephemeral, none) |
| `types` | `object` | No | — | Granular settings for documentImages, faceImages, ocrExtraction, and documentLiveness |
| `webhookHoldHours` | `number` | No | — | Webhook hold duration (24 to 72 hours) |
| `allowManualDelete` | `boolean` | No | — | Whether manual erasure routes are enabled for this project |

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

#### 403

```json
{
  "message": "Cannot loosen account-level compliance retention policy",
  "code": "Forbidden"
}
```

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

- Path params: `id`
- Body params: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
