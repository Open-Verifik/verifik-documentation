# Retrieve Retention Policy

> Resolve the active effective data retention policy for an account or project
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/retrieve-data-retention-policy/

### Endpoint

**GET** `https://api.verifik.co/v2/data-retention/policy`

Resolves the hierarchical data retention policy for the authenticated client, with optional project and project flow overrides.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | — | Optional project ID to resolve project-specific retention overrides Example: `6266193db77ccc8111730c90`. |
| `projectFlowId` | `string` | No | — | Optional project flow ID to resolve flow-specific retention overrides |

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

- Query params: `projectId`, `projectFlowId`
