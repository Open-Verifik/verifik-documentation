# Lister les thèmes de démarrage

> Récupérez les modèles de démarrage Smart Report thématiques intégrés, prêts à être prévisualisés ou clonés en modèles personnalisés.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-theme-starters/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/theme-starters`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `theme` | `string` | No | — | Filtre de thème facultatif : "premium_dark", "light_cards", "editorial", "dashboard" ou "smart_enroll_v2" (alias de "light_cards" ; l'utilisation de la valeur canonique "light_cards" est recommandée). |

### Example Query

```json
{
  "theme": "light_cards"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "name": "Light Cards KYC Starter",
      "description": "Clean card-based background verification report with score gauge",
      "type": "System",
      "systemKey": "starter_light_cards_kyc",
      "country": "CO",
      "category": "citizen",
      "tier": "comprehensive",
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "pageBackgroundColor": "#ffffff",
      "sections": [
        {
          "id": "sec-cover",
          "type": "coverPage",
          "order": 0,
          "label": "Verification Summary"
        },
        {
          "id": "sec-score",
          "type": "scoreGauge",
          "order": 1,
          "label": "Verification Score"
        }
      ],
      "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": true,
        "scoreProfile": "kyc",
        "scoreScale": "percent"
      },
      "sampleData": {
        "batchName": "KYC Sample",
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "results": {}
      }
    }
  ]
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
  "message": "\"theme\" must be one of [premium_dark, light_cards, editorial, dashboard, smart_enroll_v2]",
  "code": "MissingParameter"
}
```

Récupérez les modèles de démarrage thématiques intégrés de Verifik, éventuellement filtrés par `theme`. Chaque modèle de démarrage inclut des `sections` préconfigurées, `reportTheme`, `sampleData`, les propriétés de mise en page et les couleurs afin que vous puissiez lancer des rapports prêts pour la production sans assembler d'arborescences de sections de zéro.

Dans les flux d'intégration headless et les agents IA, appelez ce point de terminaison pour choisir un point de départ visuel soigné, prévisualisez-le immédiatement via [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html), personnalisez les couleurs ou logos de marque et enregistrez votre propre modèle modifiable via [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template).

### Remarques

- `"smart_enroll_v2"` est accepté comme alias pour `"light_cards"`, bien que le filtrage par l'ID de thème canonique `"light_cards"` soit recommandé.
- Les éléments de démarrage renvoyés ici portent `type: "System"` à titre de référence. Lors de l'enregistrement d'une copie personnalisée via [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template), envoyez uniquement votre `name` et vos champs de conception (`sections`, `reportTheme`, `sampleData`, couleurs et paramètres PDF).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Lister les modèles de rapport](/verifik-fr/smart-reports/list-report-templates)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Lister les profils de score](/verifik-fr/smart-reports/list-score-profiles)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

- Paramètres de requête : `theme`
