# Lister les profils de score

> Listez les profils de score de vérification disponibles pour les modèles et aperçus Smart Report.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-score-profiles/
Listez tous les profils de score de vérification pris en charge qui peuvent être associés à un modèle Smart Report (`reportTheme.scoreProfile`) ou passés à [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html) (`scoreProfile`).

Dans les interfaces de configuration headless et les workflows d'agents IA, interrogez ce point de terminaison avant d'activer le calcul de score afin que votre application valide dynamiquement les identifiants `scoreProfile` et évite les erreurs `409` (`unknown_score_profile`) lors de l'aperçu HTML ou du rendu de rapport. Les profils disponibles couvrent les workflows conducteur, identité, entreprise, flotte, véhicule, crédit, santé et biométrie :

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### Point de terminaison

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et exige votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                 |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Paramètres

Aucun paramètre de requête ou de chemin n'est requis.

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/score-profiles",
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
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/score-profiles");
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

url = "https://api.verifik.co/v2/smart-report-templates/score-profiles"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers)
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
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-report-templates/score-profiles", nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/score-profiles" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200

```json
{
  "data": [
    { "id": "cabify_driver", "name": "Cabify Driver" },
    { "id": "kyc", "name": "KYC" },
    { "id": "kyb", "name": "KYB" },
    { "id": "fleet", "name": "Fleet" },
    { "id": "vehicle_purchase", "name": "Vehicle Purchase" },
    { "id": "identity_lookup", "name": "Identity Lookup" },
    { "id": "background_check", "name": "Background Check" },
    { "id": "lending", "name": "Lending" },
    { "id": "healthcare_professional", "name": "Healthcare Professional" },
    { "id": "biometrics", "name": "Biometrics" }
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

### Notes

- Utilisez la valeur `id` renvoyée dans `reportTheme.scoreProfile` lors de la création ou de la mise à jour d'un modèle, ou en tant que `scoreProfile` sur [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html).
- Envoyer un `scoreProfile` non reconnu à `POST /v2/smart-report-templates/preview-html` renvoie `409` (`unknown_score_profile`).

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
- [Lister les thèmes de démarrage](/verifik-fr/smart-reports/list-theme-starters)
- [Créer un modèle de rapport](/verifik-fr/smart-reports/create-a-report-template)
