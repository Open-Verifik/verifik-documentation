# Ajouter des lignes à un Smart Batch

> Ajouter de nouvelles lignes d'entrée à un Smart Batch existant avec des valeurs rowIndex séquentielles attribuées par le serveur.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/append-smart-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/rows/append`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/rows/append avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch auquel ajouter des lignes. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `object[]` | Yes | — | Tableau non vide (min 1) de lignes d'entrée encapsulées ({ rowIndex?, inputData }) ou plates ({ rowIndex?, ...inputFields }). Le serveur attribue séquentiellement rowIndex = maxExisting + 1. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rows": [
    {
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1098765432"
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
    "name": "Colombia Onboarding — November",
    "status": "pending",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "123456789"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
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

Ajoutez de nouvelles lignes d'entrée à un `SmartBatch` existant sans écraser les lignes existantes ni les résultats enregistrés. Les lignes encapsulées (`{ rowIndex?, inputData }`) comme les lignes plates (`{ rowIndex?, ...inputFields }`) sont acceptées, et le serveur attribue des index de ligne séquentiels à partir de `maxExisting + 1`.

L'ajout de lignes est interdit pendant que le lot est en `"processing"` (`400 batch_append_not_allowed_while_processing`). Si le lot était précédemment au statut `"completed"` ou `"failed"`, l'ajout de lignes réinitialise `status` à `"pending"` et efface `completedAt` afin que les nouvelles lignes puissent être exécutées.

### Remarques

- L'ajout de lignes n'exécute aucune vérification et ne consomme pas de crédits ; démarrez ensuite le lot avec [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch).
- Tout `rowIndex` fourni par le client est ignoré au profit d'une numérotation séquentielle attribuée par le serveur à partir de `maxExisting + 1`.
- Si le lot était au statut `"completed"` ou `"failed"`, son `status` est réinitialisé à `"pending"` et `completedAt` est effacé.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch)
- [Mettre à jour un Smart Batch](/verifik-fr/smart-reports/update-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

- Paramètres de chemin : `id`
- Paramètres du corps : `rows`
