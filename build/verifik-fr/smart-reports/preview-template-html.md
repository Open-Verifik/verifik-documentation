# Prévisualiser le HTML d'un modèle

> Effectuez le rendu d'un modèle Smart Report en HTML en mémoire sans enregistrement en base de données ni lancement de Chromium.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/preview-template-html/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/preview-html`

Le proxy Smart-Agent (https://ai.verifik.co) expose les mêmes chemins /v2/... et exige votre propre en-tête Authorization: Bearer ...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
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

#### 409 (unknown_score_profile)

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

Effectuez le rendu de n'importe quelle définition de modèle Smart Report en un document HTML autonome entièrement en mémoire. Aucun enregistrement n'est créé ni mis à jour en base de données, et Chromium n'est pas lancé durant le rendu de l'aperçu, garantissant des temps de réponse rapides pour les éditeurs de modèles interactifs, les contrôles de vérification CI et les boucles de conception par IA.

Dans les pipelines headless et IA, utilisez ce point de terminaison pour itérer sur `sections`, `reportTheme`, les marges et les paramètres du score de vérification (`score`, `scoreProfile`, `scoreScale`) avant d'enregistrer le modèle avec [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) ou [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template). Si vous effectuez le rendu d'un modèle thématique ou noté sans fournir `steps` ou `results` dans `sampleData`, le moteur injecte automatiquement des données d'exemple synthétiques de conducteur afin que votre aperçu reste complet.

### Remarques

- `verificationScore` n'est inclus dans `data` que lorsque le calcul du score de vérification est actif (`score: true` ou activé dans `reportTheme`).
- Comme ce point de terminaison effectue le rendu uniquement en mémoire sans écriture en base ni lancement de Chromium, il est idéal pour itérer rapidement sur la mise en page avant d'appeler [Télécharger un exemple de modèle](/verifik-fr/smart-reports/download-template-sample) pour l'inspection finale de la pagination PDF.
- Lors de l'enregistrement d'une conception prévisualisée via [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) ou [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template), placez les assistants d'aperçu de niveau racine (`scoreScale`, `themeTokens`, `scoreSettings`) dans `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`/`reportTheme.scoreProfile`).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Lister les profils de score](/verifik-fr/smart-reports/list-score-profiles)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)
- [Télécharger un exemple de modèle](/verifik-fr/smart-reports/download-template-sample)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

- Body params: `name`, `preview`, `score`, `scoreProfile`, `scoreScale`, `themeTokens`, `scoreSettings`, `sections`, `reportTheme`, `sampleData`, `pageSize`, `orientation`, `margins`
