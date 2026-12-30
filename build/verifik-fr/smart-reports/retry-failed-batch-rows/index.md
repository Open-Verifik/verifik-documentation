# Relancer les lignes en échec d'un Smart Batch

> Remettre en file d'attente les lignes en échec et partielles d'un Smart Batch sans réexécuter ni refacturer les lignes terminées.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retry-failed-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-failed`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/retry-failed avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndexes` | `integer[]` | No | — | Index de lignes spécifiques basés sur 0 (>= 0, 10000 éléments maximum) à relancer. Omettez pour relancer toutes les lignes "failed" et "partial". |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndexes": [
    2,
    5
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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

#### 409 (Lot en cours de traitement)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

Remettez en file d'attente les lignes au statut `"failed"` ou `"partial"` sur un `SmartBatch` sans affecter les lignes déjà terminées. Passez facultativement `rowIndexes` pour ne relancer qu'un sous-ensemble spécifique de lignes ; omettez `rowIndexes` pour relancer toutes les lignes `"failed"` et `"partial"` du lot.

La requête échoue avec `409 Conflict` (`batch_is_processing`) si le lot est actuellement au statut `"processing"`. Une réponse avec `retried: 0` indique qu'aucune ligne en échec ou partielle éligible ne correspondait.

### Remarques

- Envoyez `{}` (ou omettez `rowIndexes`) pour relancer en une seule fois toutes les lignes `"failed"` et `"partial"`.
- Lorsque `rowIndexes` est fourni, les lignes au statut `"completed"` ou `"pending"` sont ignorées même si leur index figure dans le tableau.
- Pour ne réexécuter que certaines séquences d'étapes sur une seule ligne tout en préservant les résultats des autres étapes, utilisez [Relancer les étapes d'une ligne de Smart Batch](/verifik-fr/smart-reports/retry-batch-row-steps).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Relancer les étapes d'une ligne de Smart Batch](/verifik-fr/smart-reports/retry-batch-row-steps)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

- Paramètres de chemin : `id`
- Paramètres du corps : `rowIndexes`
