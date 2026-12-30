# Annuler un Smart Batch

> Annuler un Smart Batch non terminal et toute exécution active, en passant son statut à cancelled avec completedAt.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/cancel-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/cancel`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/cancel avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch à annuler. |

### Example Path Parameters

```json
{
  "id": "id_123456"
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
    "name": "Colombia Onboarding — November",
    "status": "cancelled",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "completedAt": "2026-11-24T20:25:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:25:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_already_terminal",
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Annulez un `SmartBatch` (ainsi que toute exécution `FeatureRunner` associée). Le lot passe à `status: "cancelled"` et définit `completedAt`.

Les lots déjà dans un statut terminal (`"completed"`, `"failed"` ou `"cancelled"`) ne peuvent pas être annulés et renvoient `400 BadRequest` (`batch_already_terminal`).

### Remarques

- Les lots annulés conservent tous les résultats de lignes collectés précédemment et peuvent être redémarrés ultérieurement via [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch).
- Si vous souhaitez interrompre temporairement le traitement et continuer plus tard sans redémarrer, utilisez [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch)
- [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/cancel
```

- Paramètres de chemin : `id`
