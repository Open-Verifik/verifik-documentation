# Tentar novamente linhas com falha do Smart Batch

> Reenfileire linhas com falha e parciais do Smart Batch sem reexecutar ou cobrar novamente linhas concluídas.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retry-failed-batch-rows/
Reenfileire linhas no status `"failed"` ou `"partial"` em um `SmartBatch` sem afetar as linhas que já foram concluídas. Opcionalmente, envie `rowIndexes` para tentar novamente apenas um subconjunto específico de linhas; omita `rowIndexes` para tentar novamente todas as linhas `"failed"` e `"partial"` do lote.

A requisição falha com `409 Conflict` (`batch_is_processing`) se o lote estiver atualmente no status `"processing"`. Retornar `retried: 0` indica que nenhuma linha elegível com falha ou parcial correspondeu.

### Endpoint

```text
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

Este endpoint também é acessível pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-batches/{id}/retry-failed` usando seu próprio `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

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

| Nome         | Tipo      | Obrigatório | Descrição |
| ------------ | --------- | ----------- | --------- |
| `rowIndexes` | integer[] | Não         | Índices de linha específicos baseados em `0` (`>= 0`, máximo de `10000` itens) para tentar novamente. Omita para tentar novamente todas as linhas `"failed"` e `"partial"`. |

Chaves desconhecidas no corpo são rejeitadas pela validação Joi com `409 MissingParameter`.

### Requisição

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-batches/${batchId}/retry-failed`,
    {
      rowIndexes: [2, 5],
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
    "rowIndexes" => [2, 5],
];

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/retry-failed");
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
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/retry-failed"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "rowIndexes": [2, 5],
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
		"rowIndexes": []int{2, 5},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-batches/"+batchID+"/retry-failed", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/retry-failed" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "rowIndexes": [2, 5]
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
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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

#### 409 (Lote em processamento)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"rowIndexes[0]\" must be greater than or equal to 0",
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

- Envie `{}` (ou omita `rowIndexes`) para tentar novamente todas as linhas `"failed"` e `"partial"` de uma só vez.
- Quando `rowIndexes` é fornecido, linhas nos status `"completed"` ou `"pending"` são ignoradas mesmo que seus índices estejam incluídos.
- Para reexecutar apenas sequências de etapas específicas em uma única linha preservando os resultados de outras etapas, use [Tentar novamente etapas da linha do Smart Batch](/verifik-pt/smart-reports/retry-batch-row-steps).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Tentar novamente etapas da linha do Smart Batch](/verifik-pt/smart-reports/retry-batch-row-steps)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)
