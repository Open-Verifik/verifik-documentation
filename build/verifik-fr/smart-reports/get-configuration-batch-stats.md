# Obtenir les statistiques de lots d'une configuration

> Récupérer les nombres agrégés de lots, les totaux d'achèvement des lignes et la répartition par statut pour une BatchConfiguration.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/get-configuration-batch-stats/
Récupérez les statistiques agrégées d'exécution sur l'ensemble des enregistrements `SmartBatch` appartenant à une `BatchConfiguration` spécifique sur le compte client authentifié. La réponse renvoie le nombre total de lots, les totaux d'achèvement des lignes ainsi qu'une répartition par statut sur `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"` et `"cancelled"`.

La consultation des statistiques de configuration n'exécute aucune vérification et ne consomme pas de crédits.

### Point de terminaison

```text
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-batches/stats/{configId}` avec votre propre en-tête `Authorization: Bearer `. L'exécution partagée x402 est bloquée avec `403 Forbidden`.

### En-têtes

| Nom             | Valeur                 | Description                               |
| --------------- | ---------------------- | ----------------------------------------- |
| `Content-Type`  | `application/json`     | Format de la charge utile de la requête.  |
| `Authorization` | `Bearer ` | JWT lié au client (`authUser.clientId`).  |

### Paramètres

| Nom        | Type   | Requis | Description |
| ---------- | ------ | ------ | ----------- |
| `configId` | string | Oui    | ObjectId `BatchConfiguration` pour lequel agréger les statistiques des lots. |

### Requête

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const configId = "6801a2b3c4d5e6f7a8b9c0d4";

  const { data } = await axios.get(`https://api.verifik.co/v2/smart-batches/stats/${configId}`, {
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
$configId = "6801a2b3c4d5e6f7a8b9c0d4";

$ch = curl_init("https://api.verifik.co/v2/smart-batches/stats/" . $configId);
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

config_id = "6801a2b3c4d5e6f7a8b9c0d4"
url = f"https://api.verifik.co/v2/smart-batches/stats/{config_id}"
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
	configID := "6801a2b3c4d5e6f7a8b9c0d4"

	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-batches/stats/"+configID, nil)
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
curl -X GET "https://api.verifik.co/v2/smart-batches/stats/6801a2b3c4d5e6f7a8b9c0d4" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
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

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"configId\" is required",
  "code": "MissingParameter"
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

- Les statistiques sont limitées au client authentifié (`clientId` de votre JWT).
- `pendingRows` est calculé selon `totalRows - completedRows - failedRows - partialRows`.
- Pour inspecter individuellement les lots appartenant à cette configuration, passez `batchConfiguration` à [Lister les Smart Batches](/verifik-fr/smart-reports/list-smart-batches).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Lister les Smart Batches](/verifik-fr/smart-reports/list-smart-batches)
- [Obtenir la progression d'un Smart Batch](/verifik-fr/smart-reports/get-smart-batch-progress)
