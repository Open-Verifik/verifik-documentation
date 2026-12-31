# Supprimer un Smart Batch

> Supprimer un Smart Batch détenu par votre compte client et renvoyer le document supprimé.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/delete-a-smart-batch/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-batches/{id}`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id} avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch à supprimer. |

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
    "status": "draft",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T19:58:00.000Z"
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

Supprimez un `SmartBatch` détenu par le client authentifié. Si le lot existe et appartient à votre compte client, le serveur le supprime et renvoie le document `SmartBatch` supprimé dans `data`.

Si l'identifiant du lot n'existe pas ou appartient à un autre client, le point de terminaison renvoie `404` (`not_found`). La suppression d'un lot ne rembourse pas les crédits déjà dépensés.

### Remarques

- Pour arrêter un lot actif tout en conservant son historique de lignes et ses sorties, utilisez [Annuler un Smart Batch](/verifik-fr/smart-reports/cancel-a-smart-batch) plutôt que de le supprimer.
- Les lots appartenant à un autre compte client renvoient `404` (`not_found`).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Lister les Smart Batches](/verifik-fr/smart-reports/list-smart-batches)
- [Annuler un Smart Batch](/verifik-fr/smart-reports/cancel-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-batches/{id}
```

- Paramètres de chemin : `id`
