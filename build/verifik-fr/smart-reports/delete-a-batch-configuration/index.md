# Supprimer une configuration de lot

> Supprimer une configuration de lot détenue par votre compte client et recevoir le document supprimé
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/delete-a-batch-configuration/

### Endpoint

**DELETE** `https://api.verifik.co/v2/batch-configurations/{id}`

Également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/batch-configurations/{id} avec votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId BatchConfiguration à supprimer. |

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
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": "65f0a1b2c3d4e5f607182901",
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T14:20:00.000Z"
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

Supprimez une `BatchConfiguration` détenue par votre compte client. Le point de terminaison supprime le document de configuration et renvoie le document supprimé dans `data`.

Si `{id}` n'existe pas ou appartient à un autre compte client, le point de terminaison renvoie `404` (`not_found`). La suppression d'une configuration n'exécute aucune consultation et ne consomme pas de crédits.

### Remarques

- La suppression d'une configuration renvoie le document supprimé dans `data`. Les requêtes `GET`, `PUT` ou `DELETE` ultérieures utilisant le même `{id}` ne trouveront plus l'enregistrement (`GET` renvoie `data: null` ; `GET /input-schema`, `PUT` et `DELETE` renvoient `404` `not_found`).
- La suppression d'une configuration ne consomme pas de crédits.

### Voir aussi

- [Lister les configurations de lot](/verifik-fr/smart-reports/list-batch-configurations)
- [Créer une configuration de lot](/verifik-fr/smart-reports/create-a-batch-configuration)
- [Récupérer une configuration de lot](/verifik-fr/smart-reports/retrieve-a-batch-configuration)
- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/batch-configurations/{id}
```

- Paramètres de chemin : `id`
