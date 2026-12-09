# Ejecutar un Smart Report

> Ejecuta pasos de verificación, crea un SmartBatch y un SmartReport, calcula el puntaje opcional, renderiza PDF/HTML, envía correos a destinatarios y despacha webhooks en una sola llamada headless a la API.

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/run-a-smart-report/
Ejecuta un pipeline completo de verificación y reporte en una sola solicitud. `POST /v2/smart-reports/run` es el **endpoint headless principal de ejecución todo en uno** para reportes: resuelve un preset (`systemKey`) o una `BatchConfiguration` existente (`batchConfigurationId`), valida tus entradas contra el esquema de entrada de la configuración, verifica los permisos de funcionalidades de tu cuenta, ejecuta cada paso de verificación en `FeatureRunner`, crea tanto el `SmartBatch` (`headlessRun: true`) como el `SmartReport`, opcionalmente calcula `verificationScore`, renderiza la salida PDF/HTML, opcionalmente envía correos electrónicos y despacha webhooks.

Para ejecuciones pequeñas (hasta 5 filas), la ejecución es síncrona por defecto (`mode: "sync"`) y devuelve `200 OK` una vez completada dentro de la ventana síncrona de 90 segundos. Los lotes más grandes o las ejecuciones que superan el límite síncrono de 90 segundos cambian automáticamente a ejecución asíncrona y devuelven `202 Accepted` con las URLs de consulta (polling) y descarga.

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/run
```

Este endpoint también es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/smart-reports/run` autenticándote con tu propio encabezado por cliente `Authorization: Bearer `. La ejecución compartida mediante x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre          | Valor                  | Descripción                                            |
| --------------- | ---------------------- | ------------------------------------------------------ |
| `Content-Type`  | `application/json`     | Formato del payload de la solicitud.                   |
| `Authorization` | `Bearer ` | JWT con alcance de cliente (`authUser.clientId`).      |

Se requiere un JWT con alcance de cliente (`authUser.clientId`). Los tokens sin `clientId` devuelven `409 Conflict` (`client_context_required`). Los JWT faltantes o inválidos devuelven `401 Unauthorized`.

### Cuerpo

| Nombre                 | Tipo               | Requerido   | Descripción |
| ---------------------- | ------------------ | ----------- | ----------- |
| `systemKey`            | string             | Condicional | Identificador del preset. Sin espacios laterales, máx. `120` caracteres, patrón `/^[a-z0-9][a-z0-9._-]{1,118}$/i`. Se requiere al menos `systemKey` o `batchConfigurationId`. |
| `batchConfigurationId` | string             | Condicional | ObjectId de una `BatchConfiguration` existente. Se requiere al menos `systemKey` o `batchConfigurationId`. |
| `templateId`           | string             | No          | ObjectId de plantilla de reporte. Sobrescribe la plantilla preferida de la configuración o del preset. |
| `name`                 | string             | No          | Nombre visible personalizado para el reporte y el lote generados. Máx. `150` caracteres. |
| `inputs`               | object o object[]  | Condicional | Objeto de entrada único o arreglo de objetos de entrada (`mín. 1`, `máx. 500`). Se requiere al menos `inputs` o `rows`; `inputs` tiene prioridad si se envían ambos. |
| `rows`                 | object[]           | Condicional | Arreglo de `1` a `500` entradas de fila, formateadas como objetos planos (`{ ... }`) u objetos de fila estructurados (`{ rowIndex, inputData }`). Se requiere al menos `inputs` o `rows`. |
| `mode`                 | string             | No          | `"sync"` o `"async"`. Por defecto es `"sync"` cuando el número de filas es `<= 5`, y `"async"` cuando es `> 5`. Enviar `mode: "sync"` con `> 5` filas devuelve `409 Conflict` (`sync_row_limit_exceeded`). |
| `generatePdf`          | boolean            | No          | Indica si se debe renderizar un PDF durante la ejecución. Predeterminado `true`. Nota: si se proporciona `emailTo`, se renderiza un PDF incluso si `generatePdf` es `false`. |
| `includePdfBase64`     | boolean            | No          | Indica si se debe incluir el PDF codificado en base64 dentro de `data.pdf.buffer`. Predeterminado `false`. |
| `pdfEngine`            | string             | No          | Motor de renderizado PDF: `"puppeteer"` o `"pdfkit"`. Usa por defecto la configuración de la plantilla o `"puppeteer"`. |
| `score`                | boolean            | No          | Indica si se debe calcular y adjuntar `verificationScore`. |
| `scoreProfile`         | string             | No          | Identificador de perfil de puntaje usado cuando `score` está habilitado. Máx. `64` caracteres. |
| `rowIndex`             | integer            | No          | Índice de fila base cero (`>= 0`) usado para la salida de PDF/HTML/puntaje. Predeterminado `0`. |
| `emailTo`              | string[]           | No          | Arreglo de direcciones de correo válidas de destinatarios (máx. `20`) para enviar el reporte. |
| `emailSubject`         | string             | No          | Línea de asunto personalizada para el correo. Máx. `250` caracteres. |
| `emailLanguage`        | string             | No          | Idioma de la plantilla del correo: `"en"` o `"es"`. Predeterminado `"es"`. |
| `webhookUrl`           | string             | No          | URL webhook `http` o `https` de sobrescritura por reporte. Máx. `2048` caracteres. |
| `externalRefId`        | string             | No          | ID de correlación proporcionado por el llamador (máx. `200` caracteres), reflejado en el reporte y los payloads webhook. |
| `createdByChannel`     | string             | No          | Canal de origen: `"portal"`, `"api"`, `"mcp"`, `"x402"` o `"webhook"`. Predeterminado `"api"`. |

#### Comportamiento de ejecución y reglas de parámetros

- **Resolución de objetivo (`systemKey` vs `batchConfigurationId`)**: Proporciona ya sea un `systemKey` de preset o un `batchConfigurationId` existente. Los IDs o presets desconocidos devuelven `404 Not Found` (`batch_configuration_not_found`, `preset_not_found` o `template_not_found`). Las configuraciones o presets sin pasos devuelven `409 Conflict` (`preset_has_no_steps` o `batch_configuration_has_no_steps`).
- **Permisos de funcionalidades de la cuenta**: Cada paso del preset o configuración de lote resuelto se verifica contra las funcionalidades activas de tu cuenta cliente antes de ejecutarse. Los pasos sin autorización fallan con `409 Conflict` (`endpoints_not_in_account`).
- **Límite síncrono y respaldo automático**: Las ejecuciones síncronas esperan hasta `90000` ms (`SYNC_DEADLINE_MS = 90s`). Si la verificación o el renderizado no concluyen dentro de 90 segundos, la API devuelve automáticamente `202 Accepted` con `mode: "async"` y una `pollUrl` para que tu integración pueda consultar [Recuperar un Smart Report](/verifik-es/smart-reports/retrieve-a-smart-report) o esperar webhooks.
- **El correo activa la generación de PDF**: Definir `emailTo` garantiza la generación del PDF para el envío incluso si definiste explícitamente `generatePdf: false`.

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const { data } = await axios.post(
    "https://api.verifik.co/v2/smart-reports/run",
    {
      systemKey: "example-preset",
      name: "Background Check - Applicant 42",
      inputs: {
        documentType: "CC",
        documentNumber: "1032386359",
      },
      mode: "sync",
      generatePdf: true,
      includePdfBase64: false,
      pdfEngine: "puppeteer",
      score: true,
      emailTo: ["compliance@example.com"],
      emailLanguage: "es",
      webhookUrl: "https://webhooks.example.com/verifik",
      externalRefId: "applicant-42",
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(data);
};

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/smart-reports/run");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "systemKey" => "example-preset",
    "name" => "Background Check - Applicant 42",
    "inputs" => [
        "documentType" => "CC",
        "documentNumber" => "1032386359",
    ],
    "mode" => "sync",
    "generatePdf" => true,
    "includePdfBase64" => false,
    "pdfEngine" => "puppeteer",
    "score" => true,
    "emailTo" => ["compliance@example.com"],
    "emailLanguage" => "es",
    "webhookUrl" => "https://webhooks.example.com/verifik",
    "externalRefId" => "applicant-42",
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-reports/run"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
        "documentType": "CC",
        "documentNumber": "1032386359",
    },
    "mode": "sync",
    "generatePdf": True,
    "includePdfBase64": False,
    "pdfEngine": "puppeteer",
    "score": True,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "es",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42",
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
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
		"systemKey": "example-preset",
		"name":      "Background Check - Applicant 42",
		"inputs": map[string]interface{}{
			"documentType":   "CC",
			"documentNumber": "1032386359",
		},
		"mode":             "sync",
		"generatePdf":      true,
		"includePdfBase64": false,
		"pdfEngine":        "puppeteer",
		"score":            true,
		"emailTo":          []string{"compliance@example.com"},
		"emailLanguage":    "es",
		"webhookUrl":       "https://webhooks.example.com/verifik",
		"externalRefId":    "applicant-42",
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-reports/run", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, _ := http.DefaultClient.Do(req)
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "1032386359"
    },
    "mode": "sync",
    "generatePdf": true,
    "includePdfBase64": false,
    "pdfEngine": "puppeteer",
    "score": true,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "es",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42"
  }'
```

### Respuesta

#### 200 OK (Síncrono)

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "sent",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "rowIndex": 0,
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "completed",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 2,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "1032386359"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {},
    "pdf": {
      "size": 148320,
      "engine": "puppeteer",
      "generationDurationMs": 1840,
      "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
      "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@example.com"],
      "subject": "Verification Report",
      "messageId": "<message-id@example.com>"
    }
  }
}
```

#### 202 Accepted (Asíncrono)

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "externalRefId": "applicant-42",
      "createdByChannel": "api"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 10,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 0,
      "rows": []
    },
    "pollUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1",
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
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

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "preset_not_found",
  "code": "preset_not_found"
}
```

#### 409

```json
{
  "message": "sync_row_limit_exceeded",
  "code": "sync_row_limit_exceeded"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### 500

```json
{
  "message": "InternalServerError",
  "code": "InternalServerError"
}
```

#### Códigos de error

| Estado | Código / Tipo de error | Causa |
| ------ | ---------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente o inválido en el encabezado `Authorization`. |
| `403` | `Forbidden` | Se intentó ejecución compartida x402; proporciona tu propio JWT por cliente. |
| `404` | `batch_configuration_not_found` | El `batchConfigurationId` especificado no existe para tu cliente. |
| `404` | `preset_not_found` | No se pudo resolver el preset `systemKey` especificado. |
| `404` | `template_not_found` | No se encontró el `templateId` especificado o la plantilla de reporte configurada. |
| `409` | `MissingParameter` | Falló la validación del esquema Joi en uno o más campos de la solicitud. |
| `409` | `client_context_required` | El JWT no contiene un `authUser.clientId` válido. |
| `409` | `missing_inputs` | No se proporcionó ni `inputs` ni `rows`. |
| `409` | `max_rows_exceeded` | Se enviaron más de `500` filas o entradas. |
| `409` | `sync_row_limit_exceeded` | Se solicitó `mode: "sync"` con más de `5` filas. |
| `409` | `missing_required_inputs` | Faltan una o más entradas obligatorias definidas por el esquema de la configuración de lote. |
| `409` | `preset_has_no_steps` | El preset resuelto no tiene pasos de verificación configurados. |
| `409` | `batch_configuration_has_no_steps` | La `BatchConfiguration` destino no tiene pasos de verificación configurados. |
| `409` | `endpoints_not_in_account` | Tu cuenta cliente no tiene permisos habilitados para uno o más pasos configurados. |
| `409` | `row_not_found` | El `rowIndex` solicitado no existe en el lote. |
| `409` | `unknown_score_profile` | No se reconoce el `scoreProfile` suministrado. |
| `422` | `UnprocessableEntity` | Error de validación de Mongoose o conflicto de clave duplicada. |
| `500` | `InternalServerError` | Error inesperado del servidor durante la ejecución o el renderizado. |

### Integración con Webhooks y MCP

- **Webhooks**: Cuando se proporciona `webhookUrl` (o está configurada en el preset/`BatchConfiguration`), Verifik emite `smart_batch_report_generated` o `smart_batch_report_generation_failed` para la generación del reporte, y `smart_batch_report_sent` o `smart_batch_report_delivery_failed` cuando se ejecuta el envío mediante `emailTo`. Tu `externalRefId` se refleja tanto en el documento del reporte como en los eventos webhook. Consulta [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks).
- **Equivalente MCP**: Los agentes de IA conectados vía MCP pueden invocar la herramienta `smart_report_run` con los mismos parámetros headless. Consulta [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents).

### Notas

- `data.pdf` solo se incluye cuando `generatePdf` es `true` (o `emailTo` dispara el renderizado del PDF); `data.pdf.buffer` solo se incluye cuando `includePdfBase64` es `true`.
- `data.email` solo se incluye cuando se suministra `emailTo`; si el envío falla, `data.email.error` contiene el motivo del fallo.
- `data.verificationScore` se completa cuando `score` está habilitado.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Recuperar un Smart Report](/verifik-es/smart-reports/retrieve-a-smart-report)
- [Descargar PDF de Smart Report](/verifik-es/smart-reports/download-smart-report-pdf)
