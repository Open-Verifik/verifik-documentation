# Descargar PDF de Smart Report

> Descarga el flujo binario del PDF renderizado para una fila de un SmartReport.

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/download-smart-report-pdf/
Descarga el archivo PDF renderizado de un `SmartReport` como un flujo binario (`Content-Type: application/pdf`). Utiliza este endpoint siempre que tu backend, portal o integración necesite los bytes crudos del PDF en lugar del sobre JSON en base64 devuelto por [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf).

El parámetro de consulta opcional `rowIndex` selecciona qué fila del `SmartBatch` vinculado renderizar o descargar. Si se omite `rowIndex`, el endpoint toma por defecto `dataSnapshot.rowIndex` del `SmartReport`, y luego `0`.

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

Este endpoint también es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/smart-reports/{id}/download` usando tu propio encabezado por cliente `Authorization: Bearer `. La ejecución compartida mediante x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre          | Valor                  | Descripción                                       |
| --------------- | ---------------------- | ------------------------------------------------- |
| `Accept`        | `application/pdf`      | Flujo de respuesta binario PDF.                   |
| `Authorization` | `Bearer ` | JWT con alcance de cliente (`authUser.clientId`). |

### Parámetros

| Nombre     | Ubicación | Tipo   | Requerido | Descripción |
| ---------- | --------- | ------ | --------- | ----------- |
| `id`       | path      | string | **Sí**    | ObjectId de `SmartReport`. |
| `rowIndex` | query     | number | No        | Índice de fila base cero a descargar. Toma por defecto `dataSnapshot.rowIndex` y luego `0`. |

### Solicitud

Debido a que este endpoint transmite bytes binarios crudos de PDF en lugar de JSON, configura tu cliente HTTP para leer buffers binarios en lugar de analizar JSON.

#### Node.js

```javascript
import fs from "fs";
import axios from "axios";

const run = async () => {
  const id = "6801a2b3c4d5e6f7a8b9c0d1";
  const response = await axios.get(`https://api.verifik.co/v2/smart-reports/${id}/download`, {
    params: { rowIndex: 0 },
    responseType: "arraybuffer",
    headers: {
      Accept: "application/pdf",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
  });

  fs.writeFileSync("report.pdf", Buffer.from(response.data));
  console.log(`Guardado report.pdf (${response.data.byteLength} bytes)`);
};

run();
```

#### PHP

```php
<?php
$id = "6801a2b3c4d5e6f7a8b9c0d1";
$ch = curl_init("https://api.verifik.co/v2/smart-reports/" . $id . "/download?rowIndex=0");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/pdf",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$pdfBytes = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode === 200) {
    file_put_contents("report.pdf", $pdfBytes);
    echo "Guardado report.pdf (" . strlen($pdfBytes) . " bytes)\n";
} else {
    echo "Error al descargar ($httpCode): $pdfBytes\n";
}
```

#### Python

```python
import os
import requests

report_id = "6801a2b3c4d5e6f7a8b9c0d1"
url = f"https://api.verifik.co/v2/smart-reports/{report_id}/download"
headers = {
    "Accept": "application/pdf",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {"rowIndex": 0}

resp = requests.get(url, params=params, headers=headers)
resp.raise_for_status()

with open("report.pdf", "wb") as f:
    f.write(resp.content)

print(f"Guardado report.pdf ({len(resp.content)} bytes)")
```

#### Go

```go
package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	id := "6801a2b3c4d5e6f7a8b9c0d1"
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-reports/"+id+"/download?rowIndex=0", nil)
	req.Header.Set("Accept", "application/pdf")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	pdfBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		panic(err)
	}

	if resp.StatusCode != http.StatusOK {
		fmt.Printf("Error al descargar (%d): %s\n", resp.StatusCode, string(pdfBytes))
		return
	}

	if err := os.WriteFile("report.pdf", pdfBytes, 0644); err != nil {
		panic(err)
	}
	fmt.Printf("Guardado report.pdf (%d bytes)\n", len(pdfBytes))
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download?rowIndex=0" \
  -H "Accept: application/pdf" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -o report.pdf
```

### Respuesta

#### 200 OK (PDF binario)

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="Consulta_1.pdf"
Content-Length: 148320

%PDF-1.4
... (flujo binario PDF) ...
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

#### Encabezados de respuesta (`200 OK`)

| Encabezado            | Valor / Formato                                    | Descripción |
| --------------------- | -------------------------------------------------- | ----------- |
| `Content-Type`        | `application/pdf`                                  | Tipo MIME binario de PDF. |
| `Content-Disposition` | `attachment; filename="Consulta_<rowIndex+1>.pdf"` | Nombre de archivo adjunto con numeración de fila base uno (p. ej. `Consulta_1.pdf` para `rowIndex: 0`). |
| `Content-Length`      | Entero de longitud en bytes                        | Tamaño exacto en bytes del PDF transmitido. |

#### Códigos de error

| Estado | Código / Tipo de error | Causa |
| ------ | ---------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente o inválido. |
| `403` | `Forbidden` | Se intentó ejecución compartida x402; utiliza tu propio JWT por cliente. |
| `404` | `not_found` | El ID del reporte no existe o pertenece a otro cliente. |
| `404` | `template_not_found` | No se encontró la plantilla vinculada. |
| `409` | `MissingParameter` | Falló la validación Joi en parámetros de ruta o consulta. |
| `409` | `row_not_found` | El `rowIndex` resuelto no existe en el lote. |
| `422` | `UnprocessableEntity` | Error de validación de Mongoose. |

### Enlaces Firmados de Corta Duración (Hasta 24h)

¿Necesitas compartir una URL de descarga PDF con un portal externo o destinatario sin exponer tu JWT Bearer?

1. Genera un enlace firmado llamando a `POST /v2/smart-reports/{id}/signed-link` (requiere `smartReportsResults.export`):

```json
{
  "ttlSeconds": 3600,
  "rowIndex": 0
}
```

- `ttlSeconds`: Entero opcional entre `60` y `86400` segundos (máximo 24 horas; por defecto `3600`).
- La respuesta devuelve `{ "data": { "reportId", "url", "relativeUrl", "expiresAt", "ttlSeconds" } }`.

2. Cualquier consumidor con la URL puede hacer `GET /v2/smart-reports/{id}/download?exp=<epoch>&sig=<hmac>` antes de `expiresAt` sin encabezado `Authorization`. Los enlaces vencidos o alterados devuelven `403` (`link_expired` / `invalid_signature`) y cada descarga queda registrada en `StaffAuditLog` (`smart_report.signed_download`).

---

### Integración con Webhooks y MCP

- **Webhooks**: Tanto `downloadUrl` (`/v2/smart-reports/{id}/download`) como `signedDownloadUrl` (enlace pre-firmado de 24h) se incluyen en las notificaciones documentadas en [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks).
- **Equivalente MCP**: Los agentes de IA pueden descargar PDFs con `smart_report_download_pdf` o generar enlaces firmados con `smart_report_create_signed_link`. Consulta [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf)
- [Recuperar HTML de Smart Report](/verifik-es/smart-reports/retrieve-smart-report-html)
