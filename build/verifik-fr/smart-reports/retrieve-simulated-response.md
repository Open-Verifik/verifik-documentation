# Récupérer une réponse simulée

> Récupérez un payload simulé en sandbox, l'aperçu des champs et les variantes vide ou manquante pour un code de point de terminaison du catalogue.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retrieve-simulated-response/
Récupérez la réponse simulée en sandbox, le contour des champs (`outline`), `dataSample` et `emptySample` pour un `code` de point de terminaison du catalogue découvert via [Lister les réponses simulées](/verifik-fr/smart-reports/list-simulated-responses). Vous pouvez basculer l'état `sample` renvoyé entre des enregistrements renseignés (`"data"`), des résultats vides (`"empty"`) ou des données manquantes (`"missing"`), et contrôler le nombre de lignes des tableaux avec `listSize`.

Dans la conception de modèles headless et les workflows d'assurance qualité automatisée, ce point de terminaison vous permet de valider la manière dont votre modèle restitue les cas limites — tels que des tableaux vides, des champs facultatifs absents ou des tableaux multi-pages (`listSize` de `2` à `30`) — avant d'enregistrer ou de déployer un modèle vers vos pipelines `SmartBatch` de production.

### Point de terminaison

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}
```

Le proxy Smart-Agent (`https://ai.verifik.co`) expose les mêmes chemins `/v2/...` et exige votre propre en-tête `Authorization: Bearer `.

### En-têtes

| Nom           | Valeur                 |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Paramètres

| Nom            | Type    | Emplacement | Requis | Description                                                                                  |
| -------------- | ------- | ----------- | ------ | -------------------------------------------------------------------------------------------- |
| `code`         | string  | Chemin      | Oui    | Code du point de terminaison du catalogue issu de [Lister les réponses simulées](/verifik-fr/smart-reports/list-simulated-responses). |
| `availability` | string  | Requête     | Non    | État simulé à placer dans `sample` : `"data"`, `"empty"` ou `"missing"`. Vaut `"data"` par défaut. |
| `listSize`     | integer | Requête     | Non    | Nombre d'éléments synthétiques à générer pour les champs de type tableau/liste. Plage valide : `2` à `30`. |

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const code = "co_cedula";
  const params = new URLSearchParams({
    availability: "data",
    listSize: "5",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses/${code}?${params.toString()}`,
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
$code = "co_cedula";
$query = http_build_query([
    "availability" => "data",
    "listSize" => 5,
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses/" . $code . "?" . $query);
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

code = "co_cedula"
url = f"https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "availability": "data",
    "listSize": 5,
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
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses/co_cedula?availability=data&listSize=5"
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses/co_cedula?availability=data&listSize=5" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200 (Trouvé)

```json
{
  "data": {
    "code": "co_cedula",
    "found": true,
    "name": "Colombia National ID Verification",
    "country": "Colombia",
    "category": "citizen",
    "method": "GET",
    "url": "https://api.verifik.co/v2/co/cedula",
    "inputs": ["documentType", "documentNumber"],
    "availability": "data",
    "outline": {
      "fullName": "string",
      "documentNumber": "string",
      "status": "string"
    },
    "sample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "dataSample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "emptySample": {}
  }
}
```

#### 200 (Introuvable)

```json
{
  "data": {
    "code": "unknown_code",
    "found": false,
    "outline": {},
    "sample": {},
    "note": "No simulated response found in sandbox endpoint inventory for the requested code."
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
  "message": "\"availability\" must be one of [data, empty, missing]",
  "code": "MissingParameter"
}
```

### Notes

- Si `{code}` n'est pas présent dans l'inventaire sandbox, le point de terminaison renvoie HTTP `200` avec `found: false`, des objets `outline` et `sample` vides et un champ explicatif `note`.
- `listSize` accepte des entiers de `2` à `30` et est utile pour tester la pagination PDF multi-pages via [Télécharger un exemple de modèle](/verifik-fr/smart-reports/download-template-sample).
- Ce point de terminaison n'exécute pas de vérifications réelles et ne consomme pas de crédits.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Lister les réponses simulées](/verifik-fr/smart-reports/list-simulated-responses)
- [Introspecter des données d'exemple](/verifik-fr/smart-reports/introspect-sample-data)
- [Générer la mise en page d'un modèle](/verifik-fr/smart-reports/generate-template-layout)
- [Prévisualiser le HTML d'un modèle](/verifik-fr/smart-reports/preview-template-html)
