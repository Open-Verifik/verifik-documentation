# Prévisualiser le HTML d'un modèle

> Effectuez le rendu d'un modèle Smart Report en HTML en mémoire sans enregistrement en base de données ni lancement de Chromium.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/preview-template-html/
Effectuez le rendu de n'importe quelle définition de modèle Smart Report en un document HTML autonome entièrement en mémoire. Aucun enregistrement n'est créé ni mis à jour en base de données, et Chromium n'est pas lancé durant le rendu de l'aperçu, garantissant des temps de réponse rapides pour les éditeurs de modèles interactifs, les contrôles de vérification CI et les boucles de conception par IA.

Dans les pipelines headless et IA, utilisez ce point de terminaison pour itérer sur `sections`, `reportTheme`, les marges et les paramètres du score de vérification (`score`, `scoreProfile`, `scoreScale`) avant d'enregistrer le modèle avec [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) ou [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template). Si vous effectuez le rendu d'un modèle thématique ou noté sans fournir `steps` ou `results` dans `sampleData`, le moteur injecte automatiquement des données d'exemple synthétiques de conducteur afin que votre aperçu reste complet.

### Point de terminaison

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et exige votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                 |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Corps de la requête

Ce point de terminaison accepte les assistants d'aperçu/notation ainsi que tous les champs publics de conception de modèle (`sections`, `reportTheme`, `sampleData`, `margins`, `pageSize`, `orientation`, `pdfEngine`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `logo`, `header`, `footer`, `legend`, `termsAndConditions`, `watermark`, `showPageNumbers`, `customFonts`, etc.).

| Nom             | Type            | Requis | Description                                                                                                                                    |
| --------------- | --------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | string          | Non    | Titre de rapport facultatif affiché dans l'en-tête/les métadonnées de l'aperçu.                                                                |
| `preview`       | boolean         | Non    | Activation du mode aperçu. Vaut `true` par défaut.                                                                                             |
| `score`         | boolean         | Non    | Active le calcul du score de vérification et inclut `verificationScore` dans la réponse.                                                       |
| `scoreProfile`  | string          | Non    | ID de profil de score issu de [Lister les profils de score](/verifik-fr/smart-reports/list-score-profiles). Maximum `64` caractères.           |
| `scoreScale`    | string          | Non    | Échelle d'affichage du score : `"unit"` ou `"percent"`. Assistant d'aperçu de niveau racine ; enregistrez sous `reportTheme.scoreScale` lors de la sauvegarde. |
| `themeTokens`   | object          | Non    | Surcharges de jetons de thème personnalisés. Assistant d'aperçu de niveau racine ; enregistrez sous `reportTheme.tokens` lors de la sauvegarde. |
| `scoreSettings` | object          | Non    | Paramètres de présentation du score. Assistant d'aperçu de niveau racine ; enregistrez sous `reportTheme` (`scoreEnabled`, `scoreProfile`) lors de la sauvegarde. |
| `sections`      | object[]        | Non    | Tableau de blocs `ReportSection` à générer.                                                                                                    |
| `reportTheme`   | string / object | Non    | ID de préréglage de thème (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) ou objet complet de configuration `reportTheme`.    |
| `sampleData`    | object          | Non    | Payload d'exemple de vérification (`inputData`, `results`, `batchName`, `rowIndex`). S'il est omis sur les aperçus thématiques/notés, un exemple synthétique de conducteur est injecté. |
| `pageSize`      | string          | Non    | `"A4"`, `"Letter"` ou `"Legal"`. Vaut `"A4"` par défaut.                                                                                       |
| `orientation`   | string          | Non    | `"portrait"` ou `"landscape"`. Vaut `"portrait"` par défaut.                                                                                   |
| `margins`       | object          | Non    | Objet de marges `{ "top": 40, "right": 40, "bottom": 40, "left": 40 }`.                                                                        |

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/preview-html",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        name: "Driver Background Preview",
        preview: true,
        score: true,
        scoreProfile: "cabify_driver",
        scoreScale: "percent",
        pageSize: "A4",
        orientation: "portrait",
        margins: { top: 40, right: 40, bottom: 40, left: 40 },
        reportTheme: "light_cards",
        sections: [
          {
            id: "sec-score",
            type: "scoreGauge",
            order: 0,
            label: "Overall Score",
          },
          {
            id: "sec-breakdown",
            type: "categoryBreakdown",
            order: 1,
            label: "Category Breakdown",
          },
        ],
      }),
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$payload = [
    "name" => "Driver Background Preview",
    "preview" => true,
    "score" => true,
    "scoreProfile" => "cabify_driver",
    "scoreScale" => "percent",
    "pageSize" => "A4",
    "orientation" => "portrait",
    "margins" => ["top" => 40, "right" => 40, "bottom" => 40, "left" => 40],
    "reportTheme" => "light_cards",
    "sections" => [
        ["id" => "sec-score", "type" => "scoreGauge", "order" => 0, "label" => "Overall Score"],
        ["id" => "sec-breakdown", "type" => "categoryBreakdown", "order" => 1, "label" => "Category Breakdown"],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/preview-html");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

echo curl_exec($ch);
curl_close($ch);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-report-templates/preview-html"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Driver Background Preview",
    "preview": True,
    "score": True,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "pageSize": "A4",
    "orientation": "portrait",
    "margins": {"top": 40, "right": 40, "bottom": 40, "left": 40},
    "reportTheme": "light_cards",
    "sections": [
        {"id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score"},
        {"id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown"},
    ],
}

r = requests.post(url, json=payload, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]interface{}{
		"name":         "Driver Background Preview",
		"preview":      true,
		"score":        true,
		"scoreProfile": "cabify_driver",
		"scoreScale":   "percent",
		"pageSize":     "A4",
		"orientation":  "portrait",
		"margins":      map[string]int{"top": 40, "right": 40, "bottom": 40, "left": 40},
		"reportTheme":  "light_cards",
		"sections": []map[string]interface{}{
			{"id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score"},
			{"id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown"},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/preview-html", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-report-templates/preview-html" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Driver Background Preview",
    "preview": true,
    "score": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "pageSize": "A4",
    "orientation": "portrait",
    "margins": { "top": 40, "right": 40, "bottom": 40, "left": 40 },
    "reportTheme": "light_cards",
    "sections": [
      { "id": "sec-score", "type": "scoreGauge", "order": 0, "label": "Overall Score" },
      { "id": "sec-breakdown", "type": "categoryBreakdown", "order": 1, "label": "Category Breakdown" }
    ]
  }'
```

### Réponse

#### 200

```json
{
  "data": {
    "html": "<!DOCTYPE html><html><head><meta charset=\"utf-8\" />...</head><body>...</body></html>",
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

### Notes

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
