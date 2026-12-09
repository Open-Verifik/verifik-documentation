# Adicionar linhas a um Smart Batch

> Adicione novas linhas de entrada a um Smart Batch existente com valores sequenciais de rowIndex atribuídos pelo servidor.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/append-smart-batch-rows/
Adicione novas linhas de entrada a um `SmartBatch` existente sem sobrescrever as linhas atuais nem os resultados armazenados. Tanto linhas encapsuladas (`{ rowIndex?, inputData }`) quanto linhas planas (`{ rowIndex?, ...inputFields }`) são aceitas, e o servidor atribui índices de linha sequenciais a partir de `maxExisting + 1`.

A adição de linhas é proibida enquanto o lote estiver em `"processing"` (`400 batch_append_not_allowed_while_processing`). Se o lote estava anteriormente em `"completed"` ou `"failed"`, adicionar linhas redefine `status` para `"pending"` e limpa `completedAt` para que as novas linhas possam ser executadas.

### Endpoint

```text
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

Este endpoint também é acessível pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-batches/{id}/rows/append` usando seu próprio `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                      |
| --------------- | ---------------------- | ---------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato do payload da requisição.              |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome | Tipo   | Obrigatório | Descrição |
| ---- | ------ | ----------- | --------- |
| `id` | string | Sim         | ObjectId do `SmartBatch` ao qual adicionar linhas. |

### Corpo

| Nome   | Tipo     | Obrigatório | Descrição |
| ------ | -------- | ----------- | --------- |
| `rows` | object[] | Sim         | Array não vazio (`min 1`) de linhas de entrada encapsuladas (`{ rowIndex?, inputData }`) ou planas (`{ rowIndex?, ...inputFields }`). O servidor atribui `rowIndex = maxExisting + 1` sequencial. |

Chaves desconhecidas no corpo ou arrays `rows` vazios são rejeitados pela validação Joi com `409 MissingParameter`.

### Requisição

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

### Resposta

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

- Adicionar linhas não executa verificações nem consome créditos; inicie o lote em seguida com [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch).
- Qualquer `rowIndex` fornecido pelo cliente é ignorado em favor da numeração sequencial atribuída pelo servidor a partir de `maxExisting + 1`.
- Se o lote estava em `"completed"` ou `"failed"`, seu `status` é redefinido para `"pending"` e `completedAt` é limpo.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch)
- [Atualizar um Smart Batch](/verifik-pt/smart-reports/update-a-smart-batch)
