# Lister les réponses simulées

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-simulated-responses/
Listez les points de terminaison du catalogue Verifik disposant de réponses simulées préconstruites en sandbox dans l'inventaire de conception de modèles. Filtrez par `country` ou par requête de recherche (`q`) afin de découvrir les identifiants `code` des points de terminaison et les `inputs` attendus.

Dans les générateurs de rapports headless et les pipelines d'agents IA, utilisez ce point de terminaison de découverte du catalogue pour sélectionner des jeux de données fictifs réalistes sans exécuter de requêtes réelles facturables ni manipuler de données personnelles (PII) de production. Transmettez n'importe quel `code` renvoyé à [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response) afin d'obtenir des payloads d'exemple pour [Introspecter des données d'exemple](/verifik-fr/smart-reports/introspect-sample-data), [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout) ou [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html).

### Point de terminaison

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et exige votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                 |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Paramètres

| Nom       | Type   | Requis | Description                                                             |
| --------- | ------ | ------ | ----------------------------------------------------------------------- |
| `country` | string | Non    | Filtrer les points de terminaison simulés par pays.                     |
| `q`       | string | Non    | Chaîne de recherche pour filtrer les points de terminaison par nom, code ou métadonnées. |

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    country: "Colombia",
    q: "cedula",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses?${params.toString()}`,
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
$query = http_build_query([
    "country" => "Colombia",
    "q" => "cedula",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses?" . $query);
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

url = "https://api.verifik.co/v2/smart-report-templates/simulated-responses"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "Colombia",
    "q": "cedula",
}

r = requests.get(url, headers=headers, params=params)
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
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula"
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": ["documentType", "documentNumber"],
        "hasExample": true
      }
    ]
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

### Notes

- L'interrogation des réponses simulées n'exécute aucune consultation réelle du catalogue et ne consomme pas de crédits.
- Utilisez le `code` de chaque élément avec [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response) pour récupérer les payloads complets `dataSample` et `emptySample`.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Récupérer une réponse simulée](/verifik-fr/smart-reports/retrieve-simulated-response)
- [Introspecter des données d'exemple](/verifik-fr/smart-reports/introspect-sample-data)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)
