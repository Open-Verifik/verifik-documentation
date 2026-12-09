# Listar Smart Batches

> Liste os Smart Batches do cliente autenticado com filtragem, busca, ordenação e paginação opcional.

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-smart-batches/
Liste os registros `SmartBatch` pertencentes à conta de cliente autenticada. Os resultados vêm ordenados por padrão do mais recente para o mais antigo (`-createdAt`) e excluem o array `rows`, a menos que você envie explicitamente `includeRows=true`, mantendo as respostas de listagem compactas.

Envie `page` para habilitar a saída paginada com os metadados `total`, `limit`, `page` e `pages`. Omita `page` para receber `{ data }` contendo o array de lotes correspondente sem campos de paginação. Listar lotes não executa verificações e não consome créditos.

### Endpoint

```text
GET https://api.verifik.co/v2/smart-batches
```

Este endpoint também é acessível pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-batches` usando seu próprio `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome            | Valor                  | Descrição                                      |
| --------------- | ---------------------- | ---------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato do payload da requisição.              |
| `Authorization` | `Bearer ` | JWT com escopo de cliente (`authUser.clientId`). |

### Parâmetros

| Nome                 | Tipo    | Obrigatório | Descrição |
| -------------------- | ------- | ----------- | --------- |
| `batchConfiguration` | string  | Não         | Filtra lotes pelo ObjectId da `BatchConfiguration`. |
| `status`             | string  | Não         | Filtra pelo status do lote: `"draft"`, `"pending"`, `"processing"`, `"paused"`, `"completed"`, `"failed"` ou `"cancelled"`. |
| `page`               | number  | Não         | Número da página (`>= 1`). Habilita a paginação e adiciona `total`, `limit`, `page` e `pages` à resposta. |
| `limit`              | number  | Não         | Máximo de itens por resposta (`1` a `200`). |
| `perPage`            | number  | Não         | Tamanho da página (`1` a `200`) quando `page` é definido. O padrão é `20`. |
| `includeRows`        | boolean | Não         | Defina como `true` para incluir `rows` em cada lote retornado. Quando omitido ou `false`, `rows` é excluído. |
| `search`             | string  | Não         | Busca regex sem distinção entre maiúsculas e minúsculas no campo `name` do lote. |
| `sort`               | string  | Não         | Campo e direção de ordenação. O padrão é `"-createdAt"`. |
| `sortBy`             | string  | Não         | Nome do campo de ordenação quando combinado com `sortOrder`. |
| `sortOrder`          | string  | Não         | Direção de ordenação para `sortBy`: `"asc"` ou `"desc"`. |

Parâmetros de consulta desconhecidos são rejeitados pela validação Joi com `409 MissingParameter`.

### Requisição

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

### Resposta

#### 200 OK (Com page)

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

#### 200 OK (Sem page)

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

### Notas

- Os resultados são restritos ao cliente autenticado (`clientId` no seu JWT).
- Deixar `includeRows` omitido ou `false` mantém as respostas de listagem pequenas; busque os `rows` completos de um lote usando [Obter um Smart Batch](/verifik-pt/smart-reports/retrieve-a-smart-batch).
- Valores de consulta inválidos ou chaves de consulta desconhecidas falham na validação Joi com `409 MissingParameter`.
- Quando `page` é fornecido (`>= 1`), `perPage` assume o padrão `20` e aceita de `1` a `200`.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Criar um Smart Batch](/verifik-pt/smart-reports/create-a-smart-batch)
- [Obter um Smart Batch](/verifik-pt/smart-reports/retrieve-a-smart-batch)
