# Guía de API Headless

> Ejecuta SmartReports al 100% sin interfaz gráfica mediante ejecución de presets en una llamada, webhooks asíncronos y polling, recetas personalizadas y manejo completo de errores.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/headless-api-guide/

Puedes automatizar **SmartReports** al 100% desde tu backend, cola de workers o pipeline de CI sin abrir jamás la interfaz web de Smart-Agent. Cada operación está expuesta por HTTPS tanto en `https://api.verifik.co` como en `https://ai.verifik.co` usando exactamente las mismas rutas `/v2/...`.

> **WARNING: Se requiere Bearer JWT por cliente**
Cada solicitud de esta guía exige el token de tu propia cuenta de Verifik:

```text
Authorization: Bearer <VERIFIK_JWT>
```

Nunca expongas `VERIFIK_JWT` en el navegador ni en código del lado del cliente. Las solicitudes enviadas sin un Bearer JWT por cliente a través de `https://ai.verifik.co` son rechazadas por `smartReportAuthGuard` con `403 Forbidden`.

---

## Cómo elegir un flujo de trabajo

| Flujo de trabajo | Endpoint de entrada | Límite de filas | Ideal para |
| --- | --- | --- | --- |
| **1. Ejecución directa de preset (Sync)** | `POST /v2/smart-reports/run` (`mode: "sync"`) | `1–5` filas | Verificación inmediata + PDF + Puntaje de Verificación en una sola solicitud HTTP (límite de `90s` con cambio automático a async). |
| **2. Ejecución asíncrona + Webhooks / Polling** | `POST /v2/smart-reports/run` (`mode: "async"`) | `1–500` filas | Lotes de varios sujetos (`> 5` filas) o fuentes gubernamentales lentas impulsadas por webhooks `smart_batch_*` o sondeo (polling). |
| **3. Receta reutilizable personalizada** | `POST /v2/smart-batch-presets/{systemKey}/clone` o `POST /v2/batch-configurations` + `/v2/smart-batches` | Hasta `20,000` filas (`SMART_BATCH_MAX_ROWS`) | Marca y diseño propios, secciones generadas con IA, carga de archivos CSV/XLSX/JSONL y generación de reportes por fila. |

---

## Flujo 1: Ejecución directa de preset (ruta más rápida)

La forma más rápida de integrar SmartReports es ejecutar un preset integrado de Verifik por su `systemKey`. `POST /v2/smart-reports/run` clona o reutiliza automáticamente la configuración del preset en tu cliente, valida las entradas requeridas, ejecuta los pasos de verificación encadenados en el servidor, calcula el `verificationScore`, renderiza el PDF, opcionalmente envía correos a los destinatarios y dispara webhooks.

### Paso 1: Descubrir presets y entradas requeridas

Consulta `GET /v2/smart-batch-presets` (sin costo de créditos) para inspeccionar los presets disponibles, cantidad de pasos, disponibilidad y el `inputSchema` derivado:

```http
GET https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen
Authorization: Bearer <VERIFIK_JWT>
```

Campos clave devueltos por cada preset:

- `systemKey`: Identificador estable para pasar a `POST /v2/smart-reports/run` (por ejemplo `"co.citizen.comprehensive"`).
- `available` y `unavailableFeatureCodes`: Confirma que todos los endpoints del preset están disponibles en el entorno.
- `inputSchema`:
  - `stepCount` y `estimatedCreditsPerRow`: Total de pasos de verificación y consumo estimado de créditos por fila de entrada.
  - `requiredFields` y `optionalFields`: Nombres exactos de campos, tipos, enumeraciones, valores predeterminados y condiciones `requiredWhen`.
  - `jsonSchema` y `exampleInput`: JSON Schema listo para usar y objeto de entrada de ejemplo.

### Paso 2: Ejecutar de forma síncrona (`mode: "sync"`)

Envía `POST /v2/smart-reports/run` con `systemKey`, `inputs` y `mode: "sync"` (valor predeterminado al enviar `1–5` filas):

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": {
    "documentType": "CC",
    "documentNumber": "123456789"
  },
  "mode": "sync",
  "generatePdf": true,
  "includePdfBase64": false,
  "score": true,
  "emailTo": ["compliance@yourcompany.com"],
  "emailLanguage": "en",
  "externalRefId": "applicant-9841"
}
```

#### Ejecución síncrona y cambio automático a `202`

- **Tope de filas**: La ejecución síncrona acepta como máximo **`5` filas** (`MAX_SYNC_ROWS = 5`). Enviar más de `5` filas con `mode: "sync"` devuelve `409 Conflict` (`sync_row_limit_exceeded`).
- **Límite de ejecución de `90s`**: La ejecución síncrona espera hasta **`90` segundos** (`SYNC_DEADLINE_MS = 90000`) a que respondan los registros externos. Si alguna fuente externa sigue ejecutándose al cumplirse los `90s`, Verifik marca el reporte para finalización en segundo plano (`asyncFinalize: true`) y devuelve sin interrupciones **HTTP `202 Accepted`** (`mode: "async"`) con `pollUrl`, `downloadUrl` y `htmlUrl`—tu ejecución y el progreso ya consumido nunca se pierden.
- **Incluir bytes PDF en línea**: Establece `"includePdfBase64": true` para incluir `data.pdf.buffer` (bytes del PDF en base64) directamente en la respuesta JSON `200 OK`. Déjalo en `false` (predeterminado) para mantener cargas ligeras y descargar el binario PDF desde `downloadUrl`.

### Paso 3: Inspeccionar la respuesta `200 OK`

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6740a1b2c3d4e5f678901234",
      "name": "Colombia Citizen Comprehensive — 2026-11-24",
      "status": "sent",
      "smartBatch": "6740a1b2c3d4e5f678901111",
      "template": "6740a1b2c3d4e5f678902222",
      "pdfSize": 184320,
      "pdfEngine": "puppeteer",
      "externalRefId": "applicant-9841",
      "createdByChannel": "api",
      "verificationScoreSummary": {
        "score": 0.9625,
        "verdict": "approve",
        "coverage": 1,
        "profile": "cabify_driver"
      }
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678901111",
      "status": "completed",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 6,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "123456789"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {
      "version": "1.1.0",
      "profile": "cabify_driver",
      "score": 0.9625,
      "score100": 96,
      "decision": "approve",
      "coverage": 1
    },
    "pdf": {
      "size": 184320,
      "engine": "puppeteer",
      "generationDurationMs": 1420,
      "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
      "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@yourcompany.com"],
      "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
      "messageId": "<msg-123@verifik.co>"
    }
  }
}
```

---

## Flujo 2: Ejecución headless asíncrona + Webhooks + Polling

Usa `mode: "async"` siempre que envíes **más de `5` filas** (hasta **`500` filas** por llamada a `POST /v2/smart-reports/run`), o cuando prefieras encolamiento inmediato con `202 Accepted` incluso para `1–5` filas.

### Paso 1: Encolar con `mode: "async"`

Pasa `mode: "async"`, una sobrescritura opcional de `webhookUrl` por ejecución, `externalRefId` para correlación y opcionalmente `emailTo`:

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": [
    { "documentType": "CC", "documentNumber": "123456789" },
    { "documentType": "CC", "documentNumber": "987654321" }
  ],
  "mode": "async",
  "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports",
  "externalRefId": "onboarding-batch-42",
  "emailTo": ["ops@yourcompany.com"],
  "emailLanguage": "en"
}
```

Verifik responde de inmediato **HTTP `202 Accepted`**:

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6740a1b2c3d4e5f678909999",
      "status": "generating",
      "smartBatch": "6740a1b2c3d4e5f678908888",
      "externalRefId": "onboarding-batch-42",
      "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports"
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678908888",
      "status": "processing",
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0
    },
    "pollUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/html"
  }
}
```

### Paso 2: Recibir webhooks o consultar estado (polling)

Una vez que `FeatureRunner` completa el lote en segundo plano, Verifik renderiza automáticamente el PDF, calcula `verificationScore`, envía `emailTo` (si se proporcionó) y entrega eventos webhook tipados:

- **Impulsado por webhooks (recomendado)**: Escucha `smart_batch_report_generated` (PDF listo), `smart_batch_report_generation_failed`, `smart_batch_report_sent` y `smart_batch_report_delivery_failed` en tu `webhookUrl` (o `batchConfiguration.notification.webhookUrl`). Consulta [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks) para ver los payloads exactos y reglas de reintento.
- **Alternativa por polling**: Consulta `GET /v2/smart-reports/{id}` (el `pollUrl` devuelto en `202`) hasta que `data.status` deje de ser `"generating"` (`"generated"`, `"sent"` o `"failed"`).

### Paso 3: Descargar PDF o recuperar HTML + puntaje

- **Descarga binaria de PDF**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/download
Authorization: Bearer <VERIFIK_JWT>
```

Devuelve `application/pdf` con `Content-Disposition: attachment; filename="Consulta_1.pdf"`. Pasa `?rowIndex=1` para renderizar y descargar una fila específica de un lote multifila.

- **JSON estructurado de HTML + Puntaje de Verificación (sin iniciar Chromium PDF)**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/html?rowIndex=0&preview=false&score=true
Authorization: Bearer <VERIFIK_JWT>
```

Devuelve `{ data: { reportId, batchId, templateId, rowIndex, html, verificationScore, row } }`.

---

## Flujo 3: Receta reutilizable personalizada

Cuando requieras marca propia, diseños de sección personalizados, cadenas de pasos editadas o ingesta de hojas de cálculo por encima de `500` filas, gestiona explícitamente los recursos de configuración, plantilla y lote.

### Paso 1: Clonar un preset o crear una configuración

- **Clonar un preset (idempotente)**:

```http
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
Authorization: Bearer <VERIFIK_JWT>
```

Devuelve `{ data: { batchConfiguration, template, reused } }`. Si tu cliente ya cuenta con un clon activo para ese `systemKey` (sin pasos adicionales agregados por el cliente más allá del preset), Verifik lo reutiliza y alinea (`reused: true`) en lugar de duplicar configuraciones.

- **O crear una configuración personalizada**:

```http
POST https://api.verifik.co/v2/batch-configurations
Authorization: Bearer <VERIFIK_JWT>
Content-Type: application/json
```

Especifica `name`, `country`, `steps[]` (ordenados con `sequence`, `appFeature`, opcional `parameterDefaults`, `queryMode`, `inputFieldMapping`), `mergeStrategy`, `preferredReportTemplate` y `notification` (`webhookUrl`, `emailOnCompletion`).

### Paso 2: Inspeccionar el esquema exacto de entrada

Antes de armar encabezados CSV o enviar filas, consulta:

```http
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
Authorization: Bearer <VERIFIK_JWT>
```

Esto devuelve los campos exactos `requiredFields`, `optionalFields`, `estimatedCreditsPerRow`, `jsonSchema` y `exampleInput` resueltos entre todos los pasos habilitados (excluyendo campos ya suministrados vía `parameterDefaults` o encadenamientos `{{results.N.*}}`).

### Paso 3: Previsualizar y personalizar la plantilla de reporte

Las plantillas propiedad del cliente (`type: "client"`) pueden inspeccionarse, generarse, previsualizarse sin costo de créditos y actualizarse vía API:

1. **Descubrir rutas de datos disponibles**: `POST /v2/smart-report-templates/introspect` con `{ "sampleData": { ... } }` devuelve la paleta de campos planos/anidados (`dot paths`) para vincular en la plantilla.
2. **Generar o editar secciones de diseño con IA**: `POST /v2/smart-report-templates/generate-layout` con `{ "prompt": "...", "previewData": { ... }, "mode": "create" | "edit" | "append" }` genera `sections[]` (o modifica una única `selectedSection`).
3. **Renderizar vista previa HTML rápida en vivo**: `POST /v2/smart-report-templates/preview-html` renderiza en memoria una plantilla sin guardar + `sampleData` sin abrir Chromium ni persistir en MongoDB, devolviendo `{ data: { html, verificationScore } }`.
4. **Guardar actualizaciones**: `PUT /v2/smart-report-templates/{id}` guarda `sections`, `reportTheme`, `logo`, `watermark`, `signature`, `security` (contraseña de PDF) o `pdfEngine` en tu plantilla de cliente.

> **NOTE: Las plantillas integradas del sistema son de solo lectura**
Intentar `PUT` o `DELETE` sobre una plantilla `"System"` integrada falla con `403 Forbidden` (`system_template_readonly`). Clona primero un preset (`POST /v2/smart-batch-presets/{systemKey}/clone`) o crea una nueva plantilla (`POST /v2/smart-report-templates`).

### Paso 4: Crear y ejecutar lotes grandes (hasta `20,000` filas)

Para lotes grandes que superan el límite de `500` filas de `/v2/smart-reports/run`:

- **Desde filas JSON**: `POST /v2/smart-batches` con `{ "batchConfiguration": "", "name": "Monthly Onboarding", "rows": [ ... ] }`, y luego inicia la ejecución con `POST /v2/smart-batches/{id}/start`.
- **Desde archivos CSV / XLSX / JSONL**: `POST /v2/smart-batches/from-file` analiza texto sin formato o URLs de datos base64 en el servidor y valida cada fila frente a las dependencias de pasos antes de gastar créditos (límite predeterminado `SMART_BATCH_MAX_ROWS = 20000` filas):

```json
{
  "batchConfiguration": "6740a1b2c3d4e5f678901111",
  "name": "Q4 Driver Screening",
  "format": "csv",
  "autoStart": true,
  "content": "documentType,documentNumber\nCC,123456789\nCC,987654321"
}
```

### Paso 5: Generar, enviar por correo y descargar reportes por fila

Una vez que el lote finalice (`GET /v2/smart-batches/{id}/progress` o webhook `smart_batch_batch_completed`):

1. Inspecciona el modelo de datos de reporte compuesto de una fila: `GET /v2/smart-batches/{id}/rows/{rowIndex}/report`.
2. Crea un registro `SmartReport` vinculado a tu plantilla y lote: `POST /v2/smart-reports` con `{ "template": "", "smartBatch": "", "rowIndex": 0, "externalRefId": "row-0", "webhookUrl": "https://..." }`.
3. Renderiza el PDF y el Puntaje de Verificación: `POST /v2/smart-reports/{id}/generate` (admite `rowIndex`, `engine`, `score`, `scoreProfile`).
4. Envía por correo una fila o hasta `50` filas como adjuntos PDF separados: `POST /v2/smart-reports/{id}/send-email` (`{ "recipients": ["client@example.com"], "language": "es", "rowIndex": 0 }` o `"sendAll": true`).
5. Descarga el PDF: `GET /v2/smart-reports/{id}/download` (con `?rowIndex=0` opcional).

---

## Ejemplos completos de código de extremo a extremo

Los ejemplos siguientes listan presets, ejecutan `POST /v2/smart-reports/run`, manejan tanto respuestas síncronas `200` como asíncronas `202` (sondeando `GET /v2/smart-reports/{id}` hasta completarse), inspeccionan `verificationScore` y descargan el PDF finalizado.

#### Node.js

```javascript
import fs from 'node:fs/promises';

const BASE_URL = 'https://api.verifik.co';
const JWT = process.env.VERIFIK_JWT;

if (!JWT) {
  throw new Error('Define VERIFIK_JWT en tu entorno de servidor');
}

const headers = {
  Authorization: `Bearer ${JWT}`,
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers || {}) },
  });
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${payload.code}): ${payload.message}`);
  }
  return { status: res.status, data: payload.data };
}

async function runHeadlessReport() {
  // 1. Descubrir presets y esquema de entrada requerido
  const { data: presets } = await apiFetch('/v2/smart-batch-presets?country=CO&category=citizen');
  const preset = presets.find((p) => p.systemKey === 'co.citizen.comprehensive' && p.available);
  if (!preset) throw new Error('El preset co.citizen.comprehensive no está disponible');

  console.log('Créditos estimados/fila:', preset.inputSchema.estimatedCreditsPerRow);
  console.log('Campos requeridos:', preset.inputSchema.requiredFields.map((f) => f.field));

  // 2. Ejecutar verificación + puntaje + generación de PDF en una sola llamada
  const runRes = await apiFetch('/v2/smart-reports/run', {
    method: 'POST',
    body: JSON.stringify({
      systemKey: preset.systemKey,
      inputs: {
        documentType: 'CC',
        documentNumber: '123456789',
      },
      mode: 'sync',
      generatePdf: true,
      score: true,
      externalRefId: 'case-12345',
      // Sobrescritura opcional de webhook por ejecución:
      // webhookUrl: 'https://api.yourcompany.com/webhooks/verifik-reports',
    }),
  });

  let report = runRes.data.report;
  const reportId = report._id;

  // 3. Si es 202 async (o cambio automático tras >90s), consultar GET /v2/smart-reports/{id}
  if (runRes.status === 202 || runRes.data.mode === 'async') {
    console.log('Reporte encolado en async, sondeando:', runRes.data.pollUrl);
    for (let attempt = 0; attempt < 30; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      const polled = await apiFetch(`/v2/smart-reports/${reportId}`);
      report = polled.data;
      if (['generated', 'sent', 'failed'].includes(report.status)) break;
    }
    if (report.status === 'failed') {
      throw new Error(`Falló el reporte: ${report.error?.message}`);
    }
  }

  console.log('Report ID:', reportId);
  console.log('Verification Score:', report.verificationScoreSummary);

  // 4. Descargar el binario PDF renderizado
  const pdfRes = await fetch(`${BASE_URL}/v2/smart-reports/${reportId}/download`, {
    headers: { Authorization: `Bearer ${JWT}` },
  });
  if (!pdfRes.ok) throw new Error(`Falló la descarga: HTTP ${pdfRes.status}`);

  const pdfBuffer = Buffer.from(await pdfRes.arrayBuffer());
  await fs.writeFile(`smart-report-${reportId}.pdf`, pdfBuffer);
  console.log(`Guardado smart-report-${reportId}.pdf (${pdfBuffer.length} bytes)`);
}

runHeadlessReport().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import os
import time
import requests

BASE_URL = "https://api.verifik.co"
JWT = os.environ["VERIFIK_JWT"]

HEADERS = {
    "Authorization": f"Bearer {JWT}",
    "Content-Type": "application/json",
    "Accept": "application/json",
}

def run_headless_report() -> None:
    # 1. Descubrir presets y campos requeridos
    presets_resp = requests.get(
        f"{BASE_URL}/v2/smart-batch-presets",
        params={"country": "CO", "category": "citizen"},
        headers=HEADERS,
        timeout=30,
    )
    presets_resp.raise_for_status()
    presets = presets_resp.json()["data"]
    preset = next((p for p in presets if p["systemKey"] == "co.citizen.comprehensive" and p["available"]), None)
    if not preset:
        raise RuntimeError("El preset co.citizen.comprehensive no está disponible")

    print("Créditos estimados/fila:", preset["inputSchema"]["estimatedCreditsPerRow"])

    # 2. Ejecutar reporte en modo headless
    run_resp = requests.post(
        f"{BASE_URL}/v2/smart-reports/run",
        headers=HEADERS,
        json={
            "systemKey": preset["systemKey"],
            "inputs": {
                "documentType": "CC",
                "documentNumber": "123456789",
            },
            "mode": "sync",
            "generatePdf": True,
            "score": True,
            "externalRefId": "case-12345",
        },
        timeout=120,
    )
    if run_resp.status_code >= 400:
        raise RuntimeError(f"Error de ejecución {run_resp.status_code}: {run_resp.text}")

    payload = run_resp.json()["data"]
    report = payload["report"]
    report_id = report["_id"]

    # 3. Hacer polling si devolvió 202 Accepted (modo async o respaldo tras >90s)
    if run_resp.status_code == 202 or payload.get("mode") == "async":
        print("Sondeando reporte async:", payload["pollUrl"])
        for _ in range(30):
            time.sleep(4)
            poll_resp = requests.get(f"{BASE_URL}/v2/smart-reports/{report_id}", headers=HEADERS, timeout=30)
            poll_resp.raise_for_status()
            report = poll_resp.json()["data"]
            if report["status"] in ("generated", "sent", "failed"):
                break
        if report["status"] == "failed":
            raise RuntimeError(f"Falló la generación del reporte: {report.get('error')}")

    print("Report ID:", report_id)
    print("Verification Score Summary:", report.get("verificationScoreSummary"))

    # 4. Descargar el archivo PDF
    pdf_resp = requests.get(
        f"{BASE_URL}/v2/smart-reports/{report_id}/download",
        headers={"Authorization": f"Bearer {JWT}"},
        timeout=60,
    )
    pdf_resp.raise_for_status()
    filename = f"smart-report-{report_id}.pdf"
    with open(filename, "wb") as f:
        f.write(pdf_resp.content)
    print(f"Guardado {filename} ({len(pdf_resp.content)} bytes)")

if __name__ == "__main__":
    run_headless_report()
```

#### cURL

```bash
# 1) Listar presets e inspeccionar campos requeridos
curl -sS "https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Accept: application/json"

# 2) Ejecutar SmartReport en modo headless (sync para 1-5 filas)
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "123456789"
    },
    "mode": "sync",
    "generatePdf": true,
    "score": true,
    "externalRefId": "case-12345"
  }'

# 3) Sondear estado si se devolvió HTTP 202 (async)
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 4) Recuperar HTML estructurado + JSON de Puntaje de Verificación
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/html" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 5) Descargar binario PDF
curl -sS -L "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/download" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  --output smart-report.pdf

# 6) Enviar el PDF por correo a los destinatarios
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/send-email" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{"recipients":["client@example.com"],"language":"es"}'
```

---

## Gobernanza Empresarial: Atribución CECO, Team API Keys y Enlaces Firmados

Al automatizar SmartReports en organizaciones multi-país o multi-unidad:

- **Atribución por Centro de Costo (CECO)**: Envía el encabezado `x-cost-center: ` en `POST /v2/smart-reports/run`, `POST /v2/smart-batches` o `POST /v2/smart-reports/:id/send-email` (o usa `defaultCostCenter` en el Sub-Equipo). Tanto llamadas API como créditos medidos de SmartReports se concilian en `GET /v2/usage/cost-center-statement?period=YYYY-MM&format=xlsx`.
- **Team API Keys**: Autenticarse con una llave API de sub-equipo (`POST /v2/teams/:id/api-keys`) asigna la propiedad `team` al reporte generado, aplica su tope mensual y `endpointPolicy`, y exige llaves de equipo si `requireTeamApiKeys: true` está habilitado.
- **Enlaces PDF Firmados de Corta Duración**: Llama `POST /v2/smart-reports/:id/signed-link` (cuerpo `{ "ttlSeconds": 3600 }`, máximo `86400`s) para generar una URL firmada con HMAC-SHA256 (`/v2/smart-reports/:id/download?exp=...&sig=...`) sin exponer JWTs de cliente. Los webhooks de entrega también incluyen `signedDownloadUrl`.
- **Automatización MCP**: Los agentes en `https://ai.verifik.co/mcp` disponen de `smart_report_create_signed_link`, `usage_cost_center_statement` y `staff_audit_logs_list`.

---

## Guía de manejo de errores

Los endpoints de SmartReports validan los esquemas de solicitud con Joi antes de ejecutarse y verifican la propiedad del tenant y las invariantes en tiempo de ejecución durante el procesamiento. Los errores siguen la estructura `{ "message": "...", "code": "..." }`.

### Tabla de referencia de errores

| Estado HTTP | `code` | `message` / Causa | Resolución |
| --- | --- | --- | --- |
| `401` | `Unauthorized` | Encabezado `Authorization: Bearer ` ausente, vencido o inválido. | Renueva o emite un JWT válido por cliente (`POST /v2/auth/...`). |
| `403` | `Forbidden` | Devuelto por `smartReportAuthGuard` de Smart-Agent cuando se llama una ruta de SmartReports/Batch/Template/Preset sin un Bearer JWT por cliente (la ejecución por servicio compartido x402 está bloqueada). | Envía tu propio `Authorization: Bearer ` de cliente. |
| `403` | `Forbidden` | `system_template_readonly` — intento de `PUT`, `DELETE` o escritura `type: "System"` contra una plantilla System integrada. | Clona un preset (`POST /v2/smart-batch-presets/{systemKey}/clone`) o crea una plantilla de cliente (`POST /v2/smart-report-templates`). |
| `404` | `NotFound` | `batch_configuration_not_found`, `preset_not_found`, `template_not_found`, `batch_not_found` o `not_found`. | Verifica que el ID o `systemKey` pertenezca a tu cuenta cliente (o sea un preset/plantilla `"System"` activo). |
| `409` | `MissingParameter` | Falló la validación del esquema Joi (falta `systemKey`/`batchConfigurationId`, faltan `inputs`/`rows`, `mode` inválido o `> 500` filas en `POST /v2/smart-reports/run`). | Corrige la estructura de la solicitud para que coincida con el esquema del endpoint. |
| `409` | `Conflict` | `client_context_required` — el token carece de contexto `clientId` del tenant. | Autentícate con un JWT de cuenta cliente de Verifik. |
| `409` | `Conflict` | `sync_row_limit_exceeded` — se solicitó `mode: "sync"` con `> 5` filas. | Cambia a `"mode": "async"` o utiliza `/v2/smart-batches`. |
| `409` | `Conflict` | `missing_required_inputs (<fields>)` — una o más filas de entrada omiten campos obligatorios de `inputSchema.requiredFields`. | Inspecciona `GET /v2/smart-batch-presets` o `GET /v2/batch-configurations/{id}/input-schema` y proporciona todos los campos requeridos. |
| `409` | `Conflict` | `endpoints_not_in_account <codes>` — uno o más pasos de la configuración/preset no están habilitados para tu cuenta cliente. | Habilita los códigos de funcionalidad listados en tu cuenta cliente de Verifik o elimínalos de tu configuración personalizada. |
| `409` | `Conflict` | `send_all_limit` o `no_pdf_attachments` en `POST /v2/smart-reports/{id}/send-email`. | `sendAll: true` admite como máximo `50` filas por correo; especifica `rowIndex` para lotes mayores. |
| `422` | `UnprocessableEntity` | Falló la validación de esquema Mongoose o restricción de unicidad al persistir una plantilla, configuración, lote o reporte. | Revisa las restricciones de longitud o enumeración en el `message` devuelto. |

### Ejemplos de respuestas de error

#### 403 Guardia del proxy

```json
{
  "code": "Forbidden",
  "message": "SmartReports, SmartReportTemplates, BatchConfigurations, and SmartBatches require your own per-client Verifik Bearer JWT. They are not available through the shared x402 account."
}
```

#### 403 Plantilla del sistema

```json
{
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"value\" must contain at least one of [systemKey, batchConfigurationId]",
  "code": "MissingParameter"
}
```

#### 409 Conflict (Tiempo de ejecución)

```json
{
  "message": "missing_required_inputs (documentType, documentNumber)",
  "code": "Conflict"
}
```

---

## Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Listar plantillas de reporte](/verifik-es/smart-reports/list-report-templates)
- [SmartBatch](/verifik-es/smart-batch)
