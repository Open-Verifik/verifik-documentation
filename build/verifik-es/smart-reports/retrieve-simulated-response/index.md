# Recuperar una respuesta simulada

> Recupera un payload simulado de sandbox, esquema de campos y variantes vacías/faltantes para un código específico de endpoint del catálogo

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-simulated-response/
Recupera la respuesta simulada de sandbox, el esquema de campos (`outline`), `dataSample` y `emptySample` para un código (`code`) de endpoint del catálogo descubierto mediante [Listar respuestas simuladas](/verifik-es/smart-reports/list-simulated-responses). Puedes alternar el estado `sample` devuelto entre registros poblados (`"data"`), coincidencias vacías (`"empty"`) o datos faltantes (`"missing"`), y controlar la cantidad de filas de arreglo con `listSize`.

En diseño de plantillas headless y flujos automatizados de QA, este endpoint te permite validar cómo renderiza tu plantilla casos límite —como tablas vacías, campos opcionales faltantes o arreglos multipágina (`listSize` de `2` a `30`)— antes de guardar o enviar una plantilla a pipelines de producción de `SmartBatch`.

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}
```

El proxy de Smart-Agent (`https://ai.verifik.co`) expone las mismas rutas `/v2/...` y requiere tu propio encabezado `Authorization: Bearer `.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parámetros

| Nombre         | Tipo    | Ubicación | Requerido | Descripción                                                                                                             |
| -------------- | ------- | --------- | --------- | ----------------------------------------------------------------------------------------------------------------------- |
| `code`         | string  | Path      | Sí        | Código del endpoint del catálogo obtenido de [Listar respuestas simuladas](/verifik-es/smart-reports/list-simulated-responses). |
| `availability` | string  | Query     | No        | Estado simulado a incluir en `sample`: `"data"`, `"empty"` o `"missing"`. Toma por defecto `"data"`.                    |
| `listSize`     | integer | Query     | No        | Cantidad de elementos sintéticos a generar para campos de arreglo/lista. Rango válido: `2` a `30`.                      |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const code = "co_cedula";
  const params = new URLSearchParams({
    availability: "data",
    listSize: "5",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses/${code}?${params.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$code = "co_cedula";
$query = http_build_query([
    "availability" => "data",
    "listSize" => 5,
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses/" . $code . "?" . $query);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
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

code = "co_cedula"
url = f"https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "availability": "data",
    "listSize": 5,
}

r = requests.get(url, headers=headers, params=params)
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
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses/co_cedula?availability=data&listSize=5"
	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses/co_cedula?availability=data&listSize=5" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Respuesta

#### 200 (Encontrado)

```json
{
  "data": {
    "code": "co_cedula",
    "found": true,
    "name": "Colombia National ID Verification",
    "country": "Colombia",
    "category": "citizen",
    "method": "GET",
    "url": "https://api.verifik.co/v2/co/cedula",
    "inputs": ["documentType", "documentNumber"],
    "availability": "data",
    "outline": {
      "fullName": "string",
      "documentNumber": "string",
      "status": "string"
    },
    "sample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "dataSample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "emptySample": {}
  }
}
```

#### 200 (No encontrado)

```json
{
  "data": {
    "code": "unknown_code",
    "found": false,
    "outline": {},
    "sample": {},
    "note": "No simulated response found in sandbox endpoint inventory for the requested code."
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

#### 409

```json
{
  "message": "\"availability\" must be one of [data, empty, missing]",
  "code": "MissingParameter"
}
```

### Notas

- Si `{code}` no está presente en el inventario de sandbox, el endpoint devuelve HTTP `200` con `found: false`, objetos `outline` y `sample` vacíos y una `note` explicativa.
- `listSize` acepta enteros de `2` a `30` y resulta útil para probar paginación PDF multipágina mediante [Descargar muestra de plantilla](/verifik-es/smart-reports/download-template-sample).
- Este endpoint no ejecuta verificaciones en vivo ni consume créditos.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar respuestas simuladas](/verifik-es/smart-reports/list-simulated-responses)
- [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data)
- [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
