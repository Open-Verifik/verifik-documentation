# Pausar um Smart Batch

> Pause um Smart Batch ativo ou enfileirado sem descartar os resultados das linhas concluídas.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/pause-a-smart-batch/
Pause um `SmartBatch` ativo (e qualquer execução `FeatureRunner` anexada) sem perder os resultados já gravados para as linhas concluídas. Os workers param de reivindicar as linhas restantes até que você retome o lote.

Lotes de fila e navegador devem estar no status `"processing"` ou `"pending"` (`400 batch_not_pausable` caso contrário). Lotes apoiados por uma execução `FeatureRunner` exigem que a execução esteja no status `"queued"` ou `"processing"` (`400 run_not_pausable` caso contrário). Pausar não consome créditos.

### Endpoint

```text
POST https://api.verifik.co/v2/smart-batches/{id}/pause
```

Este endpoint também é acessível pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-batches/{id}/pause` usando seu próprio `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                      |
| --------------- | ---------------------- | ---------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato do payload da requisição.              |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome | Tipo   | Obrigatório | Descrição |
| ---- | ------ | ----------- | --------- |
| `id` | string | Sim         | ObjectId do `SmartBatch` a pausar. |

### Requisição

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-batches/${batchId}/pause`,
    {},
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

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/pause");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, "{}");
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
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/pause"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

response = requests.post(url, json={}, headers=headers)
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

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-batches/"+batchID+"/pause", bytes.NewReader([]byte("{}")))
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
curl -X POST "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/pause" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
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
    "status": "paused",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:14:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_pausable",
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
  "message": "\"id\" is required",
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

- Para pausar um lote programaticamente, sempre use este endpoint em vez de `PUT /v2/smart-batches/{id}` (que não aceita `"paused"`).
- Um lote apoiado por `FeatureRunner` retorna `400 BadRequest` com `run_not_pausable` se sua execução não estiver no status `"queued"` ou `"processing"`.
- Continue a execução mais tarde usando [Retomar um Smart Batch](/verifik-pt/smart-reports/resume-a-smart-batch), ou encerre permanentemente com [Cancelar um Smart Batch](/verifik-pt/smart-reports/cancel-a-smart-batch).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Retomar um Smart Batch](/verifik-pt/smart-reports/resume-a-smart-batch)
- [Cancelar um Smart Batch](/verifik-pt/smart-reports/cancel-a-smart-batch)
