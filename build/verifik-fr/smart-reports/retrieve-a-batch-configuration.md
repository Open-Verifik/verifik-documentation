# Récupérer une configuration de lot

> Récupérer une seule configuration de lot par identifiant sur votre compte client
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retrieve-a-batch-configuration/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}`

Également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/batch-configurations/{id} avec votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId BatchConfiguration issu de la création, du clonage ou du listage. |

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
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
        },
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

#### 200 introuvable

```json
{
  "data": null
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

Récupérez une seule `BatchConfiguration` par son ObjectId (`{id}`). La recherche est limitée au JWT client authentifié et renvoie les détails `steps.appFeature` renseignés, enrichis avec les tarifs `ClientFeature` de votre compte.

Si aucune configuration correspondante n'existe ou si l'identifiant appartient à un autre compte client, le point de terminaison renvoie HTTP `200` avec `data: null`. La lecture d'une configuration n'exécute aucune consultation et ne consomme pas de crédits.

### Remarques

- Si `{id}` n'existe pas ou appartient à un autre compte client, ce point de terminaison renvoie HTTP `200` avec `{ "data": null }`.
- Vérifiez `data !== null` dans votre intégration avant de lire les propriétés de `data`.
- Pour inspecter les entrées obligatoires et facultatives résolues ainsi qu'une charge utile `exampleInput` pour une configuration, appelez [Récupérer le schéma d'entrée d'une configuration](/verifik-fr/smart-reports/retrieve-configuration-input-schema).

### Voir aussi

- [Récupérer le schéma d'entrée d'une configuration](/verifik-fr/smart-reports/retrieve-configuration-input-schema)
- [Mettre à jour une configuration de lot](/verifik-fr/smart-reports/update-a-batch-configuration)
- [Supprimer une configuration de lot](/verifik-fr/smart-reports/delete-a-batch-configuration)
- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}
```

- Paramètres de chemin : `id`
