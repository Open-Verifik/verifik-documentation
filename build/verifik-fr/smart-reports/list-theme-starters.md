# Lister les thèmes de démarrage

> Récupérez les modèles de démarrage Smart Report thématiques intégrés, prêts à être prévisualisés ou clonés en modèles personnalisés.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-theme-starters/
Récupérez les modèles de démarrage thématiques intégrés de Verifik, éventuellement filtrés par `theme`. Chaque modèle de démarrage inclut des `sections` préconfigurées, `reportTheme`, `sampleData`, les propriétés de mise en page et les couleurs afin que vous puissiez lancer des rapports prêts pour la production sans assembler d'arborescences de sections de zéro.

Dans les flux d'intégration headless et les agents IA, appelez ce point de terminaison pour choisir un point de départ visuel soigné, prévisualisez-le immédiatement via [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html), personnalisez les couleurs ou logos de marque et enregistrez votre propre modèle modifiable via [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template).

### Point de terminaison

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et exige votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                 |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Paramètres

| Nom     | Type   | Requis | Description                                                                                                                                                     |
| ------- | ------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `theme` | string | Non    | Filtre de thème facultatif : `"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"` ou `"smart_enroll_v2"` (alias de `"light_cards"` ; l'utilisation de la valeur canonique `"light_cards"` est recommandée). |

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards",
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-report-templates/theme-starters"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers, params={"theme": "light_cards"})
print(r.json())
```

#### Go

```go
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	url := "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards"
	req, _ := http.NewRequest("GET", url, nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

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

### Notes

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
