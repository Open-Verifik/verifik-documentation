# Lister les Smart Batches

> Lister les Smart Batches du client authentifié avec filtrage, recherche, tri et pagination facultative.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/list-smart-batches/
Listez les enregistrements `SmartBatch` appartenant au compte client authentifié. Par défaut, les résultats sont triés du plus récent au plus ancien (`-createdAt`) et excluent le tableau `rows` sauf si vous passez explicitement `includeRows=true`, ce qui garde les réponses de liste compactes.

Envoyez `page` pour activer la sortie paginée avec les métadonnées `total`, `limit`, `page` et `pages`. Omettez `page` pour recevoir `{ data }` contenant le tableau des lots correspondants sans champs de pagination. Le listage des lots n'exécute aucune vérification et ne consomme pas de crédits.

### Point de terminaison

```text
GET https://api.verifik.co/v2/smart-batches
```

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-batches` avec votre propre en-tête `Authorization: Bearer `. L'exécution partagée x402 est bloquée avec `403 Forbidden`.

### En-têtes

| Nom             | Valeur                 | Description                               |
| --------------- | ---------------------- | ----------------------------------------- |
| `Content-Type`  | `application/json`     | Format de la charge utile de la requête.  |
| `Authorization` | `Bearer ` | JWT lié au client (`authUser.clientId`).  |

### Paramètres

| Nom                  | Type    | Requis | Description |
| -------------------- | ------- | ------ | ----------- |
| `batchConfiguration` | string  | Non    | Filtrer les lots par ObjectId `BatchConfiguration`. |
| `status`             | string  | Non    | Filtrer par statut de lot : `"draft"`, `"pending"`, `"processing"`, `"paused"`, `"completed"`, `"failed"` ou `"cancelled"`. |
| `page`               | number  | Non    | Numéro de page (`>= 1`). Active la pagination et ajoute `total`, `limit`, `page` et `pages` à la réponse. |
| `limit`              | number  | Non    | Nombre maximal d'éléments par réponse (`1` à `200`). |
| `perPage`            | number  | Non    | Taille de page (`1` à `200`) lorsque `page` est défini. `20` par défaut. |
| `includeRows`        | boolean | Non    | Définissez `true` pour inclure `rows` sur chaque lot renvoyé. Lorsqu'il est omis ou vaut `false`, `rows` est exclu. |
| `search`             | string  | Non    | Recherche par expression régulière insensible à la casse sur le champ `name` du lot. |
| `sort`               | string  | Non    | Champ et sens de tri. `"-createdAt"` par défaut. |
| `sortBy`             | string  | Non    | Nom du champ de tri lorsqu'il est associé à `sortOrder`. |
| `sortOrder`          | string  | Non    | Sens de tri pour `sortBy` : `"asc"` ou `"desc"`. |

Les paramètres de requête inconnus sont rejetés par la validation Joi avec `409 MissingParameter`.

### Requête

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const { data } = await axios.get("https://api.verifik.co/v2/smart-batches", {
    params: {
      status: "processing",
      page: 1,
      perPage: 20,
      search: "Colombia",
      sort: "-createdAt",
    },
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
$query = http_build_query([
    "status" => "processing",
    "page" => 1,
    "perPage" => 20,
    "search" => "Colombia",
    "sort" => "-createdAt",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-batches?" . $query);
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

url = "https://api.verifik.co/v2/smart-batches"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "status": "processing",
    "page": 1,
    "perPage": 20,
    "search": "Colombia",
    "sort": "-createdAt",
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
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
	params := url.Values{}
	params.Set("status", "processing")
	params.Set("page", "1")
	params.Set("perPage", "20")
	params.Set("search", "Colombia")
	params.Set("sort", "-createdAt")

	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-batches?"+params.Encode(), nil)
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
curl -X GET "https://api.verifik.co/v2/smart-batches?status=processing&page=1&perPage=20&search=Colombia&sort=-createdAt" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Réponse

#### 200 OK (Avec pagination)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (Sans pagination)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, paused, completed, failed, cancelled]",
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

- Les résultats sont limités au client authentifié (`clientId` de votre JWT).
- Laisser `includeRows` omis ou à `false` garde les réponses de liste légères ; récupérez l'ensemble des `rows` d'un lot via [Récupérer un Smart Batch](/verifik-fr/smart-reports/retrieve-a-smart-batch).
- Les valeurs de requête invalides ou les clés de requête inconnues échouent à la validation Joi avec `409 MissingParameter`.
- Lorsque `page` est fourni (`>= 1`), `perPage` vaut `20` par défaut et accepte de `1` à `200`.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Créer un Smart Batch](/verifik-fr/smart-reports/create-a-smart-batch)
- [Récupérer un Smart Batch](/verifik-fr/smart-reports/retrieve-a-smart-batch)
