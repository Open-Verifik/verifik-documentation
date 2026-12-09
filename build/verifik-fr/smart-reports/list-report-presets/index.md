# Lister les préréglages de rapport

> Lister les préréglages système Smart Report disponibles avec la disponibilité du compte, les étapes du workflow et les schémas d'entrée résolus

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-report-presets/
Listez les préréglages système Smart Report disponibles pour votre compte. Chaque préréglage inclut sa clé `systemKey`, ses métadonnées (`country`, `category`, `tier`), la disponibilité pour le compte (`available`), les étapes ordonnées `presetSteps`, ainsi qu'un `inputSchema` résolu avec `exampleInput` prêt pour l'exécution headless ou par des agents IA.

L'`inputSchema` résolu exclut automatiquement les paramètres d'exécution internes et les entrées d'étapes déjà fournies via les dépendances chaînées `visitaFlow`, ne conservant que les champs que votre appelant doit fournir. Le listage des préréglages est un appel de découverte en lecture seule et ne consomme pas de crédits. Ce point de terminaison est également exposé en tant qu'outil MCP `smart_report_list_presets`.

### Point de terminaison

```
GET https://api.verifik.co/v2/smart-batch-presets
```

Également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-batch-presets` avec votre propre en-tête par client `Authorization: Bearer `. L'exécution partagée x402 est bloquée sur cette route avec `403 Forbidden`.

### En-têtes

| Nom | Valeur |
| ---- | ----- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

Le jeton doit être un **JWT client**. Des identifiants manquants ou invalides renvoient `401 Unauthorized`.

### Paramètres

Tous les paramètres de requête sont facultatifs. Combinez-les pour filtrer les préréglages par juridiction, catégorie d'entité, niveau ou mot-clé.

| Nom | Type | Requis | Description |
| ---- | ---- | -------- | ----------- |
| `country` | string | Non | Filtre par code pays. Nettoyé des espaces et converti en majuscules par le serveur (par exemple, `CO`). |
| `category` | string | Non | Filtre par catégorie de préréglage. Valeurs autorisées : `citizen`, `company` ou `vehicle`. |
| `tier` | string | Non | Filtre par niveau de profondeur du préréglage. Valeurs autorisées : `essential` ou `comprehensive`. |
| `search` | string | Non | Correspondance par expression régulière insensible à la casse sur `name`, `description` et `systemKey`. |
| `text` | string | Non | Alias de `search`. |

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const params = new URLSearchParams({
        country: "CO",
        category: "citizen",
        tier: "essential",
    });

    const res = await fetch(`https://api.verifik.co/v2/smart-batch-presets?${params.toString()}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$query = http_build_query([
    "country" => "CO",
    "category" => "citizen",
    "tier" => "essential"
]);

$ch = curl_init("https://api.verifik.co/v2/smart-batch-presets?" . $query);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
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

url = "https://api.verifik.co/v2/smart-batch-presets"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "CO",
    "category": "citizen",
    "tier": "essential",
}

r = requests.get(url, params=params, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/url"
    "os"
)

func main() {
    u, _ := url.Parse("https://api.verifik.co/v2/smart-batch-presets")
    q := u.Query()
    q.Set("country", "CO")
    q.Set("category", "citizen")
    q.Set("tier", "essential")
    u.RawQuery = q.Encode()

    req, _ := http.NewRequest("GET", u.String(), nil)
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()

    var out map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&out)
    fmt.Println(out)
}
```

#### cURL

```bash
curl -sS "https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen&tier=essential" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200

```json
{
    "data": [
        {
            "templateId": "67d1b2c3e4f5a60718293a01",
            "systemKey": "co.citizen.essential",
            "name": "Colombia Citizen Essential",
            "description": "Core Colombian identity and registry verification for citizens.",
            "country": "CO",
            "category": "citizen",
            "tier": "essential",
            "stepCount": 2,
            "available": true,
            "presetSteps": [
                {
                    "sequence": 1,
                    "appFeatureCode": "co-cedula",
                    "queryMode": "byDocument",
                    "featureName": "Colombian Cédula Validation"
                },
                {
                    "sequence": 2,
                    "appFeatureCode": "co-procuraduria",
                    "queryMode": "byDocument",
                    "featureName": "Colombian Procuraduría Check"
                }
            ],
            "inputSchema": {
                "stepCount": 2,
                "estimatedCreditsPerRow": 0.15,
                "requiredFields": [
                    {
                        "field": "documentType",
                        "apiField": "documentType",
                        "type": "string",
                        "required": true,
                        "enum": ["CC", "CE"]
                    },
                    {
                        "field": "documentNumber",
                        "apiField": "documentNumber",
                        "type": "string",
                        "required": true
                    }
                ],
                "optionalFields": [],
                "jsonSchema": {
                    "type": "object",
                    "properties": {
                        "documentType": {
                            "type": "string",
                            "enum": ["CC", "CE"]
                        },
                        "documentNumber": {
                            "type": "string"
                        }
                    },
                    "required": ["documentType", "documentNumber"]
                },
                "exampleInput": {
                    "documentType": "CC",
                    "documentNumber": "123456789"
                }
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

#### 403

```json
{
    "message": "Access forbidden",
    "code": "Forbidden"
}
```

### Notes

- `country` est nettoyé des espaces et converti en majuscules avant le filtrage (par exemple, `co` correspond à `CO`).
- `search` et `text` exécutent la même correspondance par expression régulière insensible à la casse sur `name`, `description` et `systemKey`.
- `inputSchema.estimatedCreditsPerRow` estime le coût en crédits par ligne sur l'ensemble des étapes activées du préréglage.
- Lorsque `available` vaut `true`, toutes les fonctionnalités de `presetSteps` sont actives pour l'environnement et prêtes à être clonées avec [Cloner un préréglage de rapport](/verifik-fr/smart-reports/clone-a-report-preset).
- Pour les intégrations d'agents IA, ce point de terminaison correspond à l'outil MCP `smart_report_list_presets`.

### Voir aussi

- [Cloner un préréglage de rapport](/verifik-fr/smart-reports/clone-a-report-preset)
- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
