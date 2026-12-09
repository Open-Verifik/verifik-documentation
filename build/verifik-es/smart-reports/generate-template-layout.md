# Generar diseño de plantilla

> Genera, añade o edita secciones estructuradas de Smart Report a partir de lenguaje natural utilizando IA

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/generate-template-layout/
Genera, añade o edita definiciones estructuradas de `ReportSection` a partir de un `prompt` en lenguaje natural utilizando el modelo de layout de Verifik (temperatura `0.2`). Pasa datos de verificación de muestra en `previewData` para que el modelo alinee los enlaces `dataPath` de las secciones y los diseños de columnas con la estructura real de tu payload.

En constructores de reportes headless y pipelines de agentes de IA, usa este endpoint para crear el esqueleto completo de diseños (`"create"`), añadir secciones adicionales a una plantilla existente (`"append"`) o refinar una única sección (`"edit"`) sin escribir el JSON de secciones a mano. Combina esta llamada con [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) para inspeccionar la salida renderizada antes de guardarla con [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template) o [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template).

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/generate-layout
```

El proxy de Smart-Agent (`https://ai.verifik.co`) expone las mismas rutas `/v2/...` y requiere tu propio encabezado `Authorization: Bearer `.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Cuerpo

| Nombre            | Tipo          | Requerido | Descripción                                                                                                                               |
| ----------------- | ------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `prompt`          | string        | Sí        | Instrucciones en lenguaje natural que describen el diseño a crear, las secciones a añadir o los cambios a aplicar en modo edición.        |
| `mode`            | string        | Sí        | Modo de generación: `"create"`, `"edit"` o `"append"`.                                                                                    |
| `previewData`     | object        | No        | JSON de verificación de muestra (por ejemplo `inputData`, `results`, `batchName`) usado para fundamentar las expresiones `dataPath` y columnas generadas. |
| `currentSections` | object[]      | No        | Arreglo existente de `ReportSection`. Recomendado en modo `"append"` para que las nuevas secciones continúen la secuencia `order` actual. |
| `selectedSection` | object / null | No        | Objeto `ReportSection` objetivo a modificar cuando `mode` es `"edit"`. Si es `null` o se omite en modo `"edit"`, el comportamiento vuelve a `"create"`. |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/generate-layout",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
      body: JSON.stringify({
        prompt:
          "Create a clean 2-column driver summary section followed by a table of traffic citations.",
        mode: "create",
        previewData: {
          batchName: "Driver Onboarding",
          rowIndex: 0,
          inputData: {
            documentType: "CC",
            documentNumber: "1020304050",
          },
          results: {
            identity: { fullName: "Mateo Rojas", status: "active" },
            fines: [{ code: "C02", amount: 580000, status: "pending" }],
          },
        },
      }),
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$payload = [
    "prompt" => "Create a clean 2-column driver summary section followed by a table of traffic citations.",
    "mode" => "create",
    "previewData" => [
        "batchName" => "Driver Onboarding",
        "rowIndex" => 0,
        "inputData" => [
            "documentType" => "CC",
            "documentNumber" => "1020304050",
        ],
        "results" => [
            "identity" => ["fullName" => "Mateo Rojas", "status" => "active"],
            "fines" => [
                ["code" => "C02", "amount" => 580000, "status" => "pending"],
            ],
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/generate-layout");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

echo curl_exec($ch);
curl_close($ch);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-report-templates/generate-layout"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
    "mode": "create",
    "previewData": {
        "batchName": "Driver Onboarding",
        "rowIndex": 0,
        "inputData": {
            "documentType": "CC",
            "documentNumber": "1020304050",
        },
        "results": {
            "identity": {"fullName": "Mateo Rojas", "status": "active"},
            "fines": [{"code": "C02", "amount": 580000, "status": "pending"}],
        },
    },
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
	body, _ := json.Marshal(map[string]interface{}{
		"prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
		"mode":   "create",
		"previewData": map[string]interface{}{
			"batchName": "Driver Onboarding",
			"rowIndex":  0,
			"inputData": map[string]interface{}{
				"documentType":   "CC",
				"documentNumber": "1020304050",
			},
			"results": map[string]interface{}{
				"identity": map[string]interface{}{"fullName": "Mateo Rojas", "status": "active"},
				"fines": []map[string]interface{}{
					{"code": "C02", "amount": 580000, "status": "pending"},
				},
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/generate-layout", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates/generate-layout" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
    "mode": "create",
    "previewData": {
      "batchName": "Driver Onboarding",
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      },
      "results": {
        "identity": { "fullName": "Mateo Rojas", "status": "active" },
        "fines": [{ "code": "C02", "amount": 580000, "status": "pending" }]
      }
    }
  }'
```

### Respuesta

#### 200 (modo create / append)

```json
{
  "data": [
    {
      "id": "sec-driver-summary",
      "type": "keyValueGrid",
      "order": 0,
      "label": "Driver Summary",
      "dataPath": "results.identity",
      "columnsPerRow": 2
    },
    {
      "id": "sec-traffic-fines",
      "type": "dataTable",
      "order": 1,
      "label": "Traffic Citations",
      "dataPath": "results.fines",
      "columns": [
        { "key": "code", "label": "Code" },
        { "key": "amount", "label": "Amount" },
        { "key": "status", "label": "Status" }
      ]
    }
  ]
}
```

#### 200 (modo edit)

```json
{
  "data": {
    "id": "sec-driver-summary",
    "type": "keyValueGrid",
    "order": 0,
    "label": "Driver Identity Summary",
    "dataPath": "results.identity",
    "columnsPerRow": 3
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
  "message": "\"prompt\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "Failed to generate valid report layout from AI response",
  "code": "InternalServerError"
}
```

### Notas

- Los modos `"create"` y `"append"` devuelven `{ "data": [ ...ReportSection ] }` (un arreglo), mientras que el modo `"edit"` con un `selectedSection` no nulo devuelve `{ "data": { ...ReportSection } }` (un único objeto).
- Llamar a `"edit"` con `selectedSection: null` u omitiendo `selectedSection` vuelve al modo `"create"` y devuelve un arreglo.
- Este endpoint no escribe en la base de datos. Pasa las `sections` devueltas a [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) para inspeccionar el HTML o a [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template) para guardarlas.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)
- [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template)
