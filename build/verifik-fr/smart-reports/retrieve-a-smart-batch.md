# Récupérer un Smart Batch

> Récupérer un Smart Batch par identifiant, en fusionnant les résultats de lignes stockés et en réparant les lignes incomplètes.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retrieve-a-smart-batch/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id} avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `select` | `string` | No | — | Expression de projection de champs (par exemple "-rows" pour exclure les charges utiles des lignes). |
| `columns` | `string` | No | — | Sous-ensemble de champs à inclure sur le document renvoyé. |
| `populates[]` | `string[]` | No | — | Documents associés à renseigner : "batchConfiguration" et/ou "client". |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "batchConfiguration",
    "client"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d4",
      "name": "Colombia Identity Check"
    },
    "client": {
      "_id": "507f1f77bcf86cd799439013"
    },
    "name": "Colombia Onboarding — November",
    "status": "completed",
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
            "fullName": "JANE DOE",
            "documentNumber": "123456789"
          }
        },
        "errors": [],
        "creditsSpent": 0.04,
        "attemptCount": 1,
        "processedAt": "2026-11-24T20:01:00.000Z"
      }
    ],
    "totalRows": 1,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:00:00.000Z",
    "completedAt": "2026-11-24T20:01:00.000Z",
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:01:00.000Z"
  }
}
```

#### 200 OK (Introuvable)

```json
{
  "data": null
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

Récupérez un seul document `SmartBatch` par identifiant pour le client authentifié. Avant de renvoyer la charge utile, le serveur fusionne les sorties `smartbatchrows` stockées en externe dans `rows[].results` et exécute `healIncompleteRows()` pour rouvrir les lignes marquées `completed` auxquelles il manque des étapes de configuration activées.

Si le lot n'existe pas ou appartient à un autre compte client, le point de terminaison renvoie `200` avec `{ "data": null }`. La lecture d'un lot n'exécute aucune vérification et ne consomme pas de crédits.

### Remarques

- Les résultats d'étapes externes `smartbatchrows` sont automatiquement fusionnés dans `rows[].results` lors de la lecture du lot.
- `healIncompleteRows()` inspecte chaque ligne `completed` par rapport aux étapes activées de `batchConfiguration` et remet en `pending` toute ligne à laquelle il manque la sortie d'une étape ou une erreur enregistrée.
- Pour un suivi fréquent du statut, privilégiez [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress) afin d'éviter de transférer à répétition les charges utiles complètes des lignes.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)
- [Mettre à jour un Smart Batch](/verifik-fr/smart-reports/update-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}
```

- Paramètres de chemin : `id`
- Paramètres de requête : `select`, `columns`, `populates[]`
