# Listar temas iniciales

> Recupera plantillas iniciales integradas con tema visual de Smart Report listas para previsualizar o clonar en plantillas personalizadas

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-theme-starters/
Recupera las plantillas iniciales integradas con tema visual de Verifik, filtradas opcionalmente por `theme`. Cada plantilla inicial incluye `sections`, `reportTheme`, `sampleData`, propiedades de diseño de página y colores preconfigurados para que puedas lanzar diseños de reporte listos para producción sin armar árboles de secciones desde cero.

En flujos de onboarding headless y agentes de IA, llama a este endpoint para elegir un punto de partida visual curado, previsualízalo de inmediato mediante [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html), personaliza colores de marca o logotipos y guarda tu propia plantilla editable mediante [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template).

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

El proxy de Smart-Agent (`https://ai.verifik.co`) expone las mismas rutas `/v2/...` y requiere tu propio encabezado `Authorization: Bearer `.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Parámetros

| Nombre  | Tipo   | Requerido | Descripción                                                                                                                                                     |
| ------- | ------ | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `theme` | string | No        | Filtro de tema opcional: `"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"` o `"smart_enroll_v2"` (alias de `"light_cards"`; se recomienda usar el identificador canónico `"light_cards"`). |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards",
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
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards");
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

url = "https://api.verifik.co/v2/smart-report-templates/theme-starters"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers, params={"theme": "light_cards"})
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
	url := "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards"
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/theme-starters?theme=light_cards" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Respuesta

#### 200

```json
{
  "data": [
    {
      "name": "Light Cards KYC Starter",
      "description": "Clean card-based background verification report with score gauge",
      "type": "System",
      "systemKey": "starter_light_cards_kyc",
      "country": "CO",
      "category": "citizen",
      "tier": "comprehensive",
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "pageBackgroundColor": "#ffffff",
      "sections": [
        {
          "id": "sec-cover",
          "type": "coverPage",
          "order": 0,
          "label": "Verification Summary"
        },
        {
          "id": "sec-score",
          "type": "scoreGauge",
          "order": 1,
          "label": "Verification Score"
        }
      ],
      "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": true,
        "scoreProfile": "kyc",
        "scoreScale": "percent"
      },
      "sampleData": {
        "batchName": "KYC Sample",
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "results": {}
      }
    }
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

#### 409

```json
{
  "message": "\"theme\" must be one of [premium_dark, light_cards, editorial, dashboard, smart_enroll_v2]",
  "code": "MissingParameter"
}
```

### Notas

- `"smart_enroll_v2"` se acepta como alias de `"light_cards"`, aunque se recomienda filtrar por el ID de tema canónico `"light_cards"`.
- Los elementos iniciales devueltos aquí tienen `type: "System"` como referencia. Al guardar una copia personalizada mediante [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template), envía únicamente tu `name` y los campos de diseño (`sections`, `reportTheme`, `sampleData`, colores y ajustes de PDF).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar plantillas de reporte](/verifik-es/smart-reports/list-report-templates)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Listar perfiles de puntaje](/verifik-es/smart-reports/list-score-profiles)
