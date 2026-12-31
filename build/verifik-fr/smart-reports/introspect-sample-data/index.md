# Introspecter des données d'exemple

> Inspectez un JSON d'exemple de vérification pour découvrir les chemins de champs, leurs formes et les configurations ReportSection recommandées.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/introspect-sample-data/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/introspect`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sampleData` | `object` | Yes | — | Payload de vérification d'exemple avec batchName (string), rowIndex (number), inputData (object) et results (object) facultatifs. |

### Example Request Body

```json
{
  "sampleData": {
    "batchName": "Driver Onboarding",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      },
      "fines": [
        {
          "code": "C02",
          "amount": 580000,
          "status": "pending"
        }
      ]
    }
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "nodes": [
      {
        "path": "results.identity",
        "shape": "object",
        "sectionType": "keyValueGrid",
        "alternatives": [
          "card",
          "table"
        ],
        "columns": [
          {
            "key": "fullName",
            "label": "Full Name"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "keyValueGrid",
          "dataPath": "results.identity"
        }
      },
      {
        "path": "results.fines",
        "shape": "array",
        "sectionType": "dataTable",
        "alternatives": [
          "repeater",
          "table"
        ],
        "columns": [
          {
            "key": "code",
            "label": "Code"
          },
          {
            "key": "amount",
            "label": "Amount"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "dataTable",
          "dataPath": "results.fines"
        }
      }
    ],
    "batch": [
      {
        "path": "inputData",
        "shape": "object",
        "sectionType": "keyValueGrid"
      }
    ],
    "count": 2,
    "truncated": false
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

#### 409

```json
{
  "message": "\"sampleData\" is required",
  "code": "MissingParameter"
}
```

Inspectez un payload de vérification `sampleData` et recevez une carte structurée des chemins de champs, des formes de valeurs, des choix `sectionType` recommandés, des types de sections alternatifs, des colonnes de tableau suggérées et des propositions de liaison.

Dans la création de rapports headless et les pipelines d'agents IA, appelez ce point de terminaison juste après avoir récupéré un payload depuis [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response) ou capturé une ligne `SmartBatch`. Au lieu de deviner les chaînes `dataPath` ou d'écrire une logique fragile de parcours JSON, votre interface ou votre agent peut utiliser les `nodes` et métadonnées `batch` inspectés pour construire directement des `sections` valides ou enrichir le contexte du `prompt` pour [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout). L'analyseur explore jusqu'à une profondeur de `5` et jusqu'à `600` nœuds.

### Remarques

- Le parcours s'arrête à une profondeur de `5` et plafonne à `600` nœuds. Lorsqu'un payload très volumineux atteint cette limite, `truncated` vaut `true`.
- Ce point de terminaison est en lecture seule et sans état ; il n'enregistre aucun modèle et ne consomme aucun crédit de vérification.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/introspect
```

- Paramètres du corps : `sampleData`
