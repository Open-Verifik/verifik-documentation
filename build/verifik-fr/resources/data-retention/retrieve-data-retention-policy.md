# Récupérer la politique de conservation

> Déterminer la politique de conservation des données en vigueur pour un compte ou un projet
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/data-retention/retrieve-data-retention-policy/

### Endpoint

**GET** `https://api.verifik.co/v2/data-retention/policy`

Détermine la politique hiérarchique de conservation des données du client authentifié, avec prise en compte facultative des paramètres propres au projet et au flux de projet.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `projectId` | `string` | No | — | ID de projet facultatif pour prendre en compte les règles de conservation propres au projet Example: `6266193db77ccc8111730c90`. |
| `projectFlowId` | `string` | No | — | ID de flux de projet facultatif pour prendre en compte les règles de conservation propres au flux |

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

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/data-retention/policy
```

- Paramètres de requête : `projectId`, `projectFlowId`
