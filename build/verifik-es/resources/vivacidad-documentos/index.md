# Vivacidad de Documentos

> Detección en tiempo real de ataques de presentación (PAD) y manipulación documental. Identifica reproducción en pantalla, copias impresas, sustitución de retrato y ediciones digitales en una sola llamada API.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/vivacidad-documentos/

**Vivacidad de Documentos verifica que la imagen enviada corresponda a un documento físico real y sin alteraciones** — no a una foto tomada a una pantalla, una fotocopia o impresión, una tarjeta con el retrato pegado o una plantilla editada digitalmente.

En una sola solicitud a `POST /v2/document-liveness`, puedes activar cualquier combinación de **cuatro pipelines independientes de anti-spoofing**, ajustar la sensibilidad de cada uno (`SOFT`, `REGULAR`, `HARD`), obtener probabilidades calibradas de `0` a `1` junto con niveles de confianza (`decisionConfidence`) y adjuntar un **Análisis Forense con IA** estructurado (`includeForensicReport: true`) sin costo adicional.

    **¿Listo para tu primera verificación?**
    Envía una imagen en Base64 o una URL permitida a <code>POST /v2/document-liveness</code> — o inspecciona el esquema de forma segura mediante Verifik MCP.

  [Crear una verificación →](/verifik-es/resources/crear-una-vivacidad-documento)

## Qué detecta Vivacidad de Documentos

Cada solicitud evalúa de uno a cuatro pipelines independientes sobre la imagen enviada. Solo pagas **por los pipelines que habilites**.

| Pipeline | Parámetro | Vector de ataque | Qué analiza el detector |
| :--- | :--- | :--- | :--- |
| **Reproducción en pantalla** | `validateScreenReplay` | Fotografiar un documento mostrado en un teléfono, tableta, portátil o monitor | Patrones de muaré (moiré), cuadrículas RGB de subpíxeles, brillo de retroiluminación LCD/OLED, bandas de refresco, marcos de pantalla y reflejos de superficie |
| **Copia impresa** | `validatePrintedCopy` | Presentar una fotocopia a color o blanco y negro o una impresión doméstica en lugar del documento original | Tramas de semitono, textura de fibras de papel, bandas de tóner o tinta, ausencia de reflejo especular de laminado, falta de grosor físico de tarjeta y artefactos de escaneo |
| **Sustitución de retrato** | `validatePortraitSubstitution` | Pegar físicamente, superponer o reemplazar digitalmente la fotografía del rostro en un documento real | Bordes o cortes alrededor del recuadro del retrato, diferencias de ruido/resolución/compresión entre rostro y fondo, marcas de agua u hologramas cortados y dirección de iluminación inconsistente |
| **Manipulación digital** | `validateDigitalManipulation` | Alterar textos (nombre, fecha de nacimiento, número de documento, vencimiento) o crear plantillas sintéticas | Inconsistencias de tipografía, espaciado o línea base, artefactos de clonación, suavizado artificial del fondo detrás de textos alterados y fondos de seguridad manipulados |

> **TIP: Inspección multi-ataque con una sola imagen**
Todos los pipelines habilitados se evalúan en conjunto sobre una única imagen en **~0.5–1.5 segundos** (o **~5–6.5 segundos** cuando solicitas `includeForensicReport: true`). No requiere grabación de video ni retos activos del usuario.

## Cómo encaja en un flujo KYC de extremo a extremo

Vivacidad de Documentos bloquea documentos falsificados o reproducidos **antes** de consumir créditos en consultas a registros gubernamentales o en revisión manual:

```text
  [1. Captura foto del documento]
            │
            ▼
  [2. Vivacidad de Documentos] ──► Rechaza pantallas, impresiones, retratos cambiados y ediciones
            │                      (Análisis Forense opcional para revisión manual y auditoría)
            ▼
  [3. SmartScan / OCR]         ──► Extrae campos estructurados (nombre, número, fecha, MRZ)
            │
            ▼
  [4. Vivacidad Facial y       ──► Confirma que la selfie real (iBeta Nivel 2) coincide con el retrato
      Comparación 1:1]
            │
            ▼
  [5. SmartCheck / Registros   ──► Valida la identidad extraída contra fuentes oficiales
      Gubernamentales]
```

- Combínalo con **[SmartScan](/verifik-es/escaneo-inteligente)** para extraer datos estructurados tras confirmar la autenticidad física, o re-ejecuta Vivacidad de Documentos directamente sobre cualquier registro existente de SmartScan pasando `documentValidationId` en `POST /v2/document-liveness` (vincula y actualiza `DocumentValidation.documentLiveness` y puede emitir webhooks `document_liveness_completed` / `document_liveness_failed`).
- Combínalo con **[Vivacidad Facial](/verifik-es/deteccion-vitalidad)** y **[Comparación con Vivacidad](/verifik-es/comparar-con-deteccion-vitalidad)** para validar que el titular en vivo coincide con el retrato del documento.
- O ejecuta todo el flujo llave en mano con **[SmartEnroll](/verifik-es/smartenroll)**. Cuando `projectFlow.documents.documentLiveness.enabled` está activo en el Paso 2 de SmartEnroll:
  - Si se detecta falsificación (`isLive: false`), Verifik envía el webhook **`onboarding_document_liveness_failed`** (con el resumen forense) **antes** de devolver HTTP `409 document_liveness_failed`.
  - Si aprueba (`isLive: true`), el resumen **`documentLiveness`** se adjunta al registro `DocumentValidation` y al payload del webhook `onboarding_document_validation_created`.

## Guías técnicas en profundidad

    - [Puntuación, Calibraciones y Análisis Forense](/verifik-es/resources/vivacidad-documentos/puntuacion-y-analisis-forense): Entiende probabilidades 0–1, umbrales SOFT/REGULAR/HARD, decisionConfidence y el reporte opcional forensicAnalysis.

    - [Captura, Precios, Sandbox y Confiabilidad](/verifik-es/resources/vivacidad-documentos/captura-precios-y-confiabilidad): Requisitos de imagen (límite 8 MB), advertencias de calidad, precios por plan ($0.04–$0.24 por documento), Sandbox, límite de 25s y retención.

## Referencia de la API

| Endpoint | Método | Propósito |
| :--- | :--- | :--- |
| `https://api.verifik.co/v2/document-liveness` | `POST` | Ejecuta Vivacidad de Documentos sobre 1–4 pipelines habilitados con reporte forense opcional |
| `https://api.verifik.co/v2/document-liveness/{id}` | `GET` | Recupera un registro específico (con URL prefirmada si se guardó la imagen) |
| `https://api.verifik.co/v2/document-liveness` | `GET` | Lista y filtra las validaciones de tu cuenta con paginación |
| `https://api.verifik.co/v2/document-liveness/{id}` | `DELETE` | Elimina un registro y borra automáticamente su imagen guardada en almacenamiento privado |

    - [El Objeto de Vivacidad de Documento](/verifik-es/resources/el-objeto-vivacidad-documento): Referencia campo por campo de puntuaciones, probabilidades, calibraciones, advertencias, confianza y forensicAnalysis.

    - [Crear una Validación](/verifik-es/resources/crear-una-vivacidad-documento): Ejecuta una validación en vivo o en Sandbox con ejemplos en cURL, Node.js, Python, PHP y Go más tabla completa de errores.

    - [Recuperar una Validación](/verifik-es/resources/recuperar-una-vivacidad-documento): Consulta una validación individual por ID de 24 caracteres con aislamiento por cliente y URLs prefirmadas.

    - [Listar Validaciones](/verifik-es/resources/listar-todas-las-vivacidades-documentos): Consulta el historial de validaciones con paginación, filtros de resultado y población opcional de relaciones.

    - [Eliminar una Validación](/verifik-es/resources/eliminar-una-vivacidad-documento): Elimina permanentemente un registro y purga cualquier imagen almacenada en almacenamiento privado.

    - [Usar con Verifik MCP](/verifik-es/ai/mcp): Inspecciona el esquema de document-liveness y ejecuta verificaciones o re-análisis mediante verifik_document_liveness y verifik_list_document_liveness.

## Ejemplo real de respuesta

Vista resumida de una respuesta real `200 OK` de `POST /v2/document-liveness` con los cuatro pipelines activos e `includeForensicReport: true`:

```json
{
  "id": "DL9X2",
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "isLive": true,
    "aggregatedScore": 0.7764,
    "chargesCount": 4,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": {
      "summary": "La superficie del documento muestra textura física natural de tarjeta, tipografía coherente y región de retrato intacta sin indicios de pantalla ni manipulación digital.",
      "suspiciousRegions": [],
      "visualIndicators": [
        "Reflejo especular natural sobre tarjeta física",
        "Tipografía y alineación de línea base consistentes"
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
