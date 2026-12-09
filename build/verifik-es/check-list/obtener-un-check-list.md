# Obtener una checklist

> Recupera una Check List por id en tu cuenta de cliente

> Canonical docs: https://docs.verifik.co/verifik-es/check-list/obtener-un-check-list/
Carga una Check List por id. La lista debe pertenecer al cliente del JWT. Un ObjectId inválido, una lista inexistente o una lista de otro cliente responden `404`.

Esta llamada no ejecuta consultas y no gasta créditos. Usa `featureCodes` del documento para llamar cada API del catálogo tú mismo.

### Endpoint

```
GET https://api.verifik.co/v2/check-lists/{id}
```

Devuelve la lista guardada: `name`, `countries`, `domains`, `featureCodes` y `status`. Usa esos códigos con las URLs de SmartCheck / catálogo. No hay una acción de ejecutar checklist en esta ruta.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

El token debe ser un **JWT de cliente**. Un token sin `clientId` responde `403`.

### Parameters

| Name | Type   | Required | Description                          |
| ---- | ------ | -------- | ------------------------------------ |
| `id` | string | Yes      | ObjectId de la Check List al crear o listar. |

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

- Los ObjectId inválidos y las listas de otros clientes responden `404` (`check_list_not_found`).
- La respuesta no incluye una URL de reanudación ni una URL de lote. Check List solo guarda la mezcla.
- Para cambiar campos, usa [Actualizar una checklist](/verifik-es/check-list/actualizar-un-check-list). Para eliminarla, usa [Eliminar una checklist](/verifik-es/check-list/eliminar-un-check-list).
- Ejecutar un código de `featureCodes` es una llamada normal al catálogo y gasta créditos ahí. Ver [SmartCheck](/verifik-es/verificacion-inteligente).
