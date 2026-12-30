# Créer un Smart Batch à partir d'un fichier

> Analyser et valider des fichiers d'entrée CSV, XLSX ou JSONL dans un Smart Batch avec estimation du coût et démarrage automatique facultatif.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/create-smart-batch-from-file/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/from-file`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/from-file avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | ObjectId BatchConfiguration détenu par le client authentifié. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Nom affiché du lot. 150 caractères maximum. Example: `November CSV Import`. |
| `content` | `string` | Yes | — | Texte brut CSV/JSONL ou URL de données en base64 (data:<mime>;base64,<payload>). Example: `Document Type,Document Number
CC,123456789
CC,1007463534
`. |
| `format` | `string` | No | `batchConfiguration.inputFormat` | Format d'entrée : "csv", "xlsx" ou "jsonl". Par défaut batchConfiguration.inputFormat ou "csv". |
| `autoStart` | `boolean` | No | — | Définissez true pour démarrer le lot créé immédiatement après l'import. Example: `false`. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "November CSV Import",
  "format": "csv",
  "content": "Document Type,Document Number\nCC,123456789\nCC,1007463534\n",
  "autoStart": false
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
      "name": "November CSV Import",
      "status": "pending",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0,
      "rows": [
        {
          "rowIndex": 0,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "123456789",
            "documentNumber": "123456789"
          },
          "status": "pending",
          "results": {},
          "errors": []
        },
        {
          "rowIndex": 1,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1007463534",
            "documentNumber": "1007463534"
          },
          "status": "pending",
          "results": {},
          "errors": []
        }
      ],
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:05:00.000Z",
      "updatedAt": "2026-11-24T20:05:00.000Z"
    },
    "columns": [
      "Document Type",
      "documentType",
      "Document Number",
      "documentNumber"
    ],
    "accepted": 2,
    "rejected": 0,
    "rejectedRows": [],
    "estimate": {
      "itemCount": 2,
      "creditsPerItem": 0.04,
      "totalCredits": 0.08,
      "breakdown": [
        {
          "sequence": 1,
          "featureCode": "co-cedula",
          "price": 0.04,
          "total": 0.08
        }
      ]
    }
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
  "message": "batch_configuration_not_found",
  "code": "NotFound"
}
```

#### 409 (Ingestion / Config)

```json
{
  "message": "batch_file_is_empty",
  "code": "Conflict"
}
```

Importez une charge utile CSV, XLSX ou JSONL dans un nouveau `SmartBatch`. Le serveur décode le texte brut ou les URL de données en base64, applique la limite `MAX_ROWS` (`20000` par défaut), résout les en-têtes de colonnes et les alias en camelCase par rapport aux dépendances d'étapes de votre `BatchConfiguration`, et calcule une estimation du coût en crédits.

Les lignes acceptées sont enregistrées dans le lot au statut `pending`, tandis que les lignes mal formées sont renvoyées dans `rejectedRows`. Passez `autoStart: true` pour vérifier les autorisations de points de terminaison du compte et démarrer le traitement immédiatement ; sinon, aucune vérification n'est exécutée et aucun crédit n'est dépensé.

### Remarques

- L'analyse de fichier applique `MAX_ROWS` (`20000` par défaut) et génère automatiquement des alias d'en-têtes en camelCase afin que des colonnes comme `Document Number` soient résolues vers `documentNumber`.
- Pour les classeurs `.xlsx`, transmettez une URL de données en base64 (`data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,<payload>`) avec `format: "xlsx"`.
- Les erreurs `409 Conflict` incluent `batch_file_has_no_sheets`, `batch_file_is_empty`, `batch_file_has_no_rows`, `batch_file_has_no_usable_rows`, `batch_jsonl_parse_failed_on_line_`, `batch_configuration_has_no_steps` et `endpoints_not_in_account`.
- Les erreurs de validation des lignes (`0` ligne valide), les erreurs de format non pris en charge et les erreurs de dépassement de `MAX_ROWS` renvoient HTTP `500`.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Créer un Smart Batch](/verifik-fr/smart-reports/create-a-smart-batch)
- [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/from-file
```

- Paramètres du corps : `batchConfiguration`, `name`, `content`, `format`, `autoStart`
