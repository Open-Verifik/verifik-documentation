# Listar checklists

> Liste as Check Lists guardadas na sua conta de cliente, as mais recentes primeiro

> Canonical docs: https://docs.verifik.co/verifik-pt/check-list/list-all-check-lists/
Liste as Check Lists guardadas no cliente autenticado. Os resultados pertencem a esse cliente e são ordenados por `updatedAt` descendente (as mais recentes primeiro). Esta chamada não executa consultas e não gasta créditos.

Use `search` (ou `text`) para filtrar por nome. Envie `page` quando quiser metadados de paginação. Omita `page` para receber o array correspondente em `data` sem os campos `total` / `pages`.

### Endpoint

```
GET https://api.verifik.co/v2/check-lists
```

Devolve as listas guardadas do cliente. Cada item inclui `name`, `countries`, `domains`, `featureCodes` e `status`. Quando `page` está presente, a resposta também inclui `total`, `limit`, `page` e `pages`.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

O token deve ser um **JWT de cliente**. Um token sem `clientId` devolve `403`.

### Parameters

| Name      | Type    | Required | Description                                                                 |
| --------- | ------- | -------- | --------------------------------------------------------------------------- |
| `page`    | integer | No       | Quando enviado, a API pagina e devolve `total`, `limit`, `page` e `pages`. Omita-o para receber só o array correspondente. |
| `perPage` | integer | No       | Tamanho da página. Alias de `limit`. Aplica-se mesmo quando `page` é omitido. |
| `limit`   | integer | No       | Tamanho da página. Alias de `perPage`.                                      |
| `search`  | string  | No       | Filtro de nome sem distinguir maiúsculas.                                   |
| `text`    | string  | No       | Alias de `search`.                                                          |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const res = await fetch("https://api.verifik.co/v2/check-lists?page=1&perPage=20&search=Colombia", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
        },
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/check-lists?page=1&perPage=20&search=Colombia");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/check-lists"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
params = {"page": 1, "perPage": 20, "search": "Colombia"}
r = requests.get(url, params=params, headers=headers)
print(r.json())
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
    req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/check-lists?page=1&perPage=20&search=Colombia", nil)
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    var out map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&out)
    fmt.Println(out)
}
```

### Response

#### 200 with page

```json
{
    "data": [
        {
            "_id": "6aa224c87034a338385c28c0",
            "client": "507f1f77bcf86cd799439013",
            "name": "KYC Colombia",
            "countries": ["Colombia", "Chile"],
            "domains": ["people"],
            "featureCodes": ["co-cedula"],
            "status": "draft",
            "createdAt": "2026-09-10T03:32:00.000Z",
            "updatedAt": "2026-09-10T03:33:00.000Z"
        }
    ],
    "total": 1,
    "limit": 20,
    "page": 1,
    "pages": 1
}
```

#### 200 without page

```json
{
    "data": [
        {
            "_id": "6aa224c87034a338385c28c0",
            "client": "507f1f77bcf86cd799439013",
            "name": "KYC Colombia",
            "countries": ["Colombia", "Chile"],
            "domains": ["people"],
            "featureCodes": ["co-cedula"],
            "status": "draft",
            "createdAt": "2026-09-10T03:32:00.000Z",
            "updatedAt": "2026-09-10T03:33:00.000Z"
        }
    ]
}
```

#### 403

```json
{
    "message": "Client context required",
    "code": "Forbidden"
}
```

### Notes

- As listas pertencem ao cliente do JWT. Você não pode ler as listas de outro cliente.
- A ordenação é sempre pelo `updatedAt` mais recente primeiro.
- `search` e `text` fazem o mesmo filtro de nome sem distinguir maiúsculas.
- `perPage` e `limit` são aliases. Se você enviar `limit` sem `page`, o array ainda é limitado.
- Este endpoint não gasta créditos e não executa os serviços guardados.
- Percurso de produto: [Check List](/verifik-pt/check-list). Criar: [Criar uma checklist](/verifik-pt/check-list/create-a-check-list).
