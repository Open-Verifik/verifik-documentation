# Mettre à jour la politique de conservation du compte

> Configurer les modes de conservation et de stockage par défaut des données pour l'ensemble de votre compte Verifik
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/data-retention/update-client-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/client-settings/data`

Met à jour la politique de conservation des données de tout le compte dans ClientSettings.data. Tous les projets et flux de projet héritent de ces paramètres, sauf s'ils sont explicitement remplacés.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | `storage` | Mode de stockage par défaut (store, ephemeral, none) |
| `types` | `object` | No | — | Paramètres détaillés pour documentImages, faceImages, ocrExtraction et documentLiveness |
| `webhookHoldHours` | `number` | No | — | Durée de conservation pour les webhooks (24 à 72 heures) |
| `allowManualDelete` | `boolean` | No | — | Indique si les routes d'effacement manuel sont activées |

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

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/client-settings/data
```

- Paramètres du corps : `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
