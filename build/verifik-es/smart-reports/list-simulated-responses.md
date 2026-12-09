# Listar respuestas simuladas

> Lista los endpoints del catálogo que cuentan con respuestas simuladas de sandbox preparadas para diseñar plantillas de Smart Report

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-simulated-responses/
Lista los endpoints del catálogo de Verifik que disponen de respuestas simuladas de sandbox preconstruidas en el inventario de diseño de plantillas. Filtra por `country` o consulta de búsqueda (`q`) para descubrir los identificadores `code` de endpoint y los `inputs` esperados.

En constructores de reportes headless y pipelines de agentes de IA, usa este endpoint de descubrimiento del catálogo para seleccionar conjuntos de datos simulados realistas sin ejecutar consultas en vivo facturables ni manipular PII de producción. Pasa cualquier `code` devuelto a [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response) para obtener payloads de muestra para [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data), [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout) o [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html).

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

El proxy de Smart-Agent (`https://ai.verifik.co`) expone las mismas rutas `/v2/...` y requiere tu propio encabezado `Authorization: Bearer `.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parámetros

| Nombre    | Tipo   | Requerido | Descripción                                                             |
| --------- | ------ | --------- | ----------------------------------------------------------------------- |
| `country` | string | No        | Filtra los endpoints simulados por país.                                |
| `q`       | string | No        | Cadena de búsqueda para filtrar endpoints por nombre, código o metadatos. |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    country: "Colombia",
    q: "cedula",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses?${params.toString()}`,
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
$query = http_build_query([
    "country" => "Colombia",
    "q" => "cedula",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses?" . $query);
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

url = "https://api.verifik.co/v2/smart-report-templates/simulated-responses"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "Colombia",
    "q": "cedula",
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
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula"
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Respuesta

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": ["documentType", "documentNumber"],
        "hasExample": true
      }
    ]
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

### Notas

- Consultar respuestas simuladas no ejecuta consultas en vivo del catálogo ni consume créditos.
- Usa el `code` de cada elemento con [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response) para obtener los payloads completos `dataSample` y `emptySample`.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response)
- [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data)
- [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout)
