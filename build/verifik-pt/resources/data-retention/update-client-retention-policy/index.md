# Update Account Retention Policy

> Configure default data retention and storage modes across your entire Verifik account
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/update-client-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/client-settings/data`

Updates the account-wide Data Retention Policy on ClientSettings.data. All projects and project flows inherit these settings unless explicitly overridden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | `storage` | Default storage mode (store, ephemeral, none) |
| `types` | `object` | No | — | Granular settings for documentImages, faceImages, ocrExtraction, and documentLiveness |
| `webhookHoldHours` | `number` | No | — | Webhook hold duration (24 to 72 hours) |
| `allowManualDelete` | `boolean` | No | — | Whether manual erasure routes are enabled |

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

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/client-settings/data
```

- Body params: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
