# Créer un Smart Batch

> Créer un Smart Batch avec des lignes d'entrée liées à une BatchConfiguration existante.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/create-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | ObjectId BatchConfiguration définissant les étapes du workflow. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Nom affiché du lot. 150 caractères maximum. Example: `Colombia Onboarding — November`. |
| `executor` | `string` | No | — | Mode d'exécution : "queue", "featureRunner" ou "browser". Lorsqu'il est dérivé de batchConfiguration, il est normalisé en "queue" ou "browser". |
| `source` | `string` | No | — | Identifiant du produit d'origine : "smart_batch" (par défaut) ou "smart_fleet". |
| `rows` | `object[]` | Yes | — | Tableau d'au moins 1 ligne (min 1). Accepte le format encapsulé { rowIndex?, inputData } ou plat { rowIndex?, ...inputFields }. N'envoyez pas status, results ou errors lors de la création. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "Colombia Onboarding — November",
  "source": "smart_batch",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "123456789"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1007463534"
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
    "status": "draft",
    "executor": "browser",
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
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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

#### 409

```json
{
  "message": "\"rows[0].status\" is not allowed",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Créez un `SmartBatch` lié à une `BatchConfiguration` existante. Vous fournissez un nom affiché `name` et au moins une ligne d'entrée dans `rows`. La création du lot enregistre les lignes d'entrée avec `status: "draft"` et n'exécute aucune étape du catalogue ni ne consomme de crédits tant que l'exécution n'a pas démarré.

Chaque entrée de `rows` accepte soit un objet encapsulé (`{ rowIndex?, inputData }`), soit un objet plat (`{ rowIndex?, ...inputFields }`), que la couche de validation normalise en `{ rowIndex, inputData }`. N'incluez **pas** `status`, `results` ou `errors` lors de la création.

### Remarques

- Ne transmettez jamais `status`, `results` ou `errors` dans `rows` lors de la création d'un lot ; les lignes nouvellement créées démarrent toujours au statut `pending`.
- Si `executor` est omis, il est résolu à partir de `batchConfiguration.executor` et normalisé en `"queue"` ou `"browser"`.
- Après la création, appelez [Estimer le coût d'un Smart Batch](/verifik-fr/smart-reports/estimate-smart-batch-cost) pour prévisualiser les frais en crédits et [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch) pour lancer le traitement.
- Pour les imports en masse CSV, XLSX ou JSONL avec validation des dépendances et exécution immédiate facultative, utilisez [Créer un Smart Batch à partir d'un fichier](/verifik-fr/smart-reports/create-smart-batch-from-file).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Créer un Smart Batch à partir d'un fichier](/verifik-fr/smart-reports/create-smart-batch-from-file)
- [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches
```

- Paramètres du corps : `batchConfiguration`, `name`, `executor`, `source`, `rows`
