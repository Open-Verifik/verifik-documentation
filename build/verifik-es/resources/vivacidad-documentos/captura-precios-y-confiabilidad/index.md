# Captura, Precios, Sandbox y Confiabilidad

> Requisitos de imagen, buenas prácticas de captura, advertencias de calidad, tabla de precios por plan, Modo Sandbox, límite de 25 s, devolución de créditos cuando la fuente no responde y retención de datos.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/vivacidad-documentos/captura-precios-y-confiabilidad/

Guía operativa y comercial para lograr tasas de aprobación óptimas, facturación predecible y resiliencia en producción con Vivacidad de Documentos.

---

## 1. Requisitos de imagen y preprocesamiento

| Regla | Especificación | Error si no se cumple |
| :--- | :--- | :--- |
| **Entradas aceptadas** | Cadena Base64 pura, data URI (`data:image/...;base64,...`) o URL HTTPS permitida de Verifik (`cdn.verifik.co`, `storage.verifik.co`, Verifik Spaces) | `400:invalid_image_url` (se bloquean URLs arbitrarias por protección SSRF) |
| **Formatos soportados** | `JPEG`, `PNG`, `WebP`, `HEIC` / `HEIF` | `400:INVALID_IMAGE_FORMAT` |
| **Tamaño máximo** | **`8 MB`** en bytes decodificados | `413:IMAGE_TOO_LARGE` |
| **Resolución** | Las imágenes de `<= 1536 px` en su lado mayor se conservan intactas para no difuminar micro-artefactos (muaré, semitonos, bordes); fotos más grandes se escalan automáticamente a `<= 1536 px` | Automático |
| **Timeout de descarga URL** | Tope estricto de **10 segundos** cubriendo conexión, cabeceras y cuerpo completo (0 redirecciones) | `400:image_fetch_failed` |

### Buenas prácticas de captura

- **Ocupa entre el 65% y el 85% del encuadre** sobre una superficie plana, mate y contrastante (evita papel blanco debajo de una tarjeta blanca).
- **Incluye las 4 esquinas completas** — un recorte agresivo dispara `DOCUMENT_CROPPED` y oculta el grosor físico útil para detectar copias impresas.
- **Iluminación difusa y uniforme** — evita el flash directo sobre el retrato o los hologramas.
- **Evita recomprimir en apps de mensajería** — envía el JPEG original de la cámara en lugar de imágenes reenviadas por WhatsApp/Telegram.
- **Nunca pidas fotografiar un PDF en pantalla** — el detector de pantalla está calibrado específicamente para bloquearlo.

---

## 2. Advertencias de calidad y banderas de omisión

| Código de advertencia | Significado | Bandera para omitir |
| :--- | :--- | :--- |
| `DOCUMENT_CROPPED` | Una o más esquinas o bordes del documento aparecen cortados | `ignoreDocumentCroppedValidation: true` |
| `COLORLESS_DOCUMENT` | La imagen aparece monocromática o en escala de grises | `ignoreColourLessValidation: true` |
| `FORENSIC_REPORT_UNAVAILABLE` | Se pidió `includeForensicReport: true`, la decisión tuvo éxito pero el reporte forense tuvo un fallo suave | N/A (informativa) |

> **INFO: Las advertencias son informativas**
`DOCUMENT_CROPPED` y `COLORLESS_DOCUMENT` se reportan en `aggregateWarnings` y en los arreglos de cada pipeline, **sin cambiar `isLive` a `false` por sí solas**. Úsalas para pedir una mejor captura en tu interfaz o alertar a revisores.

---

## 3. Precios por documento y por plan

Vivacidad de Documentos tiene **un solo precio por documento**, que cubre los cuatro pipelines de detección. Cada pipeline que activas cuesta la cuarta parte de ese precio (`chargesCount` de `1` a `4`). El precio se ajusta automáticamente según tu plan Smart activo:

| Plan | Precio / Documento | 1 Pipeline | 2 Pipelines | 3 Pipelines | 4 Pipelines |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pago por uso (Lista)** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** *(Mensual / Anual)* | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** *(Mensual / Anual)* | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** *(Mensual / Anual)* | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** *(Mensual / Anual)* | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

### Reglas de facturación

- **`includeForensicReport: true` no tiene cargo adicional**: pagas los pipelines que activas.
- **Verificación previa de saldo**: Antes de ejecutar la evaluación, la API valida que tus créditos (y el presupuesto de sub-equipo si aplica) cubran el precio de un documento completo, aunque actives menos pipelines. Solo se cobran los pipelines que activas. Si no alcanza, rechaza de inmediato con `409:insufficient_credits` (`$0` cobrado).
- **Devolución de créditos cuando la verificación no puede ejecutarse**: si Verifik no puede consultar la fuente principal (por ejemplo `503` o el límite de 25 s), o la solicitud se rechaza antes de llegar a la fuente (`400`, `409`, `413`, `422`), los créditos se devuelven y la llamada cuesta `$0`. Una vez solicitada la verificación a la fuente, los créditos se cobran.
- **Mínimo un pipeline activo**: Enviar los cuatro `validate*` en `false` devuelve `409:At least one validation must be selected`.

---

## 4. Modo Sandbox (pruebas de integración sin costo)

Cuando tu cuenta o token opera en **Modo Sandbox** (`sandboxMode` / `mode: "sandbox"`), `POST /v2/document-liveness` responde de forma determinística:

- **`$0.00` en créditos** — sin consumo de saldo ni registro de crédito.
- **Sin escrituras en base de datos ni almacenamiento** — no guarda registros ni sube imágenes.
- **Fidelidad completa de contrato** — devuelve `200 OK` con puntuaciones realistas, calibraciones, `chargesCount`, `decisionConfidence`, `rawResponse.sandbox: true` y un objeto `forensicAnalysis` completo cuando se solicita `includeForensicReport: true`.

---

## 5. Latencia, límites fail-fast y estrategia de reintentos

| Métrica / Límite | Valor | Comportamiento |
| :--- | :--- | :--- |
| **Latencia típica (solo decisión)** | `~0.5–1.5 s` | Todos los pipelines activos evaluados en una sola llamada |
| **Latencia típica (con reporte forense)** | `~5.0–6.5 s` | Decisión seguida de generación estructurada del reporte forense |
| **Tope de descarga de URL** | `10 s` estrictos | Cubre conexión, cabeceras y descarga completa del cuerpo |
| **Plazo máximo extremo a extremo** | `25 s` estrictos | Falla limpiamente con `503:document_liveness_unavailable` muy por debajo de timeouts de proxy |
| **Desconexión del cliente** | Aborto inmediato | Si el cliente cierra la conexión HTTP antes de completar, se omiten el guardado y el cobro |

### Política recomendada de reintentos

- **Reintentar** ante `503` (`document_liveness_unavailable`) con backoff exponencial con jitter (1–2 reintentos). Como los fallos nunca se cobran, reintentar `503` es seguro contra cobros duplicados.
- **No reintentar** ante `400`, `401`, `403`, `409`, `413` ni `422` sin corregir la entrada, tamaño de imagen, token o saldo.
- Configura el timeout de tu cliente HTTP en al menos **`15 s`** para llamadas estándar y **`30 s`** cuando actives `includeForensicReport: true`.

---

## 6. Privacidad, retención y almacenamiento de imágenes

- **`saveImage: false` (predeterminado)**: La imagen se evalúa únicamente en memoria y **nunca se sube** a almacenamiento.
- **`saveImage: true`**: Se sube a almacenamiento privado **solo si la evaluación tiene éxito** (evitando PII huérfano ante errores), respetando tu política de [Retención de Datos](/verifik-es/smartenroll/retencion-de-datos).
- **URLs privadas prefirmadas**: En `GET /v2/document-liveness` y `GET /v2/document-liveness/{id}`, `imageUrl` se entrega como URL prefirmada con vigencia limitada.
- **Derecho de supresión**: [`DELETE /v2/document-liveness/{id}`](/verifik-es/resources/eliminar-una-vivacidad-documento) elimina tanto el registro en base de datos como la imagen almacenada.

---

## 7. Uso con Agentes de IA (MCP)

El servidor MCP alojado de Verifik (`https://mcp.verifik.co/mcp`, con OAuth 2.1 o Bearer) y el paquete local (`npx -y @verifik/mcp`) exponen herramientas curadas de Vivacidad de Documentos con validación de esquema y tarifas según tu plan:

- **`verifik_document_liveness`**: Ejecuta Vivacidad de Documentos con `screenReplayCalibration` canónico, calibraciones por pipeline (`printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`), banderas de calidad (`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`), `saveImage`, `includeForensicReport` y `documentValidationId` para re-analizar un escaneo existente de SmartScan.
- **`verifik_list_document_liveness`**, **`verifik_get_document_liveness`** y **`verifik_delete_document_liveness`**: Lista el historial, inspecciona puntuaciones y análisis forense, o elimina permanentemente un registro (`confirm: true`).
- Llama primero gratis a `verifik_account_status` y `verifik_get_feature` (`code: "document-liveness"`) para confirmar la tarifa por documento de tu plan y solicitar aprobación humana antes de ejecutar llamadas con costo.

Consulta la [guía de configuración IA y MCP](/verifik-es/ai/mcp) para conectar Antigravity, Cursor, Claude Code, VS Code o Zed.
