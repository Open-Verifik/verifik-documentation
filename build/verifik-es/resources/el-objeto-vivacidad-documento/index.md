# El Objeto de Vivacidad de Documento

> Referencia completa campo por campo del objeto de Vivacidad de Documento devuelto por la API de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/el-objeto-vivacidad-documento/

El objeto de Vivacidad de Documento representa el resultado completo de las validaciones de autenticidad y manipulación realizadas sobre una imagen de documento mediante [`POST /v2/document-liveness`](/verifik-es/resources/crear-una-vivacidad-documento). Incluye puntuaciones y probabilidades calibradas por pipeline (`1` = documento físico auténtico, `0` = ataque de presentación o manipulación), umbrales de calibración, advertencias de calidad de imagen, veredicto global `isLive`, `decisionConfidence`, `chargesCount` y un reporte opcional `forensicAnalysis`.

## Atributos

### Identificadores y almacenamiento

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `_id` | `string` | Identificador único ObjectId de 24 caracteres hexadecimales del registro. |
| `client` | `string \| object` | ID del cliente propietario (u objeto poblado al usar `populates[]=client`). |
| `appRegistration` | `string \| object` | Referencia opcional al registro `AppRegistration` de SmartEnroll asociado. |
| `documentValidation` | `string` | Referencia opcional a un registro `DocumentValidation` vinculado (mediante `documentValidationId`). |
| `imageSaved` | `boolean` | `true` si se solicitó `saveImage: true` y lo permitió la política de Retención de Datos. |
| `imageUrl` | `string \| null` | URL prefirmada con vigencia limitada para descargar la imagen guardada cuando `imageSaved` es `true`; `null` en caso contrario. |

### Veredicto global y facturación

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `isLive` | `boolean` | Veredicto final de autenticidad. Es `true` **solo** cuando todos los pipelines habilitados cumplen o superan su calibración. |
| `aggregatedScore` | `number` | Probabilidad mínima de vivacidad entre todos los pipelines habilitados (`0`–`1`, redondeada a 4 decimales). |
| `chargesCount` | `number` | Número de pipelines habilitados cobrados (`1`–`4`). Presente en respuestas `POST`. |
| `aggregateWarnings` | `string[]` | Advertencias informativas deduplicadas: `DOCUMENT_CROPPED`, `COLORLESS_DOCUMENT` y/o `FORENSIC_REPORT_UNAVAILABLE`. |

### Configuración y puntuaciones por pipeline

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `validateScreenReplay` | `boolean` | Indica si se habilitó la detección de reproducción en pantalla. |
| `validatePrintedCopy` | `boolean` | Indica si se habilitó la detección de copia impresa. |
| `validatePortraitSubstitution` | `boolean` | Indica si se habilitó la detección de sustitución de retrato. |
| `validateDigitalManipulation` | `boolean` | Indica si se habilitó la detección de manipulación digital. |
| `sreenReplayCalibration` | `string` | Calibración aplicada a pantalla (`SOFT`, `REGULAR`, `HARD`). Se almacena bajo la clave histórica; `POST` acepta `screenReplayCalibration` y `sreenReplayCalibration`. |
| `printedCopyCalibration` | `string` | Calibración aplicada a copia impresa (`SOFT`, `REGULAR`, `HARD`). |
| `portraitSubstitutionCalibration` | `string` | Calibración aplicada a sustitución de retrato (`SOFT`, `REGULAR`, `HARD`). |
| `digitalManipulationCalibration` | `string` | Calibración aplicada a manipulación digital (`SOFT`, `REGULAR`, `HARD`). |
| `ignoreDocumentCroppedValidation` | `boolean` | Indica si se omitieron advertencias `DOCUMENT_CROPPED`. |
| `ignoreColourLessValidation` | `boolean` | Indica si se omitieron advertencias `COLORLESS_DOCUMENT`. |
| `screenReplayScore` / `screenReplayProbability` | `number` | Puntuación/probabilidad de vivacidad (`0`–`1`) para reproducción en pantalla. El campo canónico `screenReplayScore` se expone junto al alias heredado `sreenReplayScore` por compatibilidad retroactiva. |
| `printedCopyScore` / `printedCopyProbability` | `number` | Puntuación/probabilidad de vivacidad (`0`–`1`) para copia impresa. |
| `portraitSubstitutionScore` / `portraitSubstitutionProbability` | `number` | Puntuación/probabilidad de vivacidad (`0`–`1`) para sustitución de retrato. |
| `digitalManipulationScore` / `digitalManipulationProbability` | `number` | Puntuación/probabilidad de vivacidad (`0`–`1`) para manipulación digital. |
| `*Warnings` / `*Errors` | `string[]` | Arreglos de advertencias y errores por pipeline (`screenReplayWarnings`, `printedCopyWarnings`, etc.). |

### Confianza, análisis forense y detalle por pipeline

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `decisionConfidence` | `object` | Confianza calibrada (`0`–`1`) por cada pipeline habilitado más `overall` (confianza mínima). |
| `forensicAnalysis` | `object \| null` | Presente cuando `includeForensicReport: true`: `{ summary, suspiciousRegions: [{ region, finding, severity }], visualIndicators: string[], recommendation: "APPROVE" \| "REVIEW" \| "REJECT" }`. Es `null` si no se pidió o ante fallo suave (`FORENSIC_REPORT_UNAVAILABLE`). |
| `rawResponse` | `object` | Desglose normalizado en respuestas `POST`: `pipeline_results[]` (con valores versionados de `pipeline_name`: `screen-replay_2024-09`, `printed-copy_2024-09`, `portrait-substitution_2024-09`, `digital-manipulation_2025-02`, además de `liveness_score`, `liveness_probability`, `fraud_probability`, `confidence`, `calibration`, `threshold`, `is_live`, `image_quality_warnings`, `status`), `charges_count`, `aggregate_liveness_probability`, `aggregate_is_live`, `aggregate_image_quality_warnings` y `sandbox: true` en Modo Sandbox. |
| `createdAt` / `updatedAt` | `string` | Marcas de tiempo en formato ISO 8601. |

## Ejemplo de objeto

```json
{
  "_id": "69001b0d3440483cbaae2d68",
  "client": "68f18d25aafc7dbd2a0bd416",
  "imageSaved": false,
  "imageUrl": null,
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "sreenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "REGULAR",
  "portraitSubstitutionCalibration": "REGULAR",
  "digitalManipulationCalibration": "REGULAR",
  "ignoreDocumentCroppedValidation": false,
  "ignoreColourLessValidation": false,
  "screenReplayScore": 0.9412,
  "screenReplayProbability": 0.9412,
  "printedCopyScore": 0.7764,
  "printedCopyProbability": 0.7764,
  "portraitSubstitutionScore": 0.9688,
  "portraitSubstitutionProbability": 0.9688,
  "digitalManipulationScore": 0.9521,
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
    "summary": "El documento presenta textura física natural y bordes de retrato intactos, sin patrones de pantalla ni alteraciones digitales.",
    "suspiciousRegions": [],
    "visualIndicators": [
      "Tipografía y alineación consistentes",
      "Respuesta especular natural sobre tarjeta física"
    ],
    "recommendation": "APPROVE"
  },
  "rawResponse": {
    "pipeline_results": [
      {
        "pipeline_name": "screen-replay_2024-09",
        "liveness_score": 0.9412,
        "liveness_probability": "0.9412",
        "fraud_probability": "0.0588",
        "confidence": 0.9412,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "printed-copy_2024-09",
        "liveness_score": 0.7764,
        "liveness_probability": "0.7764",
        "fraud_probability": "0.2236",
        "confidence": 0.8841,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "portrait-substitution_2024-09",
        "liveness_score": 0.9688,
        "liveness_probability": "0.9688",
        "fraud_probability": "0.0312",
        "confidence": 0.9688,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      },
      {
        "pipeline_name": "digital-manipulation_2025-02",
        "liveness_score": 0.9521,
        "liveness_probability": "0.9521",
        "fraud_probability": "0.0479",
        "confidence": 0.9521,
        "calibration": "REGULAR",
        "threshold": 0.5,
        "is_live": true,
        "image_quality_warnings": [],
        "status": "success"
      }
    ],
    "charges_count": 4,
    "aggregate_liveness_probability": "0.7764",
    "aggregate_is_live": true,
    "aggregate_image_quality_warnings": []
  },
  "createdAt": "2026-12-08T17:30:00.000Z",
  "updatedAt": "2026-12-08T17:30:00.000Z"
}
```
