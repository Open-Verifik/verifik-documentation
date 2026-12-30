# Démarrer un Smart Batch

> Valider les autorisations du compte et faire passer un Smart Batch draft, pending ou cancelled à l'état processing.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/start-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/start`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/start avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch à démarrer. |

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
    "status": "processing",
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
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:10:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_in_startable_state",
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

Démarrez l'exécution d'un `SmartBatch` existant. Le lot doit actuellement être au statut `"draft"`, `"pending"` ou `"cancelled"` ; tout autre statut échoue avec `400 BadRequest` (`batch_not_in_startable_state`).

Avant de démarrer, le serveur vérifie que chaque étape activée de la `BatchConfiguration` liée est bien autorisée sur votre compte client (`409 endpoints_not_in_account` si une fonctionnalité est manquante), définit `status: "processing"` et `startedAt`, puis renvoie le `SmartBatch` mis à jour.

### Remarques

- Seuls les lots au statut `"draft"`, `"pending"` ou `"cancelled"` peuvent être démarrés ; les lots en pause doivent utiliser [Reprendre un Smart Batch](/verifik-fr/smart-reports/resume-a-smart-batch).
- Le redémarrage d'un lot `"cancelled"` efface `completedAt` et remet toutes les lignes `"processing"` à `"pending"`.
- Vérifiez au préalable les coûts prévisionnels en crédits via [Estimer le coût d'un Smart Batch](/verifik-fr/smart-reports/estimate-smart-batch-cost) et suivez l'exécution avec [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Estimer le coût d'un Smart Batch](/verifik-fr/smart-reports/estimate-smart-batch-cost)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/start
```

- Paramètres de chemin : `id`
