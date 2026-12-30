# Obtenir les statistiques de lots d'une configuration

> Récupérer les nombres agrégés de lots, les totaux d'achèvement des lignes et la répartition par statut pour une BatchConfiguration.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/get-configuration-batch-stats/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/stats/{configId}`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/stats/{configId} avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `configId` | `string` | Yes | — | ObjectId BatchConfiguration pour lequel agréger les statistiques des lots. |

### Example Path Parameters

```json
{
  "configId": "configId_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
    }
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"configId\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Récupérez les statistiques agrégées d'exécution sur l'ensemble des enregistrements `SmartBatch` appartenant à une `BatchConfiguration` spécifique sur le compte client authentifié. La réponse renvoie le nombre total de lots, les totaux d'achèvement des lignes ainsi qu'une répartition par statut sur `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"` et `"cancelled"`.

La consultation des statistiques de configuration n'exécute aucune vérification et ne consomme pas de crédits.

### Remarques

- Les statistiques sont limitées au client authentifié (`clientId` de votre JWT).
- `pendingRows` est calculé selon `totalRows - completedRows - failedRows - partialRows`.
- Pour inspecter individuellement les lots appartenant à cette configuration, passez `batchConfiguration` à [Lister les Smart Batches](/verifik-fr/smart-reports/list-smart-batches).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Lister les Smart Batches](/verifik-fr/smart-reports/list-smart-batches)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

- Paramètres de chemin : `configId`
