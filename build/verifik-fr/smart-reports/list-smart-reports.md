# Lister les Smart Reports

> Listez les Smart Reports du client authentifié avec filtrage, tri et pagination facultatifs.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-smart-reports/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-reports en utilisant votre propre en-tête par client Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `smartBatch` | `string` | No | — | Filtrer les rapports liés à un ObjectId SmartBatch spécifique. |
| `template` | `string` | No | — | Filtrer les rapports liés à un ObjectId de modèle spécifique. |
| `status` | `string` | No | — | Valeurs autorisées : "draft", "pending", "generating", "generated", "failed", "sent". Accepté par la validation Joi pour la compatibilité future ; le filtrage actuel de la liste s'opère sur smartBatch, template, externalRefId et createdByChannel. |
| `externalRefId` | `string` | No | — | Filtrer par votre identifiant de corrélation externe. Max 200 caractères. Example: `applicant-42`. |
| `createdByChannel` | `string` | No | — | Filtrer par canal d'origine : "portal", "api", "mcp", "x402" ou "webhook". |
| `page` | `number` | No | — | Numéro de page à récupérer. Fournir page active la sortie paginée avec total, limit, page et pages. Example: `1`. |
| `limit` | `number` | No | `lorsque` | Nombre maximal d'éléments par page. Vaut 20 par défaut lorsque page est défini. |
| `sort` | `string` | No | `lorsque` | Champ et sens de tri. Vaut "-updatedAt" par défaut lorsque page est défini. |

### Example Query

```json
{
  "createdByChannel": "api",
  "externalRefId": "applicant-42",
  "page": 1,
  "limit": 20,
  "sort": "-updatedAt"
}
```

### Sample Responses

#### 200 OK (Avec page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (Sans page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"smartBatch\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Listez les enregistrements `SmartReport` appartenant au client authentifié. Les résultats peuplent `template`, `smartBatch` et `client`, et peuvent être filtrés par `smartBatch`, `template`, `externalRefId` et `createdByChannel`, avec pagination et tri facultatifs.

Lorsque vous passez `page`, la réponse inclut les métadonnées de pagination (`total`, `limit`, `page` et `pages`). Omettez `page` pour recevoir la liste correspondante dans `{ data: [...] }` sans métadonnées de pagination.

#### Notes sur le filtrage et la pagination

- **Paramètre `status` compatible avec les évolutions futures** : Joi valide `status` par rapport à `"draft"`, `"pending"`, `"generating"`, `"generated"`, `"failed"` et `"sent"`, tandis que la requête de liste sous-jacente filtre actuellement par `smartBatch`, `template`, `externalRefId` et `createdByChannel`.
- **Deux formes de réponse `200`** : Envoyez `page` dès que votre tableau de bord ou tâche de synchronisation a besoin de `total` et `pages` ; omettez `page` pour obtenir un payload `{ data: [...] }` plus simple.

### Remarques

- `GET /v2/smart-reports` peuple `template`, `smartBatch` et `client` sur chaque `SmartReport` renvoyé.
- Les valeurs de paramètres de requête invalides échouent à la validation Joi avec `409 MissingParameter`.
- Pour inspecter un rapport individuel avec les champs prêts à l'emploi `downloadUrl` et `htmlUrl`, utilisez [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report).
- Pour exécuter un nouveau rapport de bout en bout sans gérer séparément les enregistrements `SmartBatch` et `SmartReport`, utilisez [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Créer un Smart Report](/verifik-fr/smart-reports/create-a-smart-report)
- [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports
```

- Paramètres de requête : `smartBatch`, `template`, `status`, `externalRefId`, `createdByChannel`, `page`, `limit`, `sort`
