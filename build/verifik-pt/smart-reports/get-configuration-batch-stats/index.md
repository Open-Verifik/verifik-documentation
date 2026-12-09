# Obter estatísticas de lotes da configuração

> Obtenha contagens agregadas de lotes, totais de conclusão de linhas e detalhamento por status para uma BatchConfiguration.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/get-configuration-batch-stats/
Obtenha estatísticas agregadas de execução entre todos os registros `SmartBatch` pertencentes a uma `BatchConfiguration` específica na conta de cliente autenticada. A resposta retorna contagens de lotes, totais de conclusão de linhas e um detalhamento por status entre `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"` e `"cancelled"`.

Ler as estatísticas da configuração não executa verificações e não consome créditos.

### Endpoint

```text
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

Este endpoint também é acessível pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-batches/stats/{configId}` usando seu próprio `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                      |
| --------------- | ---------------------- | ---------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato do payload da requisição.              |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome       | Tipo   | Obrigatório | Descrição |
| ---------- | ------ | ----------- | --------- |
| `configId` | string | Sim         | ObjectId da `BatchConfiguration` para a qual agregar as estatísticas de lotes. |

### Requisição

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

### Resposta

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

### Notas

- As estatísticas são restritas ao cliente autenticado (`clientId` no seu JWT).
- `pendingRows` é calculado como `totalRows - completedRows - failedRows - partialRows`.
- Para inspecionar lotes individuais pertencentes a esta configuração, passe `batchConfiguration` para [Listar Smart Batches](/verifik-pt/smart-reports/list-smart-batches).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Listar Smart Batches](/verifik-pt/smart-reports/list-smart-batches)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)
