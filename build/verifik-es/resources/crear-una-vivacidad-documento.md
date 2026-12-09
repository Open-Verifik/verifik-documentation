# Crear una Validación de Vivacidad de Documento

> Ejecuta detección de ataques de presentación en documentos (reproducción en pantalla, copia impresa, sustitución de retrato, manipulación digital) y análisis forense opcional vía POST /v2/document-liveness.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-vivacidad-documento/

### Endpoint

**POST** `https://api.verifik.co/v2/document-liveness`

Evalúa una sola imagen de documento de identidad en cualquier combinación de Reproducción en Pantalla, Copia Impresa, Sustitución de Retrato y Manipulación Digital, con calibraciones independientes (SOFT, REGULAR, HARD) y un reporte opcional estructurado de Análisis Forense con IA (forensicAnalysis).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Foto del documento en Base64, data URI (data:image/...;base64,...) o URL HTTPS permitida de Verifik (cdn.verifik.co, storage.verifik.co, Verifik Spaces). Máximo 8 MB (JPEG, PNG, WebP, HEIC). Example: `<base64-o-url-https-permitida>`. |
| `validateScreenReplay` | `boolean` | Conditional | `false` | Detecta fotografías tomadas a pantallas, monitores, tabletas o celulares. Example: `true`. |
| `validatePrintedCopy` | `boolean` | Conditional | `false` | Detecta fotocopias e impresiones domésticas o comerciales. Example: `true`. |
| `validatePortraitSubstitution` | `boolean` | Conditional | `false` | Detecta fotos pegadas físicamente o sustituidas digitalmente sobre el documento. Example: `true`. |
| `validateDigitalManipulation` | `boolean` | Conditional | `false` | Detecta textos alterados, fondos clonados y plantillas sintéticas. Example: `true`. |
| `screenReplayCalibration` | `"SOFT" | "REGULAR" | "HARD"` | No | `REGULAR` | Umbral para pantalla (SOFT >= 0.35, REGULAR >= 0.50, HARD >= 0.70). También se acepta el alias histórico sreenReplayCalibration. |
| `printedCopyCalibration` | `"SOFT" | "REGULAR" | "HARD"` | No | `REGULAR` | Umbral para copia impresa (0.35 / 0.50 / 0.70). Example: `REGULAR`. |
| `portraitSubstitutionCalibration` | `"SOFT" | "REGULAR" | "HARD"` | No | `REGULAR` | Umbral para sustitución de retrato (0.35 / 0.50 / 0.70). Example: `HARD`. |
| `digitalManipulationCalibration` | `"SOFT" | "REGULAR" | "HARD"` | No | `REGULAR` | Umbral para manipulación digital (0.35 / 0.50 / 0.70). Example: `HARD`. |
| `ignoreDocumentCroppedValidation` | `boolean` | No | `false` | Omite advertencias informativas DOCUMENT_CROPPED. |
| `ignoreColourLessValidation` | `boolean` | No | `false` | Omite advertencias informativas COLORLESS_DOCUMENT. |
| `includeForensicReport` | `boolean` | No | `false` | Adjunta el objeto estructurado forensicAnalysis (summary, suspiciousRegions, visualIndicators, recommendation) sin costo adicional. Aumenta la latencia típica de ~1 s a ~6 s. Example: `true`. |
| `saveImage` | `boolean` | No | `false` | Guarda la imagen en almacenamiento privado (solo si la evaluación tiene éxito, sujeto a tu política de Retención de Datos). Example: `false`. |
| `documentValidationId` | `string` | No | — | ID ObjectId opcional de un DocumentValidation de tu cuenta para vincular esta verificación. |

### Example Request Body

```json
{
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
}
```

### Sample Responses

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

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/document-liveness
```

- Body params: `image`, `validateScreenReplay`, `validatePrintedCopy`, `validatePortraitSubstitution`, `validateDigitalManipulation`, `screenReplayCalibration`, `printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`, `ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`, `includeForensicReport`, `saveImage`, `documentValidationId`
