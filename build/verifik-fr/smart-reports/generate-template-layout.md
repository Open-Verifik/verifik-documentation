# Générer la mise en page d'un modèle

> Générez, ajoutez ou modifiez des sections structurées Smart Report à partir d'une description en langage naturel grâce à l'IA.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/generate-template-layout/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/generate-layout`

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
| `prompt` | `string` | Yes | — | Instructions en langage naturel décrivant la mise en page à créer, les sections à ajouter ou les modifications à appliquer en mode édition. |
| `mode` | `string` | Yes | — | Mode de génération : "create", "edit" ou "append". |
| `previewData` | `object` | No | — | JSON d'exemple de vérification (par exemple inputData, results, batchName) utilisé pour ancrer les expressions dataPath et colonnes générées. |
| `currentSections` | `object[]` | No | — | Tableau ReportSection existant. Recommandé en mode "append" afin que les nouvelles sections poursuivent la séquence order existante. |
| `selectedSection` | `object / null` | No | — | Objet ReportSection cible à modifier lorsque mode vaut "edit". S'il vaut null ou est omis en mode "edit", le comportement bascule sur "create". |

### Example Request Body

```json
{
  "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
  "mode": "create",
  "previewData": {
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

#### 200 (mode create / append)

```json
{
  "data": [
    {
      "id": "sec-driver-summary",
      "type": "keyValueGrid",
      "order": 0,
      "label": "Driver Summary",
      "dataPath": "results.identity",
      "columnsPerRow": 2
    },
    {
      "id": "sec-traffic-fines",
      "type": "dataTable",
      "order": 1,
      "label": "Traffic Citations",
      "dataPath": "results.fines",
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
      ]
    }
  ]
}
```

#### 200 (mode edit)

```json
{
  "data": {
    "id": "sec-driver-summary",
    "type": "keyValueGrid",
    "order": 0,
    "label": "Driver Identity Summary",
    "dataPath": "results.identity",
    "columnsPerRow": 3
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
  "message": "\"prompt\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "Failed to generate valid report layout from AI response",
  "code": "InternalServerError"
}
```

Générez, ajoutez ou modifiez des définitions structurées `ReportSection` à partir d'un `prompt` en langage naturel via le modèle de mise en page Verifik (température `0.2`). Transmettez des données de vérification d'exemple dans `previewData` afin que le modèle aligne les liaisons `dataPath` des sections et les dispositions de colonnes avec la structure réelle de votre payload.

Dans les générateurs de rapports headless et les pipelines d'agents IA, utilisez ce point de terminaison pour échafauder des mises en page complètes (`"create"`), ajouter des sections supplémentaires à un modèle existant (`"append"`) ou affiner une seule section (`"edit"`) sans écrire le JSON des sections manuellement. Associez cet appel à [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) pour inspecter le rendu avant d'enregistrer avec [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) ou [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template).

### Remarques

- Les modes `"create"` et `"append"` renvoient `{ "data": [ ...ReportSection ] }` (un tableau), tandis que le mode `"edit"` avec un `selectedSection` non nul renvoie `{ "data": { ...ReportSection } }` (un objet unique).
- Appeler `"edit"` avec `selectedSection: null` ou en omettant `selectedSection` revient au mode `"create"` et renvoie un tableau.
- Ce point de terminaison n'écrit pas en base de données. Transmettez les `sections` renvoyées à [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) pour inspecter le HTML ou à [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) pour l'enregistrer.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Introspecter des données d'exemple](/verifik-fr/smart-reports/introspect-sample-data)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)
- [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/generate-layout
```

- Paramètres du corps : `prompt`, `mode`, `previewData`, `currentSections`, `selectedSection`
