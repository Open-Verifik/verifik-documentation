# Agregar filas a un Smart Batch

> Agrega nuevas filas de entrada a un Smart Batch existente con valores rowIndex secuenciales asignados por el servidor.

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/append-smart-batch-rows/
Agrega nuevas filas de entrada a un `SmartBatch` existente sin sobrescribir las filas existentes ni los resultados almacenados. Se aceptan tanto filas envueltas (`{ rowIndex?, inputData }`) como filas planas (`{ rowIndex?, ...inputFields }`), y el servidor asigna índices de fila secuenciales a partir de `maxExisting + 1`.

Agregar filas está prohibido mientras el lote está en `"processing"` (`400 batch_append_not_allowed_while_processing`). Si el lote estaba previamente en `"completed"` o `"failed"`, agregar filas restablece `status` a `"pending"` y borra `completedAt` para que las nuevas filas puedan ejecutarse.

### Endpoint

```text
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

Este endpoint también es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/smart-batches/{id}/rows/append` usando tu propio encabezado `Authorization: Bearer ` por cliente. La ejecución compartida x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre          | Valor                  | Descripción                                         |
| --------------- | ---------------------- | --------------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato de carga útil de la solicitud.              |
| `Authorization` | `Bearer ` | JWT delimitado al cliente (`authUser.clientId`).    |

### Parámetros

| Nombre | Tipo   | Requerido | Descripción                                        |
| ------ | ------ | --------- | -------------------------------------------------- |
| `id`   | string | Sí        | ObjectId de `SmartBatch` al que agregar filas.     |

### Cuerpo

| Nombre | Tipo     | Requerido | Descripción |
| ------ | -------- | --------- | ----------- |
| `rows` | object[] | Sí        | Arreglo no vacío (`min 1`) de filas de entrada envueltas (`{ rowIndex?, inputData }`) o planas (`{ rowIndex?, ...inputFields }`). El servidor asigna secuencialmente `rowIndex = maxExisting + 1`. |

Las claves desconocidas en el cuerpo o los arreglos `rows` vacíos son rechazados por la validación Joi con `409 MissingParameter`.

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-batches/${batchId}/rows/append`,
    {
      rows: [
        {
          inputData: {
            documentType: "CC",
            documentNumber: "1020304050",
          },
        },
        {
          documentType: "CC",
          documentNumber: "1098765432",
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
    "rows" => [
        [
            "inputData" => [
                "documentType" => "CC",
                "documentNumber" => "1020304050",
            ],
        ],
        [
            "documentType" => "CC",
            "documentNumber" => "1098765432",
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/rows/append");
curl_setopt($ch, CURLOPT_POST, true);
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
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/rows/append"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "rows": [
        {
            "inputData": {
                "documentType": "CC",
                "documentNumber": "1020304050",
            }
        },
        {
            "documentType": "CC",
            "documentNumber": "1098765432",
        },
    ]
}

response = requests.post(url, json=payload, headers=headers)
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
		"rows": []map[string]interface{}{
			{
				"inputData": map[string]string{
					"documentType":   "CC",
					"documentNumber": "1020304050",
				},
			},
			{
				"documentType":   "CC",
				"documentNumber": "1098765432",
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-batches/"+batchID+"/rows/append", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/rows/append" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "rows": [
      {
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        }
      },
      {
        "documentType": "CC",
        "documentNumber": "1098765432"
      }
    ]
  }'
```

### Respuesta

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — November",
    "status": "pending",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
  "code": "BadRequest"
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
  "message": "\"rows\" must contain at least 1 items",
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

### Notas

- Agregar filas no ejecuta comprobaciones ni consume créditos; inicia el lote después con [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch).
- Cualquier `rowIndex` enviado por el cliente se ignora en favor de una numeración secuencial asignada por el servidor a partir de `maxExisting + 1`.
- Si el lote estaba en `"completed"` o `"failed"`, su `status` se restablece a `"pending"` y se borra `completedAt`.

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch)
- [Actualizar un Smart Batch](/verifik-es/smart-reports/update-a-smart-batch)
