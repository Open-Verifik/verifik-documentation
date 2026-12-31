# Lister les configurations de lot

> Lister les configurations de lot enregistrées sur votre compte client, avec recherche et pagination facultatives
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-batch-configurations/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations`

Également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/batch-configurations avec votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `search` | `string` | No | — | Filtre sur le nom insensible à la casse appliqué aux configurations enregistrées. Example: `Colombia`. |
| `text` | `string` | No | — | Alias de search. |
| `page` | `integer` | No | — | Numéro de page (indexé à partir de 1). Lorsqu'il est fourni, active les métadonnées de pagination (total, limit, page, pages) dans la réponse. |
| `limit` | `integer` | No | — | Nombre maximal de configurations à renvoyer par page. Example: `20`. |
| `perPage` | `integer` | No | — | Alias de limit. |

### Example Query

```json
{
  "search": "Colombia",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200 avec page

```json
{
  "data": [
    {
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
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 sans page

```json
{
  "data": [
    {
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
  ]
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

Listez les objets `BatchConfiguration` détenus par votre compte client authentifié. Les résultats sont limités au client de votre JWT, triés du plus récent au plus ancien (`createdAt` décroissant) et renvoyés avec les métadonnées `steps.appFeature` renseignées ainsi que la tarification `ClientFeature` propre au client.

Passez `page` lorsque vous avez besoin de résultats paginés avec les métadonnées `total`, `limit`, `page` et `pages`. Omettez `page` pour recevoir directement le tableau correspondant dans `data`. Le listage des configurations n'exécute aucune consultation et ne consomme pas de crédits.

### Remarques

- Les résultats sont automatiquement limités au JWT client authentifié et triés du plus récent au plus ancien (`-createdAt`).
- Le champ `steps.appFeature` de chaque étape est renseigné et enrichi avec les tarifs `ClientFeature` de votre compte lorsqu'ils sont configurés.
- `perPage` est un alias de `limit` et `text` est un alias de `search`.
- Les métadonnées de pagination (`total`, `limit`, `page`, `pages`) ne sont incluses que lorsque `page` est fourni dans la chaîne de requête.

### Voir aussi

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
GET https://api.verifik.co/v2/batch-configurations
```

- Paramètres de requête : `search`, `text`, `page`, `limit`, `perPage`
