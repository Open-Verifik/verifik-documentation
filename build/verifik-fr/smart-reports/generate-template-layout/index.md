# Générer la mise en page d'un modèle

> Générez, ajoutez ou modifiez des sections structurées Smart Report à partir d'une description en langage naturel grâce à l'IA.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/generate-template-layout/
Générez, ajoutez ou modifiez des définitions structurées `ReportSection` à partir d'un `prompt` en langage naturel via le modèle de mise en page Verifik (température `0.2`). Transmettez des données de vérification d'exemple dans `previewData` afin que le modèle aligne les liaisons `dataPath` des sections et les dispositions de colonnes avec la structure réelle de votre payload.

Dans les générateurs de rapports headless et les pipelines d'agents IA, utilisez ce point de terminaison pour échafauder des mises en page complètes (`"create"`), ajouter des sections supplémentaires à un modèle existant (`"append"`) ou affiner une seule section (`"edit"`) sans écrire le JSON des sections manuellement. Associez cet appel à [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) pour inspecter le rendu avant d'enregistrer avec [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template) ou [Mettre à jour un modèle de rapport](/verifik-fr/smart-reports/update-a-report-template).

### Point de terminaison

```
POST https://api.verifik.co/v2/smart-report-templates/generate-layout
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et exige votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                 |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Corps de la requête

| Nom               | Type          | Requis | Description                                                                                                                               |
| ----------------- | ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `prompt`          | string        | Oui    | Instructions en langage naturel décrivant la mise en page à créer, les sections à ajouter ou les modifications à appliquer en mode édition. |
| `mode`            | string        | Oui    | Mode de génération : `"create"`, `"edit"` ou `"append"`.                                                                                  |
| `previewData`     | object        | Non    | JSON d'exemple de vérification (par exemple `inputData`, `results`, `batchName`) utilisé pour ancrer les expressions `dataPath` et colonnes générées. |
| `currentSections` | object[]      | Non    | Tableau `ReportSection` existant. Recommandé en mode `"append"` afin que les nouvelles sections poursuivent la séquence `order` existante. |
| `selectedSection` | object / null | Non    | Objet `ReportSection` cible à modifier lorsque `mode` vaut `"edit"`. S'il vaut `null` ou est omis en mode `"edit"`, le comportement bascule sur `"create"`. |

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/generate-layout",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        prompt:
          "Create a clean 2-column driver summary section followed by a table of traffic citations.",
        mode: "create",
        previewData: {
          batchName: "Driver Onboarding",
          rowIndex: 0,
          inputData: {
            documentType: "CC",
            documentNumber: "1020304050",
          },
          results: {
            identity: { fullName: "Mateo Rojas", status: "active" },
            fines: [{ code: "C02", amount: 580000, status: "pending" }],
          },
        },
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
    "prompt" => "Create a clean 2-column driver summary section followed by a table of traffic citations.",
    "mode" => "create",
    "previewData" => [
        "batchName" => "Driver Onboarding",
        "rowIndex" => 0,
        "inputData" => [
            "documentType" => "CC",
            "documentNumber" => "1020304050",
        ],
        "results" => [
            "identity" => ["fullName" => "Mateo Rojas", "status" => "active"],
            "fines" => [
                ["code" => "C02", "amount" => 580000, "status" => "pending"],
            ],
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/generate-layout");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type": "application/json",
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

url = "https://api.verifik.co/v2/smart-report-templates/generate-layout"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
    "mode": "create",
    "previewData": {
        "batchName": "Driver Onboarding",
        "rowIndex": 0,
        "inputData": {
            "documentType": "CC",
            "documentNumber": "1020304050",
        },
        "results": {
            "identity": {"fullName": "Mateo Rojas", "status": "active"},
            "fines": [{"code": "C02", "amount": 580000, "status": "pending"}],
        },
    },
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
		"prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
		"mode":   "create",
		"previewData": map[string]interface{}{
			"batchName": "Driver Onboarding",
			"rowIndex":  0,
			"inputData": map[string]interface{}{
				"documentType":   "CC",
				"documentNumber": "1020304050",
			},
			"results": map[string]interface{}{
				"identity": map[string]interface{}{"fullName": "Mateo Rojas", "status": "active"},
				"fines": []map[string]interface{}{
					{"code": "C02", "amount": 580000, "status": "pending"},
				},
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/generate-layout", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates/generate-layout" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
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
        "identity": { "fullName": "Mateo Rojas", "status": "active" },
        "fines": [{ "code": "C02", "amount": 580000, "status": "pending" }]
      }
    }
  }'
```

### Réponse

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
        { "key": "code", "label": "Code" },
        { "key": "amount", "label": "Amount" },
        { "key": "status", "label": "Status" }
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

### Notes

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
