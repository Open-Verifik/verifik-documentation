# Estimer le coût d'un Smart Batch

> Prévisualiser le coût en crédits par étape, le nombre de lignes en attente, le solde disponible et l'éventuel déficit avant d'exécuter un lot.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/estimate-smart-batch-cost/
Calculez une estimation préalable des crédits pour toutes les lignes non terminales restantes d'un `SmartBatch`. La réponse détaille la tarification pour chaque étape activée de la `BatchConfiguration` du lot et compare le coût prévisionnel au solde de crédits disponible sur votre compte client.

L'appel à ce point de terminaison n'effectue aucune consultation catalogue et ne consomme aucun crédit.

### Point de terminaison

```text
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-batches/{id}/estimate` avec votre propre en-tête `Authorization: Bearer `. L'exécution partagée x402 est bloquée avec `403 Forbidden`.

### En-têtes

| Nom             | Valeur                 | Description                               |
| --------------- | ---------------------- | ----------------------------------------- |
| `Content-Type`  | `application/json`     | Format de la charge utile de la requête.  |
| `Authorization` | `Bearer ` | JWT lié au client (`authUser.clientId`).  |

### Paramètres

| Nom  | Type   | Requis | Description |
| ---- | ------ | ------ | ----------- |
| `id` | string | Oui    | ObjectId `SmartBatch` à estimer. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.get(`https://api.verifik.co/v2/smart-batches/${batchId}/estimate`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
  });

  console.log(data);
};

run();
```

#### PHP

```php
<?php
$batchId = "6801a2b3c4d5e6f7a8b9c0d3";

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/estimate");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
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

batch_id = "6801a2b3c4d5e6f7a8b9c0d3"
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/estimate"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

response = requests.get(url, headers=headers)
print(response.json())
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
	batchID := "6801a2b3c4d5e6f7a8b9c0d3"

	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-batches/"+batchID+"/estimate", nil)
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
curl -X GET "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/estimate" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200 OK

```json
{
  "data": {
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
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
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

### Notes

- `itemCount` et `pendingRows` reflètent uniquement les lignes qui ne sont pas encore dans un statut terminal de ligne (`completed`, `failed` ou `partial`).
- `availableCredits` combine `credits` et `extraCredits` de votre compte client ; lorsque `sufficientCredits` vaut `false`, `shortfall` indique les crédits supplémentaires nécessaires.
- La tarification par étape utilise les tarifs `ClientFeature` enregistrés de votre compte client le cas échéant.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Démarrer un Smart Batch](/verifik-fr/smart-reports/start-a-smart-batch)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)
