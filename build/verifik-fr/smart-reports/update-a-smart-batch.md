# Mettre à jour un Smart Batch

> Mettre à jour le nom, le statut, l'exécuteur ou les lignes d'un Smart Batch avec recalcul automatique des statistiques de lignes.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/update-a-smart-batch/
Mettez à jour des champs d'un `SmartBatch` existant détenu par le client authentifié. Vous pouvez modifier `name`, `status`, `executor` ou remplacer `rows`. Lorsque `rows` est fourni, le serveur recalcule `totalRows`, `completedRows`, `failedRows` et `partialRows`, et synchronise les instantanés de lignes externes.

Utilisez le point de terminaison dédié [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch) pour faire passer un lot à `"paused"`. La modification de `executor` ne prend effet que lorsque le lot est actuellement au statut `"draft"`, `"pending"` ou `"cancelled"`.

### Point de terminaison

```text
PUT https://api.verifik.co/v2/smart-batches/{id}
```

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-batches/{id}` avec votre propre en-tête `Authorization: Bearer `. L'exécution partagée x402 est bloquée avec `403 Forbidden`.

### En-têtes

| Nom             | Valeur                 | Description                               |
| --------------- | ---------------------- | ----------------------------------------- |
| `Content-Type`  | `application/json`     | Format de la charge utile de la requête.  |
| `Authorization` | `Bearer ` | JWT lié au client (`authUser.clientId`).  |

### Paramètres

| Nom  | Type   | Requis | Description |
| ---- | ------ | ------ | ----------- |
| `id` | string | Oui    | ObjectId `SmartBatch` à mettre à jour. |

### Corps de la requête

| Nom        | Type     | Requis | Description |
| ---------- | -------- | ------ | ----------- |
| `name`     | string   | Non    | Nom affiché mis à jour du lot. `150` caractères maximum. |
| `status`   | string   | Non    | Valeurs autorisées : `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"` ou `"cancelled"`. Utilisez `POST /v2/smart-batches/{id}/pause` pour `"paused"`. |
| `executor` | string   | Non    | Valeurs autorisées : `"queue"`, `"featureRunner"` ou `"browser"`. Ne prend effet que si le statut actuel du lot est `"draft"`, `"pending"` ou `"cancelled"`. |
| `rows`     | object[] | Non    | Liste de lignes de remplacement. Le format encapsulé requiert `rowIndex` et `inputData` et accepte facultativement `status`, `results`, `errors` et `processedAt` ; les lignes plates sont normalisées automatiquement. |

Les clés de corps inconnues sont rejetées par la validation Joi avec `409 MissingParameter`.

### Requête

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.put(
    `https://api.verifik.co/v2/smart-batches/${batchId}`,
    {
      name: "Colombia Onboarding — Updated",
      executor: "queue",
      rows: [
        {
          rowIndex: 0,
          inputData: {
            documentType: "CC",
            documentNumber: "1032386359",
          },
          status: "pending",
        },
      ],
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(data);
};

run();
```

#### PHP

```php
<?php
$batchId = "6801a2b3c4d5e6f7a8b9c0d3";
$payload = [
    "name" => "Colombia Onboarding — Updated",
    "executor" => "queue",
    "rows" => [
        [
            "rowIndex" => 0,
            "inputData" => [
                "documentType" => "CC",
                "documentNumber" => "1032386359",
            ],
            "status" => "pending",
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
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
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia Onboarding — Updated",
    "executor": "queue",
    "rows": [
        {
            "rowIndex": 0,
            "inputData": {
                "documentType": "CC",
                "documentNumber": "1032386359",
            },
            "status": "pending",
        }
    ],
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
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
	batchID := "6801a2b3c4d5e6f7a8b9c0d3"
	body, _ := json.Marshal(map[string]interface{}{
		"name":     "Colombia Onboarding — Updated",
		"executor": "queue",
		"rows": []map[string]interface{}{
			{
				"rowIndex": 0,
				"inputData": map[string]string{
					"documentType":   "CC",
					"documentNumber": "1032386359",
				},
				"status": "pending",
			},
		},
	})

	req, _ := http.NewRequest("PUT", "https://api.verifik.co/v2/smart-batches/"+batchID, bytes.NewReader(body))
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
curl -X PUT "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia Onboarding — Updated",
    "executor": "queue",
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending"
      }
    ]
  }'
```

### Réponse

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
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

- `"paused"` n'est pas accepté dans `PUT /v2/smart-batches/{id}` ; appelez plutôt [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch).
- La mise à jour de `executor` est ignorée sauf si le lot est actuellement au statut `"draft"`, `"pending"` ou `"cancelled"`.
- Pour ajouter de nouvelles lignes à un lot existant sans remplacer les lignes actuelles, utilisez [Ajouter des lignes à un Smart Batch](/verifik-fr/smart-reports/append-smart-batch-rows).

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Ajouter des lignes à un Smart Batch](/verifik-fr/smart-reports/append-smart-batch-rows)
- [Mettre en pause un Smart Batch](/verifik-fr/smart-reports/pause-a-smart-batch)
