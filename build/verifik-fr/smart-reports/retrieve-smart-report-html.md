# Récupérer le HTML d'un Smart Report

> Récupérez le HTML rendu du rapport, les données de ligne du lot et le score de vérification facultatif dans une enveloppe JSON.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retrieve-smart-report-html/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/html`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-reports/{id}/html en utilisant votre propre en-tête par client Authorization: Bearer </head><body><h1>Verification Report</h1></body></html>",
    "verificationScore": {},
    "row": {
      "rowIndex": 0,
      "status": "completed",
      "inputData": {
        "documentType": "CC",
        "documentNumber": "123456789"
      },
      "results": {},
      "errors": []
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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "unknown_score_profile",
  "code": "unknown_score_profile"
}
```

Récupérez le HTML rendu pour un `SmartReport`, accompagné de ses identifiants liés `batchId`, `templateId`, `rowIndex`, d'un `verificationScore` facultatif et du payload `row` correspondant (`rowIndex`, `status`, `inputData`, `results`, `errors`).

**Important** : Ce point de terminaison répond avec `Content-Type: application/json` et renvoie la chaîne HTML dans `data.html`, et **non** sous forme de document brut `text/html`.

#### Codes d'erreur

| Statut | Code / Type d'erreur | Cause |
| ------ | -------------------- | ----- |
| `401` | `Unauthorized` | JWT manquant ou invalide. |
| `403` | `Forbidden` | Exécution partagée x402 tentée ; utilisez votre propre JWT par client. |
| `404` | `not_found` | L'ID du rapport n'existe pas ou appartient à un autre client. |
| `404` | `template_not_found` | Le modèle lié est introuvable. |
| `409` | `MissingParameter` | La validation Joi a échoué sur les paramètres de requête ou de chemin. |
| `409` | `row_not_found` | Le `rowIndex` demandé n'existe pas dans le lot. |
| `409` | `unknown_score_profile` | Le `scoreProfile` fourni n'est pas reconnu. |
| `422` | `UnprocessableEntity` | Erreur de validation Mongoose. |

### Intégration Webhooks et MCP

- **Équivalent MCP** : Les agents IA peuvent récupérer le HTML rendu et la structure de la ligne via l'outil MCP `smart_report_get_html`. Consultez [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents).
- **Webhooks** : Le chemin `htmlUrl` (`/v2/smart-reports/{id}/html`) est inclus dans les réponses de [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report), [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report) et [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf). Consultez [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks).

### Remarques

- Comme la réponse HTTP utilise `application/json`, extrayez `data.html` du payload JSON avant de l'intégrer dans une webview, une iframe ou un moteur de rendu PDF.
- `data.verificationScore` est présent lorsque `score=true` est passé.
- `data.row` vaut `null` si aucun objet de ligne de lot n'est associé au contexte.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf)
- [Télécharger le PDF d'un Smart Report](/verifik-fr/smart-reports/download-smart-report-pdf)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/html
```

- Paramètres de chemin : `id`
- Paramètres de requête : `rowIndex`, `preview`, `score`, `scoreProfile`
