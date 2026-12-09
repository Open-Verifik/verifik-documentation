# Buscar una Persona por Nombre

> Encuentra registros de personas por nombre y fecha de nacimiento opcional (metadatos Mongo, no búsqueda facial 1:N)

> Canonical docs: https://docs.verifik.co/verifik-es/resources/lookup-a-person/
### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

Encuentra personas ya guardadas para tu cliente por **nombre** (requerido) y **fecha de nacimiento** opcional. Úsalo cuando crear devuelve `412 person_already_set`, o antes de enrolar, para obtener el **`_id` de la persona** y los **`code`** de colección sin una búsqueda facial 1:N.

Esto es una consulta de **metadatos en Mongo**, no un match de rostro. Los dígitos en `name` se eliminan igual que en create (`"Maria 123"` queda `"Maria"`). La coincidencia es **contains** e insensible a mayúsculas (`Maria` encuentra `Maria Perez Gonzalez`). Usa al menos 3 caracteres.

Usa `collections[].code` (UUID de 36 caracteres) como `collection_id` en la búsqueda facial. No envíes el `_id` Mongo de la colección.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| `name` | string | Sí | Nombre parcial o completo (mínimo 3 caracteres después de quitar dígitos). Contains, sin distinguir mayúsculas. |
| `date_of_birth` | string | No | `YYYY-MM-DD`. Si se envía, filtra ese día. |
| `page` | number | No | Página (por defecto: `1`). |
| `limit` | number | No | Tamaño de página (por defecto: `20`, máximo: `100`). |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    name: "Maria Perez",
    date_of_birth: "1994-02-07",
    page: "1",
    limit: "20",
  });

  const res = await fetch(`https://api.verifik.co/v2/face-recognition/persons/lookup?${params}`, {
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
$query = http_build_query([
    "name" => "Maria Perez",
    "date_of_birth" => "1994-02-07",
    "page" => 1,
    "limit" => 20,
]);
$ch = curl_init("https://api.verifik.co/v2/face-recognition/persons/lookup?" . $query);
curl_setopt($ch, CURLOPT_HTTPGET, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/face-recognition/persons/lookup"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
params = {"name": "Maria Perez", "date_of_birth": "1994-02-07", "page": 1, "limit": 20}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "io"
    "net/http"
    "os"
)

func main() {
    url := "https://api.verifik.co/v2/face-recognition/persons/lookup?name=Maria%20Perez&date_of_birth=1994-02-07&page=1&limit=20"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
    res, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer res.Body.Close()
    body, _ := io.ReadAll(res.Body)
    fmt.Println(string(body))
}
```

### Response

#### 200

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

Un nombre desconocido devuelve `200` con `"data": []` y `"total": 0`. No es un 404.

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

o `"message": "name_too_short"` cuando el nombre tiene menos de 3 caracteres después de quitar dígitos.

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Notas

- Prefiere este helper (o el objeto `data` de `412 person_already_set`) sobre una búsqueda 1:N cuando conoces parte del nombre y, opcionalmente, la fecha de nacimiento. Ambos incluyen `thumbnails` para mostrar la cara enrolada junto a la captura nueva.
- Un solo nombre de pila basta (`name=Maria`). Agrega `date_of_birth` si muchas personas comparten ese nombre.
- La unicidad de `POST /v2/face-recognition/persons` también es **nombre + fecha de nacimiento** en una colección, no similitud facial.
- `collections[].code` es el valor que la búsqueda facial espera como `collection_id`.
