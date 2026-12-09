# Crear una plantilla de reporte

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/create-a-report-template/
Crea una plantilla personalizada de Smart Report propiedad del cliente autenticado. Únicamente `name` es obligatorio; toda la marca, las `sections` de diseño, `reportTheme`, `sampleData` y las opciones del motor PDF son opcionales y pueden actualizarse después con [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template).

En pipelines headless y guiados por IA, usa este endpoint para guardar diseños producidos por [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout), clonar y personalizar una plantilla inicial de [Listar temas iniciales](/verifik-es/smart-reports/list-theme-starters), o aprovisionar plantillas PDF por entorno para pipelines de `SmartBatch` desde código. Guardar una plantilla dispara la generación asíncrona de la miniatura y devuelve **HTTP `200`** (no `201`) con el documento creado en `{ "data": ... }`.

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates
```

El proxy de Smart-Agent (`https://ai.verifik.co`) expone las mismas rutas `/v2/...` y requiere tu propio encabezado `Authorization: Bearer `.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Accept        | `application/json`     |
| Authorization | `Bearer ` |

### Cuerpo

| Nombre                | Tipo             | Requerido | Descripción                                                                                                                                        |
| --------------------- | ---------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                | string           | Sí        | Nombre visible de la plantilla. Máximo `150` caracteres.                                                                                           |
| `description`         | string           | No        | Descripción legible de la plantilla. Máximo `500` caracteres.                                                                                      |
| `batchConfiguration`  | string           | No        | ObjectId de una configuración de `SmartBatch` asociada.                                                                                            |
| `country`             | string           | No        | Identificador o etiqueta del país. Máximo `60` caracteres.                                                                                         |
| `category`            | string           | No        | Dominio de verificación: `"citizen"`, `"company"` o `"vehicle"`.                                                                                   |
| `isActive`            | boolean          | No        | Indica si la plantilla está activa. Toma por defecto `true`.                                                                                       |
| `logo`                | string           | No        | URL del logotipo de marca o URI de datos en base64.                                                                                                |
| `primaryColor`        | string           | No        | Color hexadecimal principal de acento de marca. Toma por defecto `"#4F46E5"`.                                                                       |
| `identityColor`       | string           | No        | Color hexadecimal secundario/de identidad. Toma por defecto `"#000000"`.                                                                           |
| `pageBackgroundColor` | string           | No        | Color hexadecimal de fondo de página. Toma por defecto `"#ffffff"`.                                                                                |
| `header`              | object           | No        | Configuración personalizada de diseño y contenido del encabezado.                                                                                  |
| `footer`              | object           | No        | Configuración personalizada de diseño y contenido del pie de página.                                                                               |
| `legend`              | string           | No        | Texto de leyenda o aviso de cumplimiento al pie. Máximo `2000` caracteres.                                                                         |
| `legendPosition`      | string           | No        | Alineación de la leyenda: `"left"`, `"center"` o `"right"`.                                                                                        |
| `termsAndConditions`  | string           | No        | Texto legal de términos y condiciones. Máximo `4000` caracteres.                                                                                   |
| `termsPosition`       | string           | No        | Alineación de términos: `"left"`, `"center"` o `"right"`.                                                                                          |
| `sections`            | object[]         | No        | Arreglo ordenado de objetos `ReportSection` que definen bloques de contenido y enlaces de datos (ver [Propiedades de `ReportSection`](#propiedades-de-reportsection)). |
| `pageSize`            | string           | No        | Tamaño de papel PDF: `"A4"`, `"Letter"` o `"Legal"`. Toma por defecto `"A4"`.                                                                      |
| `layoutVersion`       | integer          | No        | Versión del renderizador de diseño: `1` o `2`.                                                                                                     |
| `orientation`         | string           | No        | Orientación de página: `"portrait"` o `"landscape"`. Toma por defecto `"portrait"`.                                                                |
| `margins`             | object           | No        | Objeto de márgenes `{ "top": 40, "right": 40, "bottom": 40, "left": 40 }`. Toma por defecto `40` en los cuatro lados.                             |
| `pdfEngine`           | string           | No        | Motor de renderizado PDF: `"puppeteer"` o `"pdfkit"`. Toma por defecto `"puppeteer"`.                                                              |
| `showPageNumbers`     | boolean          | No        | Mostrar números de página en los PDFs renderizados.                                                                                                |
| `pageNumberPosition`  | string           | No        | Posición de número de página: `"top-left"`, `"top-center"`, `"top-right"`, `"bottom-left"`, `"bottom-center"` o `"bottom-right"`.                 |
| `pageNumberDivider`   | boolean / string | No        | Configuración del separador de número de página.                                                                                                   |
| `watermark`           | object           | No        | Ajustes de superposición de marca de agua.                                                                                                         |
| `security`            | object           | No        | Ajustes de cifrado de PDF `{ "enabled": true, "password": "..." }`.                                                                                |
| `signature`           | object           | No        | Configuración del bloque de firma.                                                                                                                 |
| `logoSettings`        | object           | No        | Configuración de tamaño y ubicación del logotipo.                                                                                                  |
| `sheetImages`         | object[]         | No        | Recursos de imagen incrustados en la plantilla. Máximo `12` elementos.                                                                             |
| `customFonts`         | object[]         | No        | Declaraciones de fuentes personalizadas (Google Fonts, URL externa o archivo subido). Máximo `6` elementos.                                        |
| `headerLogos`         | object[]         | No        | Logotipos adicionales mostrados en el encabezado. Máximo `16` elementos.                                                                           |
| `bodyTopPadding`      | number           | No        | Relleno superior aplicado al cuerpo del documento, de `0` a `600`.                                                                                 |
| `sampleData`          | object           | No        | Payload de verificación de muestra (`inputData`, `results`, `batchName`, `rowIndex`) usado como conjunto de respaldo para vistas previas y descargas de muestra. |
| `endpointDesign`      | object           | No        | Metadatos de presentación específicos de endpoint.                                                                                                 |
| `reportTheme`         | string / object  | No        | ID de preset de tema (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) u objeto completo de configuración de tema (ver [Configuración del tema](#configuración-del-tema)). |

#### Propiedades de `ReportSection`

Cada elemento en `sections` describe un bloque del reporte. Entre las propiedades comunes se incluyen `id`, `type`, `order`, `dataPath`, `label`, `staticContent`, `columns`, `columnsPerRow`, `keyOverrides`, `valueRules`, `chartKind`, `style`, `condition` y `frame`.

Los valores admitidos de `type` incluyen:

- **Diseño base**: `header`, `text`, `table`, `field`, `image`, `divider`, `spacer`, `shape`
- **Bloques estructurados**: `dataTable`, `card`, `badge`, `keyValueGrid`, `repeater`, `reportBlocks`, `themeBlock`
- **Bloques de verificación con tema**: `coverPage`, `scoreGauge`, `categoryBreakdown`, `checkTable`, `findings`, `sources`, `sourceCards`

#### Configuración del tema

`reportTheme` acepta ya sea una cadena de preset (`"premium_dark"`, `"light_cards"`, `"editorial"`, `"dashboard"`) o un objeto que contiene:

`{ id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens }`

Al migrar un payload probado en [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html), mueve los campos auxiliares de nivel superior (`scoreScale`, `themeTokens`, `scoreSettings`) dentro de `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled` y `reportTheme.scoreProfile`) antes de guardar.

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch("https://api.verifik.co/v2/smart-report-templates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
    },
    body: JSON.stringify({
      name: "Colombia Driver Onboarding Report",
      description: "Themed driver verification report for fleet onboarding",
      country: "CO",
      category: "citizen",
      isActive: true,
      pageSize: "A4",
      layoutVersion: 2,
      orientation: "portrait",
      margins: { top: 40, right: 40, bottom: 40, left: 40 },
      pdfEngine: "puppeteer",
      primaryColor: "#4F46E5",
      identityColor: "#111827",
      pageBackgroundColor: "#ffffff",
      showPageNumbers: true,
      pageNumberPosition: "bottom-right",
      reportTheme: {
        id: "light_cards",
        scoreEnabled: true,
        scoreProfile: "cabify_driver",
        scoreScale: "percent",
        locale: "es",
        showVerifiedBadge: true,
      },
      sections: [
        {
          id: "sec-header",
          type: "header",
          order: 0,
          label: "Driver Verification Report",
        },
        {
          id: "sec-score",
          type: "scoreGauge",
          order: 1,
          label: "Verification Score",
        },
        {
          id: "sec-subject",
          type: "keyValueGrid",
          order: 2,
          label: "Subject Details",
          dataPath: "inputData",
          columnsPerRow: 2,
        },
      ],
    }),
  });

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$payload = [
    "name" => "Colombia Driver Onboarding Report",
    "description" => "Themed driver verification report for fleet onboarding",
    "country" => "CO",
    "category" => "citizen",
    "isActive" => true,
    "pageSize" => "A4",
    "layoutVersion" => 2,
    "orientation" => "portrait",
    "margins" => ["top" => 40, "right" => 40, "bottom" => 40, "left" => 40],
    "pdfEngine" => "puppeteer",
    "primaryColor" => "#4F46E5",
    "identityColor" => "#111827",
    "pageBackgroundColor" => "#ffffff",
    "showPageNumbers" => true,
    "pageNumberPosition" => "bottom-right",
    "reportTheme" => [
        "id" => "light_cards",
        "scoreEnabled" => true,
        "scoreProfile" => "cabify_driver",
        "scoreScale" => "percent",
        "locale" => "es",
        "showVerifiedBadge" => true,
    ],
    "sections" => [
        [
            "id" => "sec-header",
            "type" => "header",
            "order" => 0,
            "label" => "Driver Verification Report",
        ],
        [
            "id" => "sec-score",
            "type" => "scoreGauge",
            "order" => 1,
            "label" => "Verification Score",
        ],
        [
            "id" => "sec-subject",
            "type" => "keyValueGrid",
            "order" => 2,
            "label" => "Subject Details",
            "dataPath" => "inputData",
            "columnsPerRow" => 2,
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates");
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

url = "https://api.verifik.co/v2/smart-report-templates"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": True,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {"top": 40, "right": 40, "bottom": 40, "left": 40},
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": True,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": True,
        "scoreProfile": "cabify_driver",
        "scoreScale": "percent",
        "locale": "es",
        "showVerifiedBadge": True,
    },
    "sections": [
        {
            "id": "sec-header",
            "type": "header",
            "order": 0,
            "label": "Driver Verification Report",
        },
        {
            "id": "sec-score",
            "type": "scoreGauge",
            "order": 1,
            "label": "Verification Score",
        },
        {
            "id": "sec-subject",
            "type": "keyValueGrid",
            "order": 2,
            "label": "Subject Details",
            "dataPath": "inputData",
            "columnsPerRow": 2,
        },
    ],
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
		"name":                "Colombia Driver Onboarding Report",
		"description":         "Themed driver verification report for fleet onboarding",
		"country":             "CO",
		"category":            "citizen",
		"isActive":            true,
		"pageSize":            "A4",
		"layoutVersion":       2,
		"orientation":         "portrait",
		"margins":             map[string]int{"top": 40, "right": 40, "bottom": 40, "left": 40},
		"pdfEngine":           "puppeteer",
		"primaryColor":        "#4F46E5",
		"identityColor":       "#111827",
		"pageBackgroundColor": "#ffffff",
		"showPageNumbers":     true,
		"pageNumberPosition":  "bottom-right",
		"reportTheme": map[string]interface{}{
			"id":                "light_cards",
			"scoreEnabled":      true,
			"scoreProfile":      "cabify_driver",
			"scoreScale":        "percent",
			"locale":            "es",
			"showVerifiedBadge": true,
		},
		"sections": []map[string]interface{}{
			{"id": "sec-header", "type": "header", "order": 0, "label": "Driver Verification Report"},
			{"id": "sec-score", "type": "scoreGauge", "order": 1, "label": "Verification Score"},
			{"id": "sec-subject", "type": "keyValueGrid", "order": 2, "label": "Subject Details", "dataPath": "inputData", "columnsPerRow": 2},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-report-templates" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": { "top": 40, "right": 40, "bottom": 40, "left": 40 },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "es",
      "showVerifiedBadge": true
    },
    "sections": [
      { "id": "sec-header", "type": "header", "order": 0, "label": "Driver Verification Report" },
      { "id": "sec-score", "type": "scoreGauge", "order": 1, "label": "Verification Score" },
      { "id": "sec-subject", "type": "keyValueGrid", "order": 2, "label": "Subject Details", "dataPath": "inputData", "columnsPerRow": 2 }
    ]
  }'
```

### Respuesta

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report",
    "description": "Themed driver verification report for fleet onboarding",
    "country": "CO",
    "category": "citizen",
    "isActive": true,
    "pageSize": "A4",
    "layoutVersion": 2,
    "orientation": "portrait",
    "margins": {
      "top": 40,
      "right": 40,
      "bottom": 40,
      "left": 40
    },
    "pdfEngine": "puppeteer",
    "primaryColor": "#4F46E5",
    "identityColor": "#111827",
    "pageBackgroundColor": "#ffffff",
    "showPageNumbers": true,
    "pageNumberPosition": "bottom-right",
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "locale": "es",
      "showVerifiedBadge": true
    },
    "sections": [
      {
        "id": "sec-header",
        "type": "header",
        "order": 0,
        "label": "Driver Verification Report"
      },
      {
        "id": "sec-score",
        "type": "scoreGauge",
        "order": 1,
        "label": "Verification Score"
      },
      {
        "id": "sec-subject",
        "type": "keyValueGrid",
        "order": 2,
        "label": "Subject Details",
        "dataPath": "inputData",
        "columnsPerRow": 2
      }
    ],
    "createdAt": "2026-09-10T03:32:00.000Z",
    "updatedAt": "2026-09-10T03:32:00.000Z"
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
  "message": "\"name\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "Validation failed",
  "code": "UnprocessableEntity"
}
```

### Notas

- La creación exitosa devuelve HTTP **`200`** (no `201`) y dispara en segundo plano la generación asíncrona de la miniatura.
- Los campos auxiliares de vista previa de nivel superior (`scoreScale`, `themeTokens`, `scoreSettings`) usados por [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) no se guardan como campos de nivel superior de la plantilla. Ubícalos dentro de `reportTheme` (`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) al persistir una plantilla.
- Guarda el `_id` devuelto para renderizar PDFs de muestra, enviar vistas previas a interesados o adjuntar la plantilla a trabajos automatizados de `SmartBatch`.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar plantillas de reporte](/verifik-es/smart-reports/list-report-templates)
- [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Listar temas iniciales](/verifik-es/smart-reports/list-theme-starters)
