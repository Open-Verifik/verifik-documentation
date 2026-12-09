# Generar PDF de Smart Report

> Renderiza un PDF desde un SmartReport, calcula opcionalmente un puntaje de verificación, emite webhooks de generación y recibe la salida en base64 y URLs de descarga.

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/generate-smart-report-pdf/
Renderiza un PDF para un `SmartReport` existente usando `"puppeteer"` o `"pdfkit"`, calcula opcionalmente `verificationScore` y recibe el buffer del PDF codificado en base64 junto con `downloadUrl` y `htmlUrl`.

Cuando tiene éxito, este endpoint marca el reporte como `status: "generated"`, guarda `verificationScoreSummary` si la puntuación está habilitada y emite el webhook `smart_batch_report_generated`. Si la generación del PDF falla, el reporte se marca como `status: "failed"` y se emite el webhook `smart_batch_report_generation_failed`.

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/{id}/generate
```

Este endpoint acepta payloads JSON de hasta **64 MB** (para admitir documentos `printHtml` personalizados). También es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/smart-reports/{id}/generate` usando tu propio encabezado por cliente `Authorization: Bearer `. La ejecución compartida mediante x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre          | Valor                  | Descripción                                         |
| --------------- | ---------------------- | --------------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato del payload de solicitud (límite de 64 MB). |
| `Authorization` | `Bearer ` | JWT con alcance de cliente (`authUser.clientId`).   |

### Parámetros

| Nombre | Tipo   | Requerido | Descripción |
| ------ | ------ | --------- | ----------- |
| `id`   | string | **Sí**    | ObjectId de `SmartReport`. |

### Cuerpo

| Nombre         | Tipo    | Requerido | Descripción |
| -------------- | ------- | --------- | ----------- |
| `engine`       | string  | No        | Motor de renderizado PDF: `"pdfkit"` o `"puppeteer"`. |
| `rowIndex`     | number  | No        | Índice de fila base cero del `SmartBatch` vinculado. Usa por defecto la fila `0`. |
| `printHtml`    | string  | No        | Cadena HTML completa (máx. `64000000` caracteres) usada para plantillas sin tema que contienen `<html`. |
| `score`        | boolean | No        | Indica si se debe calcular `verificationScore` y almacenar `verificationScoreSummary` en el reporte. |
| `scoreProfile` | string  | No        | Identificador de perfil de puntaje usado cuando `score` está habilitado. Máx. `64` caracteres. |

#### Comportamiento de renderizado y puntuación

- **Selección de fila por defecto**: Cuando se omite `rowIndex`, la generación toma la fila `0`. Solicitar una fila fuera de rango devuelve `409 Conflict` (`row_not_found`).
- **HTML personalizado (`printHtml`)**: Al trabajar con plantillas sin tema que proporcionan marcado `<html` completo, pasa `printHtml` (hasta `64000000` caracteres).
- **Puntaje de verificación**: Establece `score: true` (y opcionalmente `scoreProfile`) para calcular `verificationScore`, devolverlo en el nivel superior de la respuesta y guardar `verificationScoreSummary` en el `SmartReport`. Los perfiles desconocidos fallan con `409 Conflict` (`unknown_score_profile`).

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-reports/${id}/generate`,
    {
      engine: "puppeteer",
      rowIndex: 0,
      score: true,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log({
    status: data.data.status,
    pdfSize: data.pdf.size,
    downloadUrl: data.pdf.downloadUrl,
  });
};

run();
```

#### PHP

```php
<?php
$id = "6801a2b3c4d5e6f7a8b9c0d1";
$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id . "/generate");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "engine" => "puppeteer",
    "rowIndex" => 0,
    "score" => true,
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

report_id = "6801a2b3c4d5e6f7a8b9c0d1"
url = f"https://api.verifik.co/v2/smart-reports/{report_id}/generate"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "engine": "puppeteer",
    "rowIndex": 0,
    "score": True,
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
	id := "6801a2b3c4d5e6f7a8b9c0d1"
	body, _ := json.Marshal(map[string]interface{}{
		"engine":   "puppeteer",
		"rowIndex": 0,
		"score":    true,
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-reports/"+id+"/generate", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/generate" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "engine": "puppeteer",
    "rowIndex": 0,
    "score": true
  }'
```

### Respuesta

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "pdfEngine": "puppeteer",
    "pdfSize": 148320,
    "generationDurationMs": 1840,
    "generatedAt": "2026-11-24T20:00:04.000Z",
    "verificationScoreSummary": {},
    "rowIndex": 0,
    "externalRefId": "applicant-42"
  },
  "pdf": {
    "buffer": "JVBERi0xLjQK...",
    "size": 148320,
    "engine": "puppeteer",
    "generationDurationMs": 1840,
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
  },
  "verificationScore": {}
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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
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
| `401` | `Unauthorized` | JWT ausente o inválido. |
| `403` | `Forbidden` | Se intentó ejecución compartida x402; utiliza tu propio JWT por cliente. |
| `404` | `not_found` | El ID del reporte no existe o pertenece a otro cliente. |
| `404` | `template_not_found` | No se encontró la plantilla vinculada. |
| `404` | `batch_not_found` | No se encontró el `SmartBatch` vinculado. |
| `409` | `MissingParameter` | Falló la validación Joi en uno o más campos. |
| `409` | `row_not_found` | El `rowIndex` solicitado no existe en el lote. |
| `409` | `unknown_score_profile` | No se reconoce el `scoreProfile` solicitado. |
| `422` | `UnprocessableEntity` | Error de validación de Mongoose. |
| `500` | `InternalServerError` | Fallo interno de procesamiento o renderizado PDF (marca el reporte como `"failed"` y emite `smart_batch_report_generation_failed`). |

### Integración con Webhooks y MCP

- **Webhooks**: Emite `smart_batch_report_generated` al crear el PDF con éxito, o `smart_batch_report_generation_failed` si ocurren errores de renderizado (y actualiza `status` a `"failed"`). Consulta [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks).
- **Equivalente MCP**: Los agentes de IA pueden renderizar el PDF de un reporte directamente mediante la herramienta MCP `smart_report_generate_pdf`. Consulta [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents).

### Notas

- `pdf.buffer` contiene los bytes del PDF codificados en base64 directamente en la respuesta JSON; si prefieres un flujo binario de PDF, llama a [Descargar PDF de Smart Report](/verifik-es/smart-reports/download-smart-report-pdf).
- `verificationScore` se incluye en la respuesta cuando `score` está habilitado.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Descargar PDF de Smart Report](/verifik-es/smart-reports/download-smart-report-pdf)
- [Enviar Smart Report por correo electrónico](/verifik-es/smart-reports/send-smart-report-email)
