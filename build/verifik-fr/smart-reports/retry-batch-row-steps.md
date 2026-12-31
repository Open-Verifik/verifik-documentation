# Relancer les étapes d'une ligne de Smart Batch

> Réexécuter des séquences d'étapes spécifiques sur une seule ligne d'un Smart Batch tout en préservant les résultats de toutes les autres étapes.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retry-batch-row-steps/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-steps`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/retry-steps avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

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
| `rowIndex` | `integer` | Yes | — | Index basé sur 0 (>= 0) de la ligne à relancer partiellement. Example: `2`. |
| `sequences` | `integer[]` | Yes | — | Numéros de séquence d'étapes (>= 0, minimum 1, maximum 200 éléments) à effacer et réexécuter sur cette ligne. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndex": 2,
  "sequences": [
    2,
    3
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
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
  "code": "BadRequest"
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

#### 404 (Lot)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Effacez et remettez en file d'attente uniquement les `sequences` spécifiées sur une seule ligne (`rowIndex`) d'un `SmartBatch`, en laissant intactes les sorties enregistrées de chaque autre étape et de chaque autre ligne. `rowIndex` et `sequences` sont tous deux obligatoires.

Le serveur rejette la requête avec `409 Conflict` si le lot, la ligne cible, l'exécution `FeatureRunner` sous-jacente ou l'élément d'exécution est en cours de traitement (`batch_is_processing`, `row_is_processing`, `run_is_processing`, `item_is_processing`).

### Remarques

- Les champs `results` et `errors` stockés ne sont effacés que pour les `sequences` spécifiées sur `rowIndex` ; les résultats de toutes les autres séquences d'étapes restent intacts.
- Les motifs possibles pour `409 Conflict` sont `batch_is_processing`, `row_is_processing`, `run_is_processing` et `item_is_processing`.
- La transmission de références de séquences d'étapes invalides ou vides renvoie `400 BadRequest` (`retry_steps_invalid`).
- Pour relancer des lignes entières en échec ou partielles sur l'ensemble du lot, utilisez [Relancer les lignes en échec d'un Smart Batch](/verifik-fr/smart-reports/retry-failed-batch-rows).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Relancer les lignes en échec d'un Smart Batch](/verifik-fr/smart-reports/retry-failed-batch-rows)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

- Paramètres de chemin : `id`
- Paramètres du corps : `rowIndex`, `sequences`
