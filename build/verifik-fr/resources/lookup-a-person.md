# Rechercher une personne par nom

> Trouver des fiches personne par nom et date de naissance optionnelle (métadonnées Mongo, pas une recherche faciale 1:N)

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/lookup-a-person/
### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

Recherche les personnes déjà enregistrées pour votre client par **nom** (obligatoire) et **date de naissance** optionnelle. Utilisez cet endpoint lorsque la création renvoie `412 person_already_set`, ou avant l’enrôlement, pour obtenir le **`_id` de la personne** et les **`code`** de collection sans lancer une recherche faciale 1:N.

Il s’agit d’une recherche de **métadonnées Mongo**, pas d’un match facial. Les chiffres dans `name` sont retirés comme à la création (`"Maria 123"` devient `"Maria"`). La correspondance est un **contains** insensible à la casse (`Maria` trouve `Maria Perez Gonzalez`). Utilisez au moins 3 caractères.

Utilisez `collections[].code` (UUID de 36 caractères) comme `collection_id` pour la recherche faciale. N’envoyez pas le `_id` Mongo de la collection.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Params

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | Yes | Nom partiel ou complet (minimum 3 caractères après suppression des chiffres). Contains, insensible à la casse. |
| `date_of_birth` | string | No | `YYYY-MM-DD`. Si présent, restreint à ce jour. |
| `page` | number | No | Numéro de page (défaut : `1`). |
| `limit` | number | No | Taille de page (défaut : `20`, max : `100`). |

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

Un nom inconnu renvoie `200` avec `"data": []` et `"total": 0`. Ce n’est pas un 404.

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

ou `"message": "name_too_short"` lorsque le nom a moins de 3 caractères après suppression des chiffres.

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Notes

- Préférez ce helper (ou l’objet `data` de `412 person_already_set`) à une recherche 1:N lorsque vous connaissez une partie du nom et, éventuellement, la date de naissance. Les deux incluent `thumbnails` pour afficher le visage enrôlé à côté d’une nouvelle capture.
- Un prénom seul suffit (`name=Maria`). Ajoutez `date_of_birth` si beaucoup de personnes partagent ce prénom.
- L’unicité de `POST /v2/face-recognition/persons` est aussi **nom + date de naissance** dans une collection, pas la similarité faciale.
- `collections[].code` est la valeur que la recherche faciale attend comme `collection_id`.
