# Tentar novamente etapas da linha do Smart Batch

> Reexecute sequências de etapas específicas em uma única linha do Smart Batch preservando os resultados de todas as outras etapas.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retry-batch-row-steps/
Limpe e reenfileire apenas `sequences` específicas em uma única linha (`rowIndex`) de um `SmartBatch`, mantendo intactas a saída armazenada de todas as outras etapas e todas as outras linhas. Tanto `rowIndex` quanto `sequences` são obrigatórios.

O servidor rejeita a requisição com `409 Conflict` se o lote, a linha de destino, a execução `FeatureRunner` subjacente ou o item da execução estiver sendo processado no momento (`batch_is_processing`, `row_is_processing`, `run_is_processing`, `item_is_processing`).

### Endpoint

```text
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

Este endpoint também é acessível pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-batches/{id}/retry-steps` usando seu próprio `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                      |
| --------------- | ---------------------- | ---------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato do payload da requisição.              |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome | Tipo   | Obrigatório | Descrição |
| ---- | ------ | ----------- | --------- |
| `id` | string | Sim         | ObjectId do `SmartBatch`. |

### Corpo

| Nome        | Tipo      | Obrigatório | Descrição |
| ----------- | --------- | ----------- | --------- |
| `rowIndex`  | integer   | Sim         | Índice baseado em `0` (`>= 0`) da linha a ser tentada novamente de forma parcial. |
| `sequences` | integer[] | Sim         | Números de sequência de etapas (`>= 0`, mínimo de `1`, máximo de `200` itens) a limpar e reexecutar nessa linha. |

Chaves desconhecidas no corpo ou campos obrigatórios ausentes são rejeitados pela validação Joi com `409 MissingParameter`.

### Requisição

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-batches/${batchId}/retry-steps`,
    {
      rowIndex: 2,
      sequences: [2, 3],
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
    "rowIndex" => 2,
    "sequences" => [2, 3],
];

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/retry-steps");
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
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/retry-steps"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "rowIndex": 2,
    "sequences": [2, 3],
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
		"rowIndex":  2,
		"sequences": []int{2, 3},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-batches/"+batchID+"/retry-steps", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/retry-steps" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "rowIndex": 2,
    "sequences": [2, 3]
  }'
```

### Resposta

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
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

#### 404 (Lote)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 404 (Linha)

```json
{
  "message": "row_not_found",
  "code": "NotFound"
}
```

#### 409 (Em processamento)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"sequences\" must contain at least 1 items",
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

- Os `results` e `errors` armazenados são limpos apenas para as `sequences` especificadas em `rowIndex`; os resultados de todas as outras sequências de etapas permanecem intactos.
- Os motivos possíveis de `409 Conflict` são `batch_is_processing`, `row_is_processing`, `run_is_processing` e `item_is_processing`.
- Passar referências de sequência de etapas inválidas ou vazias retorna `400 BadRequest` (`retry_steps_invalid`).
- Para tentar novamente linhas inteiras com falha ou parciais em todo o lote, use [Tentar novamente linhas com falha do Smart Batch](/verifik-pt/smart-reports/retry-failed-batch-rows).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Tentar novamente linhas com falha do Smart Batch](/verifik-pt/smart-reports/retry-failed-batch-rows)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)
