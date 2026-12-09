# Mettre à jour une checklist

> Mettre à jour une Check List. Les champs omis conservent leurs valeurs actuelles

> Canonical docs: https://docs.verifik.co/verifik-fr/check-list/update-a-check-list/
Mettez à jour une Check List que vous possédez. Envoyez uniquement les champs que vous voulez changer. Les champs omis conservent leurs valeurs actuelles. Le document fusionné est ensuite revalidé, donc `name` doit toujours être présent après la fusion.

Enregistrer les changements n’exécute pas de consultations et ne consomme pas de crédits. Dans Smart-Agent, les pays sont verrouillés après la création — cette API accepte encore un nouveau tableau `countries` si vous en envoyez un.

### Endpoint

```
PUT https://api.verifik.co/v2/check-lists/{id}
```

Renvoie la liste mise à jour. Utilisez cet appel lorsque l’utilisateur ajoute ou retire des services (`featureCodes`), change le nom ou définit `status`. Les ids invalides et les listes d’autres clients renvoient `404`.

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

### Body

Tous les champs sont optionnels dans la requête. Après fusion, `name` reste obligatoire.

| Name           | Type     | Required | Description                                                                 |
| -------------- | -------- | -------- | --------------------------------------------------------------------------- |
| `name`         | string   | No       | Nom d’affichage. Espaces en trop retirés, 1–150 caractères.                 |
| `countries`    | string[] | No       | Noms de pays. Remplace la liste stockée lorsqu’il est envoyé.               |
| `domains`      | string[] | No       | `people`, `vehicles` et/ou `businesses`. Remplace la liste stockée lorsqu’il est envoyé. |
| `featureCodes` | string[] | No       | Valeurs `code` AppFeature. Remplace la liste stockée lorsqu’il est envoyé.  |
| `status`       | string   | No       | `draft` ou `active`. Libellé d’organisation uniquement.                     |

Les `featureCodes` inconnus échouent. Un service dont le pays ne correspond pas aux `countries` fusionnés échoue sauf si ce service est mondial ou si `countries` est vide.

### Request

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const id = "6aa224c87034a338385c28c0";
    const res = await fetch(`https://api.verifik.co/v2/check-lists/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
        },
        body: JSON.stringify({
            featureCodes: ["co-cedula", "cl-rut"],
            domains: ["people"],
        }),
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "featureCodes" => ["co-cedula", "cl-rut"],
    "domains" => ["people"]
]));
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
payload = {
    "featureCodes": ["co-cedula", "cl-rut"],
    "domains": ["people"],
}
r = requests.put(url, json=payload, headers=headers)
print(r.json())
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
    id := "6aa224c87034a338385c28c0"
    body, _ := json.Marshal(map[string]interface{}{
        "featureCodes": []string{"co-cedula", "cl-rut"},
        "domains":      []string{"people"},
    })
    req, _ := http.NewRequest("PUT", "https://api.verifik.co/v2/check-lists/"+id, bytes.NewReader(body))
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
        "domains": ["people"],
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

#### 409

```json
{
    "message": "\"name\" is required",
    "code": "ValidationError"
}
```

#### 409 invalid feature

```json
{
    "message": "check_list_invalid_feature",
    "code": "check_list_invalid_feature"
}
```

#### 409 country mismatch

```json
{
    "message": "check_list_feature_country_mismatch",
    "code": "check_list_feature_country_mismatch"
}
```

### Notes

- Les champs omis conservent leurs valeurs actuelles. Envoyer `featureCodes` remplace tout le tableau — ce n’est pas une fusion partielle des codes.
- Après fusion, Joi exige toujours `name`. Vider le nom échoue avec `ValidationError`.
- Les `featureCodes` inconnus renvoient `409` (`check_list_invalid_feature`).
- Une feature dont le pays est hors des `countries` fusionnés renvoie `409` (`check_list_feature_country_mismatch`) sauf si la feature est mondiale ou si `countries` est vide.
- Les mises à jour ne consomment pas de crédits. Exécuter un code enregistré est un appel catalogue. SmartBatch est un produit distinct.
- Parcours produit : [Check List](/verifik-fr/check-list).
