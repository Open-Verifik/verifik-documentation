# Mettre à jour un Smart Batch

> Mettre à jour le nom, le statut, l'exécuteur ou les lignes d'un Smart Batch avec recalcul automatique des statistiques de lignes.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/update-a-smart-batch/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-batches/{id}`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id} avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch à mettre à jour. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nom affiché mis à jour du lot. 150 caractères maximum. Example: `Colombia Onboarding — Updated`. |
| `status` | `string` | No | — | Valeurs autorisées : "draft", "pending", "processing", "completed", "failed" ou "cancelled". Utilisez POST /v2/smart-batches/{id}/pause pour "paused". |
| `executor` | `string` | No | — | Valeurs autorisées : "queue", "featureRunner" ou "browser". Ne prend effet que si le statut actuel du lot est "draft", "pending" ou "cancelled". |
| `rows` | `object[]` | No | — | Liste de lignes de remplacement. Le format encapsulé requiert rowIndex et inputData et accepte facultativement status, results, errors et processedAt ; les lignes plates sont normalisées automatiquement. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Onboarding — Updated",
  "executor": "queue",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "123456789"
      },
      "status": "pending"
    }
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "123456789"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

Mettez à jour des champs d'un `SmartBatch` existant détenu par le client authentifié. Vous pouvez modifier `name`, `status`, `executor` ou remplacer `rows`. Lorsque `rows` est fourni, le serveur recalcule `totalRows`, `completedRows`, `failedRows` et `partialRows`, et synchronise les instantanés de lignes externes.

Utilisez le point de terminaison dédié [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch) pour faire passer un lot à `"paused"`. La modification de `executor` ne prend effet que lorsque le lot est actuellement au statut `"draft"`, `"pending"` ou `"cancelled"`.

### Remarques

- `"paused"` n'est pas accepté dans `PUT /v2/smart-batches/{id}` ; appelez plutôt [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch).
- La mise à jour de `executor` est ignorée sauf si le lot est actuellement au statut `"draft"`, `"pending"` ou `"cancelled"`.
- Pour ajouter de nouvelles lignes à un lot existant sans remplacer les lignes actuelles, utilisez [Ajouter des lignes à un Smart Batch](/verifik-fr/smart-reports/append-smart-batch-rows).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Ajouter des lignes à un Smart Batch](/verifik-fr/smart-reports/append-smart-batch-rows)
- [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v2/smart-batches/{id}
```

- Paramètres de chemin : `id`
- Paramètres du corps : `name`, `status`, `executor`, `rows`
