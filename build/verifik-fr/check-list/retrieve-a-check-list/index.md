# Lire une checklist

> Lire une Check List par id sur votre compte client

> Canonical docs: https://docs.verifik.co/verifik-fr/check-list/retrieve-a-check-list/
Chargez une Check List par id. La liste doit appartenir au client du JWT. Un ObjectId invalide, une liste absente ou une liste appartenant à un autre client renvoie `404`.

Cet appel n’exécute pas de consultations et ne consomme pas de crédits. Utilisez `featureCodes` du document pour appeler chaque API catalogue vous-même.

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

Renvoie la liste enregistrée : `name`, `countries`, `domains`, `featureCodes` et `status`. Utilisez ces codes avec les URL SmartCheck / catalogue correspondantes. Il n’y a pas d’action d’exécution de checklist sur ce chemin.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

Le jeton doit être un **JWT client**. Un jeton sans `clientId` renvoie `403`.

### Parameters

| Name | Type   | Required | Description                          |
| ---- | ------ | -------- | ------------------------------------ |
| `id` | string | Yes      | ObjectId Check List issu de la création ou de la liste. |

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const id = "6aa224c87034a338385c28c0";
    const res = await fetch(`https://api.verifik.co/v2/check-lists/${id}`, {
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
$id = "6aa224c87034a338385c28c0";
$ch = curl_init("https://api.verifik.co/v2/check-lists/" . $id);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
echo curl_exec($ch);
```

#### Python

```python
import os, requests

check_list_id = "6aa224c87034a338385c28c0"
url = f"https://api.verifik.co/v2/check-lists/{check_list_id}"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
r = requests.get(url, headers=headers)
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
    id := "6aa224c87034a338385c28c0"
    req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/check-lists/"+id, nil)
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

#### 200

```json
{
    "data": {
        "_id": "6aa224c87034a338385c28c0",
        "client": "507f1f77bcf86cd799439013",
        "name": "KYC Colombia",
        "countries": ["Colombia", "Chile"],
        "domains": ["people", "vehicles"],
        "featureCodes": ["co-cedula", "cl-rut"],
        "status": "draft",
        "createdAt": "2026-09-10T03:32:00.000Z",
        "updatedAt": "2026-09-10T03:33:00.000Z"
    }
}
```

#### 403

```json
{
    "message": "Client context required",
    "code": "Forbidden"
}
```

#### 404

```json
{
    "message": "check_list_not_found",
    "code": "check_list_not_found"
}
```

### Notes

- Les ObjectId invalides et les listes d’autres clients renvoient tous les deux `404` (`check_list_not_found`).
- La réponse n’inclut pas d’URL de reprise hébergée ni d’URL de lot. Check List stocke uniquement le mélange.
- Pour modifier les champs, utilisez [Mettre à jour une checklist](/verifik-fr/check-list/update-a-check-list). Pour la retirer, utilisez [Supprimer une checklist](/verifik-fr/check-list/delete-a-check-list).
- Exécuter un code de `featureCodes` est un appel catalogue normal et consomme des crédits à cet endroit.
