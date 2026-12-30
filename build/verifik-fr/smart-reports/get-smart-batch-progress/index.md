# Obtenir la progression d'un Smart Batch

> Interroger les compteurs légers de lignes, le mode d'exécution ainsi que les métriques d'exécution FeatureRunner et de consommation de crédits d'un Smart Batch.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/get-smart-batch-progress/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/progress`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/progress avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch à interroger. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK (Avec FeatureRunner)

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "processing",
    "serverSide": true,
    "totalRows": 25,
    "completedRows": 12,
    "failedRows": 1,
    "partialRows": 2,
    "pendingRows": 10,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "creditsSpent": 1.6,
    "run": {
      "id": "6801a2b3c4d5e6f7a8b9c0e1",
      "status": "processing",
      "mergeStrategy": "sequential",
      "totalItems": 25,
      "completedItems": 12,
      "failedItems": 1,
      "partialItems": 2,
      "startedAt": "2026-11-24T20:10:00.500Z",
      "completedAt": null
    },
    "spend": {
      "credits": 1.6,
      "calls": 28,
      "billableCalls": 24
    }
  }
}
```

#### 200 OK (Sans exécution)

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "completed",
    "serverSide": true,
    "totalRows": 10,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "pendingRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "completedAt": "2026-11-24T20:12:30.000Z",
    "creditsSpent": 0.4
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Récupérez un résumé léger de la progression d'un `SmartBatch` sans transférer l'intégralité du tableau `rows`. La réponse inclut les compteurs de lignes (`totalRows`, `completedRows`, `failedRows`, `partialRows`, `pendingRows`), les horodatages d'exécution, `creditsSpent` et — lorsqu'il est adossé à une exécution `FeatureRunner` — les détails imbriqués `run` et le grand livre `spend`.

Les exécutions `FeatureRunner` côté serveur émettent également un événement webhook `smart_batch_batch_completed` (incluant `runId` et `creditsSpent`) à la fin du traitement lorsque `batchConfiguration.notification.webhookUrl` est configuré. L'interrogation de ce point de terminaison ne consomme pas de crédits.

### Remarques

- `run` et `spend` sont inclus lorsque le lot est associé à une exécution `FeatureRunner` (`run` vaut `null` si l'enregistrement d'exécution référencé n'est pas renvoyé).
- Les exécutions `FeatureRunner` côté serveur émettent l'événement webhook `smart_batch_batch_completed` (avec `runId` et `creditsSpent`) lorsqu'elles se terminent si `batchConfiguration.notification.webhookUrl` est défini. Voir [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks).
- Une fois que le lot atteint un statut terminal, utilisez [Récupérer un Smart Batch](/verifik-fr/smart-reports/retrieve-a-smart-batch) pour inspecter les champs `results` et `errors` au niveau des lignes.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Récupérer un Smart Batch](/verifik-fr/smart-reports/retrieve-a-smart-batch)
- [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/progress
```

- Paramètres de chemin : `id`
