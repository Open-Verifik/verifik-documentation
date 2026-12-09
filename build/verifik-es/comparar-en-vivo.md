# Comparación Facial (En Vivo)

> Comparación 1:1 con sonda en vivo y umbral de vitalidad

> Canonical docs: https://docs.verifik.co/verifik-es/comparar-en-vivo/
### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

Compara una imagen de prueba en vivo contra una galería y realiza validación de vitalidad en la prueba. Tanto el umbral de comparación como el de vitalidad son configurables.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `probe` | string | Sí | Cadena de imagen base64 para la captura en vivo. |
| `gallery` | string[] | Sí | Array de cadenas de imagen base64 para comparar. |
| `os` | string | Sí | Origen de captura. Sugerido: `DESKTOP`, `IOS`, `ANDROID`. |
| `search_mode` | string | Sí | Uno de `FAST` o `ACCURATE`. |
| `liveness_min_score` | number | Sí | Umbral de vitalidad (0.52–1.0). |
| `compare_min_score` | number | No | Umbral de comparación opcional (0.67–0.95). |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch("https://api.verifik.co/v2/face-recognition/compare-live", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    body: JSON.stringify({
      probe: "<base64>",
      gallery: ["<base64>"],
      os: "DESKTOP",
      search_mode: "ACCURATE",
      liveness_min_score: 0.65,
      compare_min_score: 0.8
    }),
  });
  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/face-recognition/compare-live");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$body = json_encode([
    "probe" => "<base64>",
    "gallery" => ["<base64>"],
    "os" => "DESKTOP",
    "search_mode" => "FAST",
    "liveness_min_score" => 0.65,
    "compare_min_score" => 0.8
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/face-recognition/compare-live"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"
}
payload = {
    "probe": "<base64>",
    "gallery": ["<base64>"],
    "os": "DESKTOP",
    "search_mode": "FAST",
    "liveness_min_score": 0.65,
    "compare_min_score": 0.8
}
r = requests.post(url, json=payload, headers=headers)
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
    payload := map[string]interface{}{
        "probe": "<base64>",
        "gallery": []string{"<base64>"},
        "os": "DESKTOP",
        "search_mode": "ACCURATE",
        "liveness_min_score": 0.65,
        "compare_min_score": 0.8,
    }
    b, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/face-recognition/compare-live", bytes.NewBuffer(b))
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    var out map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&out)
    fmt.Println(out)
}
```

### Respuesta

#### 200

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

o

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
  "code": "MissingParameter"
}
```

#### 412

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 500

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

### Notas

- `probe` debe ser una sola cadena base64; `gallery` es un array de cadenas base64.
- Rango requerido de `liveness_min_score`: 0.52–1.0. `compare_min_score` opcional: 0.67–0.95.
- La respuesta incluye puntaje de comparación y resultado de vitalidad; envuelto con `id`, `data`, `signature`.
