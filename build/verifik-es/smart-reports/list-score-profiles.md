# Listar perfiles de puntaje

> Lista los perfiles de puntaje de verificación disponibles para plantillas y vistas previas de Smart Report

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-score-profiles/
Lista todos los perfiles de puntaje de verificación compatibles que pueden vincularse a una plantilla de Smart Report (`reportTheme.scoreProfile`) o pasarse a [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) (`scoreProfile`).

En interfaces de configuración headless y flujos de agentes de IA, consulta este endpoint antes de habilitar la puntuación para que tu aplicación valide dinámicamente los identificadores `scoreProfile` y evite errores `409` (`unknown_score_profile`) durante la vista previa HTML o el renderizado del reporte. Los perfiles disponibles cubren flujos de conductores, identidad, empresas, flotas, vehículos, crédito, salud y biometría:

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```

El proxy de Smart-Agent (`https://ai.verifik.co`) expone las mismas rutas `/v2/...` y requiere tu propio encabezado `Authorization: Bearer `.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parámetros

No se requieren parámetros de consulta ni de ruta.

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/score-profiles",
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
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/score-profiles");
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

url = "https://api.verifik.co/v2/smart-report-templates/score-profiles"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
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
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-report-templates/score-profiles", nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/score-profiles" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Respuesta

#### 200

```json
{
  "data": [
    { "id": "cabify_driver", "name": "Cabify Driver" },
    { "id": "kyc", "name": "KYC" },
    { "id": "kyb", "name": "KYB" },
    { "id": "fleet", "name": "Fleet" },
    { "id": "vehicle_purchase", "name": "Vehicle Purchase" },
    { "id": "identity_lookup", "name": "Identity Lookup" },
    { "id": "background_check", "name": "Background Check" },
    { "id": "lending", "name": "Lending" },
    { "id": "healthcare_professional", "name": "Healthcare Professional" },
    { "id": "biometrics", "name": "Biometrics" }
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

### Notas

- Usa el valor `id` devuelto en `reportTheme.scoreProfile` al crear o actualizar una plantilla, o como `scoreProfile` en [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html).
- Enviar un `scoreProfile` no reconocido a `POST /v2/smart-report-templates/preview-html` devuelve `409` (`unknown_score_profile`).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Listar temas iniciales](/verifik-es/smart-reports/list-theme-starters)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)
