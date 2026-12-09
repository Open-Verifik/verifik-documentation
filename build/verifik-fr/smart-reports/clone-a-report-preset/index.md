# Cloner un préréglage de rapport

> Cloner un préréglage système Smart Report en une configuration de lot modifiable et un modèle Smart Report lié

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/clone-a-report-preset/
Clonez un préréglage système Smart Report dans votre compte client. L'opération renvoie à la fois un `BatchConfiguration` et un `SmartReportTemplate` lié, prêts à être exécutés immédiatement ou personnalisés davantage.

Ce point de terminaison est **idempotent** pour les comptes clients. Si un modèle client actif cloné depuis `{systemKey}` existe déjà, le serveur réutilise cette configuration et ce modèle (en remappant les séquences d'étapes si nécessaire) et renvoie `reused: true`. Sinon, il crée un nouveau `BatchConfiguration` (avec `inputFormat: "csv"`, `outputFormat: "csv"`, `mergeStrategy: "sequential"`) et un nouveau `SmartReportTemplate` client (`clonedFromSystemKey` défini sur `{systemKey}`) lié via `preferredReportTemplate` avec `reused: false`. Ce point de terminaison est également exposé en tant qu'outil MCP `smart_report_clone_preset`.

### Point de terminaison

```
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
```

Également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-batch-presets/{systemKey}/clone` avec votre propre en-tête par client `Authorization: Bearer `. L'exécution partagée x402 est bloquée avec `403 Forbidden`.

### En-têtes

| Nom | Valeur |
| ---- | ----- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

Le jeton doit être un **JWT client**. Des identifiants manquants ou invalides renvoient `401 Unauthorized`.

### Paramètres

| Nom | Type | Requis | Description |
| ---- | ---- | -------- | ----------- |
| `systemKey` | string | Oui | Clé du préréglage issue de [Lister les préréglages de rapport](/verifik-fr/smart-reports/list-report-presets). Nettoyée des espaces, `120` caractères maximum, doit correspondre à `/^[a-z0-9][a-z0-9._-]{1,118}$/i`. |

### Corps de la requête

Aucun corps de requête n'est requis pour ce point de terminaison.

### Requête

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const systemKey = "co.citizen.essential";
    const res = await fetch(`https://api.verifik.co/v2/smart-batch-presets/${encodeURIComponent(systemKey)}/clone`, {
        method: "POST",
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
$systemKey = "co.citizen.essential";
$ch = curl_init("https://api.verifik.co/v2/smart-batch-presets/" . rawurlencode($systemKey) . "/clone");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type": "application/json",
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

system_key = "co.citizen.essential"
url = f"https://api.verifik.co/v2/smart-batch-presets/{system_key}/clone"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.post(url, headers=headers)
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
    systemKey := "co.citizen.essential"
    endpoint := fmt.Sprintf("https://api.verifik.co/v2/smart-batch-presets/%s/clone", url.PathEscape(systemKey))
    req, _ := http.NewRequest("POST", endpoint, nil)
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
curl -sS -X POST "https://api.verifik.co/v2/smart-batch-presets/co.citizen.essential/clone" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200 créé

```json
{
    "data": {
        "batchConfiguration": {
            "_id": "67d1b4a0e4f5a60718293b12",
            "name": "Colombia Citizen Essential",
            "description": "Core Colombian identity and registry verification for citizens.",
            "country": "CO",
            "executor": "browser",
            "inputFormat": "csv",
            "outputFormat": "csv",
            "mergeStrategy": "sequential",
            "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
            "isActive": true,
            "steps": [
                {
                    "_id": "67d1b4a0e4f5a60718293b13",
                    "appFeature": {
                        "_id": "65f0a1b2c3d4e5f607182901",
                        "name": "Colombian Cédula Validation",
                        "code": "co-cedula",
                        "price": 0.05
                    },
                    "sequence": 1,
                    "enabled": true,
                    "parameterDefaults": {},
                    "queryMode": "byDocument",
                    "inputFieldMapping": {},
                    "outputFieldsToKeep": [],
                    "maxRetries": 3,
                    "retryDelayBaseSeconds": 4,
                    "timeoutSeconds": 30
                }
            ],
            "createdAt": "2026-10-15T14:20:00.000Z",
            "updatedAt": "2026-10-15T14:20:00.000Z"
        },
        "template": {
            "_id": "67d1b4a1e4f5a60718293b15",
            "name": "Colombia Citizen Essential",
            "clonedFromSystemKey": "co.citizen.essential",
            "batchConfiguration": "67d1b4a0e4f5a60718293b12",
            "isActive": true,
            "createdAt": "2026-10-15T14:20:00.000Z",
            "updatedAt": "2026-10-15T14:20:00.000Z"
        },
        "reused": false
    }
}
```

#### 200 réutilisé

```json
{
    "data": {
        "batchConfiguration": {
            "_id": "67d1b4a0e4f5a60718293b12",
            "name": "Colombia Citizen Essential",
            "country": "CO",
            "executor": "browser",
            "inputFormat": "csv",
            "outputFormat": "csv",
            "mergeStrategy": "sequential",
            "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
            "isActive": true,
            "steps": []
        },
        "template": {
            "_id": "67d1b4a1e4f5a60718293b15",
            "name": "Colombia Citizen Essential",
            "clonedFromSystemKey": "co.citizen.essential",
            "batchConfiguration": "67d1b4a0e4f5a60718293b12",
            "isActive": true
        },
        "reused": true
    }
}
```

#### 401

```json
{
    "message": "unauthorized",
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

#### 404

```json
{
    "message": "preset_not_found",
    "code": "NotFound"
}
```

#### 409

```json
{
    "message": "\"systemKey\" with value \"bad!key\" fails to match the required pattern: /^[a-z0-9][a-z0-9._-]{1,118}$/i",
    "code": "MissingParameter"
}
```

#### 409 aucune étape

```json
{
    "message": "preset_has_no_steps",
    "code": "Conflict"
}
```

#### 500

```json
{
    "message": "Internal Server Error",
    "code": "InternalServerError"
}
```

### Notes

- Cloner un préréglage n'exécute aucune consultation et ne consomme aucun crédit.
- Appeler ce point de terminaison de manière répétée avec la même clé `{systemKey}` est sûr et idempotent pour un compte client : la configuration et le modèle clonés existants sont renvoyés avec `reused: true`.
- `409 MissingParameter` est renvoyé lorsque `{systemKey}` échoue à la validation de chemin Joi (par exemple, en dépassant `120` caractères ou en contenant des caractères non pris en charge). `409` avec `preset_has_no_steps` est renvoyé si le préréglage correspondant n'a aucune étape configurée.
- `500 InternalServerError` peut survenir si une fonctionnalité requise par le préréglage n'est pas disponible sur votre compte.
- Une fois cloné, appelez [Récupérer le schéma d'entrée d'une configuration](/verifik-fr/smart-reports/retrieve-configuration-input-schema) avec `batchConfiguration._id` avant de soumettre des lignes, ou utilisez l'outil MCP `smart_report_clone_preset`.

### Voir aussi

- [Lister les préréglages de rapport](/verifik-fr/smart-reports/list-report-presets)
- [Récupérer le schéma d'entrée d'une configuration](/verifik-fr/smart-reports/retrieve-configuration-input-schema)
- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
