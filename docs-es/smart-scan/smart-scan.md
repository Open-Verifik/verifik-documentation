---
id: escaneo-inteligente
title: Smart Scan
description: Extracción documental con IA mediante Scan Agent (POST /v2/ocr/scan-agent), Scan Prompt, integración con Vivacidad de Documentos e historial SmartScan (/v2/document-validations).
slug: /escaneo-inteligente
---

# Smart Scan

**Smart Scan** es la suite de Verifik para extracción documental, autenticidad física y auditoría. Combina **Scan Agent** (`POST /v2/ocr/scan-agent`) como motor OCR principal para documentos globales de identidad y empresas, **Scan Prompt** (`POST /v2/ocr/scan-prompt`) para extracción personalizada por plantilla, **Vivacidad de Documentos** (`POST /v2/document-liveness`) contra falsificaciones y la **API de Historial de Validaciones de Documentos** (`/v2/document-validations`) para buscar, filtrar y revisar manualmente escaneos.

:::tip Combina OCR con Vivacidad de Documentos
Antes de extraer campos o consultar registros oficiales, valida que la foto del documento corresponda a una tarjeta física auténtica — y no a una pantalla, fotocopia, retrato sustituido o edición digital — con [Vivacidad de Documentos](/verifik-es/resources/vivacidad-documentos). También puedes re-ejecutar Vivacidad sobre cualquier registro SmartScan existente enviando `documentValidationId`.
:::

---

## Motores OCR

| Motor | Endpoint | Ideal Para | Estado |
| --- | --- | --- | --- |
| **[Scan Agent](/verifik-es/ocr-engines/scan-agent)** *(Recomendado)* | `POST /v2/ocr/scan-agent` | Motor principal para cédulas, pasaportes, licencias, MRZ, código de barras PDF417 colombiano (`colombianBarcodeValidation`) y extracción JSON estructurada | **Principal (Recomendado)** |
| **[Scan Prompt](/verifik-es/escaneo-prompt)** | `POST /v2/ocr/scan-prompt` | Extracción guiada por plantillas y prompts para facturas, certificados, contratos y documentos arbitrarios | **Activo** |
| **[Escaneo Estudio](/verifik-es/ocr-engines/escaneo-estudio)** | `POST /v3/ocr/scan-studio` | Endpoint OCR heredado | **Obsoleto — migrar a Scan Agent** |

### Inicio Rápido: Scan Agent (`POST /v2/ocr/scan-agent`)

```bash
curl -X POST https://api.verifik.co/v2/ocr/scan-agent \
  -H "Authorization: Bearer <tu_token_jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<imagen_frontal_base64>",
    "backImage": "<imagen_reverso_base64>",
    "documentType": "CC",
    "country": "CO"
  }'
```

Consulta la [Referencia de API de Scan Agent](/verifik-es/ocr-engines/scan-agent) para tipos de documentos soportados, esquemas y validación del código PDF417 colombiano.

---

## Historial de Validaciones de Documentos SmartScan (`/v2/document-validations`)

Cada documento procesado por SmartScan o SmartEnroll genera un registro `DocumentValidation` con los campos extraídos, URLs prefirmadas de imagen, resultado de fuentes oficiales y el análisis forense `documentLiveness` vinculado.

### Endpoints Principales

| Método | Endpoint | Propósito |
| --- | --- | --- |
| `GET` | `/v2/document-validations` | Listar y buscar escaneos de documentos con paginación y filtros de vivacidad |
| `GET` | `/v2/document-validations/summary` | Obtener contadores KPI y desglose de aprobados/falsificaciones de Vivacidad |
| `GET` | `/v2/document-validations/:id` | Consultar un escaneo con campos OCR, URLs prefirmadas, validación oficial y `documentLiveness` poblado |
| `PUT` | `/v2/document-validations/:id/manual-verification` | Aprobar o rechazar manualmente una validación de documento |
| `PUT` | `/v2/document-validations/:id/manual-name-review` | Registrar revisión manual de coincidencia de nombres (`namesMatch`, `note`); emite el webhook `document_validation_manual_name_reviewed` |

### Filtros de Consulta en `GET /v2/document-validations`

| Parámetro | Tipo | Descripción |
| --- | --- | --- |
| `search` | `string` | Búsqueda por nombre completo extraído, número de documento o ID de registro |
| `status` | `string` | Filtrar por estado (`VALIDATED`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `ASSESSING`) |
| `documentType` | `string` | Filtrar por tipo de documento (`CC`, `CE`, `PA`, `DNI`, `INE`, `RG`, etc.) |
| `hasDocumentLiveness` | `boolean` | Filtrar registros con (`true`) o sin (`false`) verificación `DocumentLiveness` vinculada |
| `livenessStatus` | `string` | Filtrar por veredicto de Vivacidad: `live`, `spoof` o `none` |
| `page` / `perPage` | `number` | Controles de paginación |

```bash
# Listar escaneos SmartScan donde Vivacidad de Documentos detectó falsificación
curl -X GET "https://api.verifik.co/v2/document-validations?hasDocumentLiveness=true&livenessStatus=spoof&page=1&perPage=20" \
  -H "Authorization: Bearer <tu_token_jwt>"

# Obtener resumen KPI del espacio de trabajo
curl -X GET "https://api.verifik.co/v2/document-validations/summary" \
  -H "Authorization: Bearer <tu_token_jwt>"
```

### Re-ejecutar Vivacidad de Documentos sobre un Escaneo Existente

Para ejecutar o re-ejecutar Vivacidad de Documentos sobre un registro previo de SmartScan, llama a `POST /v2/document-liveness` pasando `documentValidationId`:

```bash
curl -X POST https://api.verifik.co/v2/document-liveness \
  -H "Authorization: Bearer <tu_token_jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<url_prefirmada_verifik_o_base64>",
    "documentValidationId": "674f9e2b1d8c3a001f4b9012",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "includeForensicReport": true
  }'
```

El nuevo registro `DocumentLiveness` se vincula automáticamente a `DocumentValidation.documentLiveness`, actualiza los filtros de SmartScan y despacha `document_liveness_completed` o `document_liveness_failed` a los webhooks suscritos.

---

## SmartScan mediante Verifik MCP

Los agentes de IA conectados a `https://mcp.verifik.co/mcp` pueden consultar y gestionar SmartScan directamente con herramientas dedicadas:
- `verifik_list_document_scans` · `verifik_document_scans_summary` · `verifik_get_document_scan`
- `verifik_manual_verify_scan` · `verifik_manual_name_review`
- `verifik_document_liveness` (compatible con re-ejecución mediante `documentValidationId`)

Consulta la [Guía de IA y MCP](/verifik-es/ai/mcp).

---

## Documentación Relacionada

- [Referencia de API de Scan Agent](/verifik-es/ocr-engines/scan-agent) — Motor OCR principal (`POST /v2/ocr/scan-agent`)
- [Referencia de API de Scan Prompt](/verifik-es/escaneo-prompt) — Extracción basada en plantillas (`POST /v2/ocr/scan-prompt`)
- [Vivacidad de Documentos](/verifik-es/resources/vivacidad-documentos) — Anti-spoofing documental de 4 pipelines
- [El Objeto de Validación de Documento](/verifik-es/resources/el-objeto-validacion-documento) — Esquema completo con `documentLiveness` y `manualReviewLog`
- [Planes y Precios](/verifik-es/planes-y-precios) — Descuentos unificados globales en SmartScan y Vivacidad de Documentos
