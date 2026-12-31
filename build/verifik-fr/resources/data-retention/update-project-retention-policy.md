# Mettre à jour la politique de conservation du projet

> Configurer les paramètres de conservation et de stockage propres à un projet
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/data-retention/update-project-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/projects/{id}/data-retention`

Configure une règle de conservation des données au niveau du projet. Une fois enregistrée, les inscriptions et validations effectuées dans ce projet suivent ces paramètres au lieu de ceux du compte.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique du projet |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | Mode de stockage dérogatoire (store, ephemeral, none) |
| `types` | `object` | No | — | Paramètres détaillés pour documentImages, faceImages, ocrExtraction et documentLiveness |
| `webhookHoldHours` | `number` | No | — | Durée de conservation pour les webhooks (24 à 72 heures) |
| `allowManualDelete` | `boolean` | No | — | Indique si les routes d'effacement manuel sont activées pour ce projet |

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

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

- Paramètres de chemin : `id`
- Paramètres du corps : `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
