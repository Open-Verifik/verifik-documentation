# Crear una Validación de Vivacidad de Documento

> Ejecuta detección de ataques de presentación en documentos (reproducción en pantalla, copia impresa, sustitución de retrato, manipulación digital) y análisis forense opcional vía POST /v2/document-liveness.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-vivacidad-documento/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

Evalúa una sola imagen de documento de identidad en cualquier combinación de **Reproducción en Pantalla**, **Copia Impresa**, **Sustitución de Retrato** y **Manipulación Digital**, con calibraciones independientes (`SOFT`, `REGULAR`, `HARD`) y un reporte opcional estructurado de **Análisis Forense con IA** (`forensicAnalysis`).

- **Facturación**: Cobro por cada pipeline habilitado (`$0.24` lista, hasta `$0.04` en SmartEnterprise). `includeForensicReport: true` está incluido sin costo adicional (`$0.00`). Ver [Precios y Confiabilidad](/verifik-es/resources/vivacidad-documentos/captura-precios-y-confiabilidad).
- **Cero cobro ante fallos**: Los errores de validación (`4xx`), indisponibilidad (`503`), timeouts (límite 25 s) y desconexiones del cliente nunca se guardan ni se facturan.

### Cabeceras

| Nombre | Valor | Requerido |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Sí |
| `Authorization` | `Bearer <token>` | Sí |

### Parámetros del Cuerpo

| Parámetro | Tipo | Predeterminado | Requerido | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | — | **Sí** | Foto del documento en Base64, data URI (`data:image/...;base64,...`) o URL HTTPS permitida de Verifik (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces). Máximo **`8 MB`** (`JPEG`, `PNG`, `WebP`, `HEIC`). |
| `validateScreenReplay` | `boolean` | `false` | Condicional* | Detecta fotografías tomadas a pantallas, monitores, tabletas o celulares. |
| `validatePrintedCopy` | `boolean` | `false` | Condicional* | Detecta fotocopias e impresiones domésticas o comerciales. |
| `validatePortraitSubstitution` | `boolean` | `false` | Condicional* | Detecta fotos pegadas físicamente o sustituidas digitalmente sobre el documento. |
| `validateDigitalManipulation` | `boolean` | `false` | Condicional* | Detecta textos alterados, fondos clonados y plantillas sintéticas. |
| `screenReplayCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Umbral para pantalla (`SOFT >= 0.35`, `REGULAR >= 0.50`, `HARD >= 0.70`). También se acepta el alias histórico `sreenReplayCalibration`. |
| `printedCopyCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Umbral para copia impresa (`0.35` / `0.50` / `0.70`). |
| `portraitSubstitutionCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Umbral para sustitución de retrato (`0.35` / `0.50` / `0.70`). |
| `digitalManipulationCalibration` | `"SOFT" \| "REGULAR" \| "HARD"` | `"REGULAR"` | No | Umbral para manipulación digital (`0.35` / `0.50` / `0.70`). |
| `ignoreDocumentCroppedValidation` | `boolean` | `false` | No | Omite advertencias informativas `DOCUMENT_CROPPED`. |
| `ignoreColourLessValidation` | `boolean` | `false` | No | Omite advertencias informativas `COLORLESS_DOCUMENT`. |
| `includeForensicReport` | `boolean` | `false` | No | Adjunta el objeto estructurado `forensicAnalysis` (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) sin costo adicional. Aumenta la latencia típica de `~1 s` a `~6 s`. |
| `saveImage` | `boolean` | `false` | No | Guarda la imagen en almacenamiento privado (solo si la evaluación tiene éxito, sujeto a tu política de Retención de Datos). |
| `documentValidationId` | `string` | — | No | ID ObjectId opcional de un `DocumentValidation` de tu cuenta para vincular esta verificación. |

*\*Debes activar al menos uno de los cuatro parámetros `validate*`; de lo contrario la API responde `409 Conflict`.*

### Solicitud

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/document-liveness" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -d '{
    "image": "<base64-o-url-https-permitida>",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayCalibration": "REGULAR",
    "printedCopyCalibration": "REGULAR",
    "portraitSubstitutionCalibration": "HARD",
    "digitalManipulationCalibration": "HARD",
    "includeForensicReport": true,
    "saveImage": false
  }'
```

#### Node.js

```javascript
const fs = require("fs");

async function verificarVivacidadDocumento(rutaImagen) {
  const imageBase64 = fs.readFileSync(rutaImagen).toString("base64");

  const res = await fetch("https://api.verifik.co/v2/document-liveness", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    body: JSON.stringify({
      image: imageBase64,
      validateScreenReplay: true,
      validatePrintedCopy: true,
      validatePortraitSubstitution: true,
      validateDigitalManipulation: true,
      screenReplayCalibration: "REGULAR",
      printedCopyCalibration: "REGULAR",
      portraitSubstitutionCalibration: "HARD",
      digitalManipulationCalibration: "HARD",
      includeForensicReport: true,
      saveImage: false,
    }),
    signal: AbortSignal.timeout(30_000),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(`HTTP ${res.status}: ${err.code} - ${err.message}`);
  }

  return res.json();
}

verificarVivacidadDocumento("./cedula-frente.jpg").then(console.log).catch(console.error);
```

#### Python

```python
import base64
import os
import requests

with open("cedula-frente.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")

response = requests.post(
    "https://api.verifik.co/v2/document-liveness",
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
    },
    json={
        "image": image_b64,
        "validateScreenReplay": True,
        "validatePrintedCopy": True,
        "validatePortraitSubstitution": True,
        "validateDigitalManipulation": True,
        "screenReplayCalibration": "REGULAR",
        "printedCopyCalibration": "REGULAR",
        "portraitSubstitutionCalibration": "HARD",
        "digitalManipulationCalibration": "HARD",
        "includeForensicReport": True,
        "saveImage": False,
    },
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

#### PHP

```php
<?php
$imageBase64 = base64_encode(file_get_contents('cedula-frente.jpg'));

$ch = curl_init('https://api.verifik.co/v2/document-liveness');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . getenv('VERIFIK_TOKEN'),
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'image' => $imageBase64,
        'validateScreenReplay' => true,
        'validatePrintedCopy' => true,
        'validatePortraitSubstitution' => true,
        'validateDigitalManipulation' => true,
        'screenReplayCalibration' => 'REGULAR',
        'printedCopyCalibration' => 'REGULAR',
        'portraitSubstitutionCalibration' => 'HARD',
        'digitalManipulationCalibration' => 'HARD',
        'includeForensicReport' => true,
        'saveImage' => false,
    ]),
]);

$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

func main() {
	imgBytes, err := os.ReadFile("cedula-frente.jpg")
	if err != nil {
		panic(err)
	}

	payload := map[string]any{
		"image":                           base64.StdEncoding.EncodeToString(imgBytes),
		"validateScreenReplay":            true,
		"validatePrintedCopy":             true,
		"validatePortraitSubstitution":    true,
		"validateDigitalManipulation":     true,
		"screenReplayCalibration":         "REGULAR",
		"printedCopyCalibration":          "REGULAR",
		"portraitSubstitutionCalibration": "HARD",
		"digitalManipulationCalibration":  "HARD",
		"includeForensicReport":           true,
		"saveImage":                       false,
	}

	body, _ := json.Marshal(payload)
	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/document-liveness", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))

	client := &http.Client{Timeout: 30 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	out, _ := io.ReadAll(resp.Body)
	fmt.Println(string(out))
}
```

### Respuestas

#### 200 OK (Auténtico)

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "El documento presenta textura física natural, tipografía consistente y retrato intacto sin señales de pantalla ni manipulación digital.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Respuesta especular natural sobre tarjeta física",
        "Tipografía y alineación uniformes"
      ],
      "recommendation": "APPROVE"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:30 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 OK (Fraude detectado)

```json
{
  "id": "DL9X3",
  "data": {
    "_id": "69001b0d3440483cbaae2d69",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": false,
    "imageUrl": null,
    "screenReplayProbability": 0.085,
    "printedCopyProbability": 0.842,
    "portraitSubstitutionProbability": 0.911,
    "digitalManipulationProbability": 0.887,
    "isLive": false,
    "aggregatedScore": 0.085,
    "aggregateWarnings": [],
    "chargesCount": 4,
    "forensicAnalysis": {
      "summary": "Se observa patrón de muaré RGB y marco oscuro de pantalla en el borde superior, indicativos de una fotografía tomada a un monitor.",
      "suspiciousRegions": [
        {
          "region": "Borde superior",
          "finding": "Marco de pantalla LCD visible y brillo de retroiluminación",
          "severity": "HIGH"
        }
      ],
      "visualIndicators": [
        "Cuadrícula de muaré de subpíxeles LCD",
        "Marco de monitor visible"
      ],
      "recommendation": "REJECT"
    }
  },
  "signature": {
    "dateTime": "December 8, 2026 5:31 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 / 409 / 413 / 422

```json
{
  "code": "PayloadTooLarge",
  "message": "IMAGE_TOO_LARGE"
}
```

#### 503 No disponible

```json
{
  "code": "ServiceUnavailable",
  "message": "document_liveness_unavailable"
}
```

### Referencia de Errores

| HTTP | `code` | `message` típico | Significado y acción | ¿Se cobra? |
| :--- | :--- | :--- | :--- | :--- |
| `400` | `BadRequest` | `INVALID_IMAGE_FORMAT` / `invalid_image_url` / `image_fetch_failed` | Formato no soportado, URL fuera de lista permitida o descarga > 10 s. | No |
| `401` | `Unauthorized` | `Authentication required` | Token Bearer ausente o inválido. | No |
| `403` | `Forbidden` | `forbidden` | La cuenta o miembro del equipo no tiene permisos para este servicio. | No |
| `409` | `Conflict` | `At least one validation must be selected` / `insufficient_credits` | Activa al menos un `validate*` o recarga saldo de créditos/equipo. | No |
| `413` | `PayloadTooLarge` | `IMAGE_TOO_LARGE` | La imagen decodificada supera el límite de `8 MB`. | No |
| `422` | `UnprocessableEntity` | `document_liveness_input_blocked` | La imagen enviada no pudo procesarse por restricciones de contenido. | No |
| `503` | `ServiceUnavailable` | `document_liveness_unavailable` | Indisponibilidad transitoria o plazo máximo de 25 s alcanzado. Reintentar con backoff es seguro. | No |
