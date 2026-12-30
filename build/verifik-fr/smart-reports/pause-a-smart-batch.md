# Mettre en pause un Smart Batch

> Mettre en pause un Smart Batch actif ou en file d'attente sans perdre les résultats des lignes déjà terminées.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/pause-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/pause`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/pause avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch à mettre en pause. |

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
    "status": "paused",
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
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:14:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_pausable",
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

Mettez en pause un `SmartBatch` actif (ainsi que toute exécution `FeatureRunner` associée) sans perdre les résultats déjà enregistrés pour les lignes terminées. Les workers cessent de prendre en charge les lignes restantes jusqu'à ce que vous repreniez le lot.

Les lots en file d'attente ou navigateur doivent être au statut `"processing"` ou `"pending"` (`400 batch_not_pausable` sinon). Les lots adossés à une exécution `FeatureRunner` requièrent que l'exécution soit au statut `"queued"` ou `"processing"` (`400 run_not_pausable` sinon). La mise en pause ne consomme pas de crédits.

### Remarques

- Pour mettre en pause un lot par programmation, utilisez toujours ce point de terminaison plutôt que `PUT /v2/smart-batches/{id}` (qui n'accepte pas `"paused"`).
- Un lot adossé à `FeatureRunner` renvoie `400 BadRequest` avec `run_not_pausable` si son exécution n'est pas au statut `"queued"` ou `"processing"`.
- Poursuivez l'exécution plus tard via [Reprendre un Smart Batch](/verifik-fr/smart-reports/resume-a-smart-batch), ou interrompez-la définitivement avec [Annuler un Smart Batch](/verifik-fr/smart-reports/cancel-a-smart-batch).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Reprendre un Smart Batch](/verifik-fr/smart-reports/resume-a-smart-batch)
- [Annuler un Smart Batch](/verifik-fr/smart-reports/cancel-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/pause
```

- Paramètres de chemin : `id`
