# Récupérer un modèle de rapport

> Récupérez un modèle Smart Report unique par ID, y compris ses sections, sa configuration de thème et ses données d'exemple.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retrieve-a-report-template/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/{id}`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId du modèle Smart Report. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "client": {
      "_id": "507f1f77bcf86cd799439013",
      "name": "Acme Mobility"
    },
    "batchConfiguration": {
      "_id": "67c1f8102d8a1c0012a4b210",
      "name": "Colombia Driver Onboarding"
    },
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent"
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:35:12.000Z"
  }
}
```

#### 200 (Introuvable)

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

#### 409

```json
{
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Récupérez un modèle Smart Report unique à partir de son ObjectId (`{id}`). Cela renvoie la spécification complète du modèle, incluant `sections`, `reportTheme`, `sampleData`, les paramètres de mise en page ainsi que les références peuplées `batchConfiguration` et `client`.

Dans les workflows headless et IA, utilisez ce point de terminaison pour charger le tableau `sections` actuel avant d'appeler [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout) en mode `append` ou `edit`, pour récupérer `sampleData` enregistré pour [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html), ou pour inspecter un modèle avant d'effectuer une mise à jour `PUT`. Par souci de sécurité et d'efficacité de la taille du payload, `security.password` et `thumbnail.image` sont exclus sur ce point de terminaison.

### Remarques

- Lorsque le modèle n'existe pas ou appartient à un autre client, ce point de terminaison renvoie HTTP `200` avec `{ "data": null }` plutôt que `404`.
- `security.password` et `thumbnail.image` sont exclus du document renvoyé. Pour afficher ou inspecter la vignette du modèle, utilisez [Lister les modèles de rapport](/verifik-fr/smart-reports/list-report-templates).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Lister les modèles de rapport](/verifik-fr/smart-reports/list-report-templates)
- [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template)
- [Supprimer un modèle de rapport](/verifik-fr/smart-reports/delete-a-report-template)
- [Télécharger un exemple de modèle](/verifik-fr/smart-reports/download-template-sample)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/{id}
```

- Paramètres de chemin : `id`
