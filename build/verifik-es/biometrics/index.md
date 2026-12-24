# Biometría, HumanID, Vivacidad de Documentos y OCR

> Stack antifraude integral que combina HumanID de conocimiento cero, biometría facial iBeta Nivel 2, Vivacidad de Documentos y OCR SmartScan con APIs CRUD completas.

> Canonical docs: https://docs.verifik.co/verifik-es/biometrics/
const palettes = {
    GET: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    POST: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    PUT: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    DELETE: { accent: "#ef4444", bg: "rgba(239, 68, 68, 0.14)", border: "rgba(239, 68, 68, 0.34)" },
    GUIA: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)", border: "rgba(139, 92, 246, 0.34)" },
    OBJETO: { accent: "#64748b", bg: "rgba(100, 116, 139, 0.14)", border: "rgba(100, 116, 139, 0.32)" },
  };
  const p = palettes[kind] || palettes.GET;
  return (

      {kind}

  );
};

## URL Base y Autenticación
- URL Base: https://api.verifik.co
- Encabezados: Authorization: Bearer , Content-Type: application/json
- Nunca expongas VERIFIK_TOKEN en frontend ni apps móviles.

## Pipeline Antifraude Recomendado (3 Capas)

### Capa 1: HumanID y Biometría Facial
- Detección de vitalidad facial pasiva iBeta Nivel 2: POST /v2/face-recognition/liveness
  Body: { os: "DESKTOP"|"IOS"|"ANDROID", image, liveness_min_score: 0.6 }
- Comparación 1:1 + Vitalidad facial: POST /v2/face-recognition/compare-with-liveness
  Body: { probe, gallery: [idPortraitBase64], search_mode: "ACCURATE", liveness_min_score: 0.6, compare_min_score: 0.75 }
- Búsqueda 1:N (deduplicación): POST /v2/face-recognition/search (o /search-live-face)
- HumanID / HumanAuthn de conocimiento cero (sin almacenar plantillas biométricas):
  - POST /v2/human-id/encrypt | POST /v2/human-id/encrypt-qr-code
  - POST /v2/human-id/decrypt | POST /v2/human-id/preview
- CRUD de recursos:
  - Personas: POST/GET /v2/face-recognition/persons, GET/PUT/DELETE /v2/face-recognition/persons/{id}, GET /v2/face-recognition/persons/lookup
  - Colecciones: POST/GET /v2/face-recognition/collections, GET/PUT/DELETE /v2/face-recognition/collections/{id}
  - Validaciones Biométricas: POST/GET /v2/biometric-validations, GET/PUT/DELETE /v2/biometric-validations/{id}

### Capa 2: Vivacidad de Documentos (Antisuplantación)
- Crear validación: POST /v2/document-liveness
  Body: {
    image: "<base64-o-url-https-permitida>",
    validateScreenReplay: true,
    validatePrintedCopy: true,
    validatePortraitSubstitution: true,
    validateDigitalManipulation: true,
    screenReplayCalibration: "REGULAR",
    printedCopyCalibration: "REGULAR",
    portraitSubstitutionCalibration: "HARD",
    digitalManipulationCalibration: "HARD",
    includeForensicReport: true
  }
- Umbrales de calibración: SOFT >= 0.35, REGULAR >= 0.50, HARD >= 0.70.
- includeForensicReport agrega forensicAnalysis sin cargo adicional (~6s vs ~1s).
- Si Verifik no puede consultar la fuente principal (4xx, 503, timeout), los créditos se devuelven ($0); una vez solicitada la verificación, los créditos se cobran.
- CRUD forense inmutable: POST /v2/document-liveness, GET /v2/document-liveness/{id}, GET /v2/document-liveness, DELETE /v2/document-liveness/{id}.

### Capa 3: Escaneo de Documentos y OCR (SmartScan)
- Escaneo Estudio v3 (OCR entrenado recomendado): POST /v3/ocr/scan-studio
- Scan Agent (OCR por flujo + contraste antifraude PDF417 Colombia): POST /v2/ocr/scan-agent
- Escaneo Prompt (extracción flexible por plantilla): POST /v2/ocr/scan-prompt (+ POST /v2/ocr/scan-prompt/template)
- CRUD de Validaciones de Documentos: POST/GET /v2/document-validations, POST /v2/document-validations/app-registration, GET/PUT/DELETE /v2/document-validations/{id}, PUT /v2/document-validations/{id}/validate

## Seguridad y Descubrimiento
- Inspecciona esquemas y costos primero vía Verifik MCP (verifik_list_catalog -> verifik_get_feature en https://mcp.verifik.co/mcp) o lee https://docs.verifik.co/skills/verifik-biometrics-liveness.md.
- Solicita aprobación humana explícita antes de cualquier llamada que consuma créditos.`;

# Biometría, HumanID, Vivacidad de Documentos y OCR

Detén ataques de presentación, deepfakes, fotos de pantalla, retratos reemplazados y documentos sintéticos con un solo stack de verificación: **HumanID de conocimiento cero y biometría facial iBeta Nivel 2**, **Vivacidad de Documentos en 4 pipelines** y **OCR SmartScan** con APIs CRUD completas.

    - [HumanID y Biometría Facial](/verifik-es/biometrics/humanauthn/): Pruebas faciales HumanAuthn de conocimiento cero (sin guardar plantillas), vitalidad facial pasiva iBeta Nivel 2, comparación 1:1, búsqueda 1:N y CRUD de Personas, Colecciones y Validaciones Biométricas.

    - [Vivacidad de Documentos](/verifik-es/resources/vivacidad-documentos/): Detecta fotos de pantalla, fotocopias impresas, sustitución de retrato y edición digital con calibraciones SOFT/REGULAR/HARD, informe forense IA opcional y devolución de créditos cuando la fuente no responde.

    - [Escaneo de Documentos y OCR](/verifik-es/ocr-engines/escaneo-estudio/): Extrae campos normalizados, MRZ y códigos de barras PDF417 de cédulas colombianas con Escaneo Estudio v3, Scan Agent y Escaneo Prompt, respaldado por CRUD de Validaciones de Documentos.

---

## Por qué los equipos combinan las tres capas

El fraude de identidad rara vez usa un solo vector. Combinar OCR, Vivacidad de Documentos y Biometría Facial cierra cada brecha desde la captura hasta la autenticación continua:

| Capa de Defensa | Vectores Bloqueados | Garantías Clave |
| :--- | :--- | :--- |
| **1. HumanID y Biometría Facial** | Selfies falsas, máscaras impresas, videos en pantalla, impostores, multicuentas y fugas de bases biométricas | PAD pasivo **iBeta Nivel 2** (`ISO 30107 L1/L2`) con una sola imagen, matching 1:1 y 1:N, y **HumanID de conocimiento cero** sin almacenamiento central de plantillas |
| **2. Vivacidad de Documentos** | Fotos de celulares o monitores, fotocopias a color, retratos pegados o editados en Photoshop, textos alterados | Umbrales independientes `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`), **informe forense IA** opcional sin cargo adicional y **devolución de créditos** cuando la fuente no responde (`4xx`/`503`/timeout) |
| **3. Escaneo de Documentos y OCR** | Errores de digitación, anversos adulterados que no coinciden con el código de barras del reverso, fechas sin normalizar | Modelos entrenados **Escaneo Estudio v3**, **Scan Agent** con cruce antifraude PDF417, **Escaneo Prompt** personalizable y registros auditables de `DocumentValidation` |

### Flujo Antifraude de Extremo a Extremo

```mermaid
flowchart LR
  A["1. Captura: Documento Anverso/Reverso + Selfie"] --> B["2. OCR SmartScan: Escaneo Estudio v3 / Scan Agent"]
  B --> C["3. Vivacidad de Documentos: 4 Pipelines PAD + Forense IA"]
  C --> D["4. Biometría Facial: iBeta L2 PAD + Match 1:1 / 1:N"]
  D --> E["5. HumanID / Identidad Verificada"]
```

---

## Capa 1 — HumanID y Biometría Facial

### HumanID / HumanAuthn (Pruebas Faciales de Conocimiento Cero)

Autentica usuarios directamente desde su presencia biométrica viva sin almacenar plantillas biométricas ni vectores faciales en servidores centrales.

| Método | Endpoint / Guía | Recurso |
| :--- | :--- | :--- |
|  | Resumen y comparación con WebAuthn | [Resumen de HumanAuthn](/verifik-es/biometrics/humanauthn/) |
|  | Comparativa de arquitectura | [HumanAuthn vs UR Codes](/verifik-es/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Encriptar HumanID](/verifik-es/biometrics/humanID-encriptar/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [Encriptar HumanID Código QR](/verifik-es/biometrics/humanID-encriptar-codigo-qr/) |
|  | `POST /v2/human-id/decrypt` | [Desencriptar y Verificar HumanID](/verifik-es/biometrics/humanID-desencriptar/) |
|  | `POST /v2/human-id/preview` | [Vista Previa de HumanID](/verifik-es/biometrics/humanID-vista-previa/) |

### Vitalidad Facial, Comparación 1:1 y Búsqueda 1:N

Detección de vitalidad pasiva **iBeta Nivel 2** en una sola captura, verificación retrato-selfie y deduplicación sobre colecciones.

| Método | Endpoint / Guía | Recurso |
| :--- | :--- | :--- |
|  | Reglas de calidad y códigos de rechazo | [Requisitos de la imagen facial](/verifik-es/requisitos-imagen-facial/) |
|  | `POST /v2/face-recognition/liveness` | [Detección de Vitalidad](/verifik-es/deteccion-vitalidad/) |
|  | `POST /v2/face-recognition/liveness-score` | [Puntaje de Vitalidad](/verifik-es/puntaje-vitalidad/) |
|  | `POST /v2/face-recognition/compare` | [Comparación Facial (1:1)](/verifik-es/comparar/) |
|  | `POST /v2/face-recognition/compare-live` | [Comparación Facial En Vivo](/verifik-es/comparar-en-vivo/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [Comparar con Detección de Vitalidad](/verifik-es/comparar-con-deteccion-vitalidad/) |
|  | `POST /v2/face-recognition/search` | [Búsqueda Facial (1:N)](/verifik-es/buscar/) |
|  | `POST /v2/face-recognition/search-live-face` | [Búsqueda Facial 1:N En Vivo](/verifik-es/buscar-cara-en-vivo/) |
|  | `POST /v2/face-recognition/search-active-user` | [Búsqueda de Usuario Activo](/verifik-es/buscar-usuario-activo/) |
|  | `POST /v2/face-recognition/search/crops` | [Búsqueda Facial por Recortes](/verifik-es/buscar-recortes/) |
|  | `POST /v2/face-recognition/verify` | [Verificar Cara (1:1)](/verifik-es/verificar-cara/) |
|  | `POST /v2/face-recognition/face-validation` | [Detección Facial](/verifik-es/biometrics/face-validation/) |

### Personas (CRUD)

Enrola, busca, deduplica y actualiza identidades biométricas registradas.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Resumen del recurso | [Personas](/verifik-es/resources/persons/) |
|  | Referencia de esquema | [El Objeto Persona](/verifik-es/resources/el-objeto-persona/) |
|  | `POST /v2/face-recognition/persons` | [Crear una Persona](/verifik-es/resources/crear-una-persona/) |
|  | `POST /v2/face-recognition/persons/search-live-face` | [Crear una Persona con Detección de Vida](/verifik-es/resources/personas/crear-una-persona-con-deteccion-de-vida/) |
|  | `GET /v2/face-recognition/persons/{id}` | [Recuperar una Persona](/verifik-es/resources/recuperar-una-persona/) |
|  | `GET /v2/face-recognition/persons` | [Listar Todas las Personas](/verifik-es/resources/listar-todas-las-personas/) |
|  | `GET /v2/face-recognition/persons/lookup` | [Buscar una Persona por Nombre](/verifik-es/resources/lookup-a-person/) |
|  | `PUT /v2/face-recognition/persons/{id}` | [Actualizar una Persona](/verifik-es/resources/persons/update-a-person/) |

### Colecciones (CRUD)

Organiza perfiles de `Person` por cliente, país o nivel de riesgo para búsquedas 1:N rápidas.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Referencia de esquema | [El Objeto Colección](/verifik-es/resources/el-objeto-coleccion/) |
|  | `POST /v2/face-recognition/collections` | [Crear una Colección](/verifik-es/resources/crear-una-coleccion/) |
|  | `GET /v2/face-recognition/collections/{id}` | [Recuperar una Colección](/verifik-es/resources/recuperar-una-coleccion/) |
|  | `GET /v2/face-recognition/collections` | [Listar Todas las Colecciones](/verifik-es/resources/colecciones/listar-todas-las-colecciones/) |

### Validaciones Biométricas (CRUD)

Almacena y gestiona sesiones auditables de verificación biométrica en SmartEnroll y llamadas API directas.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Resumen del recurso | [Validaciones Biométricas](/verifik-es/resources/validaciones-biometricas/) |
|  | Referencia de esquema | [El Objeto Validación Biométrica](/verifik-es/resources/el-objeto-validacion-biometrica/) |
|  | `POST /v2/biometric-validations` | [Crear una Validación Biométrica](/verifik-es/resources/crear-una-validacion-biometrica/) |
|  | `GET /v2/biometric-validations/{id}` | [Recuperar una Validación Biométrica](/verifik-es/resources/validaciones-biometricas/recuperar-una-validacion-biometrica/) |
|  | `GET /v2/biometric-validations` | [Listar Todas las Validaciones Biométricas](/verifik-es/resources/listar-todas-las-validaciones-biometricas/) |
|  | `PUT /v2/biometric-validations/{id}` | [Actualizar una Validación Biométrica](/verifik-es/resources/actualizar-una-validacion-biometrica/) |
|  | `DELETE /v2/biometric-validations/{id}` | [Eliminar una Validación Biométrica](/verifik-es/resources/eliminar-una-validacion-biometrica/) |

---

## Capa 2 — Vivacidad de Documentos (Antisuplantación)

Verifica que la foto del documento corresponda a una **tarjeta física genuina** y no a una foto de pantalla, fotocopia a color, retrato sustituido o edición digital. Los registros forenses son inmutables (`POST`, `GET`, `GET ALL`, `DELETE` — sin `PUT`).

| Método | Endpoint / Guía | Recurso |
| :--- | :--- | :--- |
|  | Resumen del producto y capacidades | [Vivacidad de Documentos](/verifik-es/resources/vivacidad-documentos/) |
|  | Umbrales `SOFT` / `REGULAR` / `HARD` y forense IA | [Puntuación y Análisis Forense](/verifik-es/resources/vivacidad-documentos/puntuacion-y-analisis-forense/) |
|  | Precios por documento, informe forense y cuándo se devuelven los créditos | [Captura, Precios y Confiabilidad](/verifik-es/resources/vivacidad-documentos/captura-precios-y-confiabilidad/) |
|  | Referencia de esquema | [El Objeto de Vivacidad de Documento](/verifik-es/resources/el-objeto-vivacidad-documento/) |
|  | `POST /v2/document-liveness` | [Crear una Validación de Vivacidad de Documento](/verifik-es/resources/crear-una-vivacidad-documento/) |
|  | `GET /v2/document-liveness/{id}` | [Recuperar una Validación de Vivacidad de Documento](/verifik-es/resources/recuperar-una-vivacidad-documento/) |
|  | `GET /v2/document-liveness` | [Listar Todas las Vivacidades de Documentos](/verifik-es/resources/listar-todas-las-vivacidades-documentos/) |
|  | `DELETE /v2/document-liveness/{id}` | [Eliminar una Validación de Vivacidad de Documento](/verifik-es/resources/eliminar-una-vivacidad-documento/) |

---

## Capa 3 — Escaneo de Documentos y OCR (SmartScan)

### Motores OCR

Usa **Escaneo Estudio v3** para modelos entrenados de alta precisión, **Scan Agent** para flujos con validación antifraude del código de barras PDF417 colombiano, o **Escaneo Prompt** para plantillas personalizadas por prompt.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Escaneo Estudio (OCR v3)](/verifik-es/ocr-engines/escaneo-estudio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/verifik-es/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Escaneo Prompt](/verifik-es/escaneo-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [Crear una Plantilla de Scan Prompt](/verifik-es/ocr-engines/scan-prompt/crear-una-plantilla-scan-prompt/) |

### Validaciones de Documentos (CRUD)

Crea, consulta, actualiza, valida contra registros oficiales y elimina validaciones de documentos.

| Método | Endpoint | Recurso |
| :--- | :--- | :--- |
|  | Resumen del recurso | [Validaciones de Documentos](/verifik-es/resources/validaciones-documentos/) |
|  | Referencia de esquema | [El Objeto de Validación de Documento](/verifik-es/resources/el-objeto-validacion-documento/) |
|  | `POST /v2/document-validations` | [Crear una Validación de Documento](/verifik-es/resources/crear-una-validacion-documento/) |
|  | `POST /v2/document-validations/app-registration` | [Crear Validación de Documento en Registro](/verifik-es/resources/registros-aplicacion/crear-una-validacion-documento-registro-aplicacion/) |
|  | `GET /v2/document-validations/{id}` | [Recuperar una Validación de Documento](/verifik-es/resources/recuperar-una-validacion-documento/) |
|  | `GET /v2/document-validations` | [Listar todas las Validaciones de Documentos](/verifik-es/resources/listar-todas-las-validaciones-documentos/) |
|  | `PUT /v2/document-validations/{id}` | [Actualizar una Validación de Documento](/verifik-es/resources/actualizar-una-validacion-documento/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Crear una Validación de Nombre](/verifik-es/resources/crear-una-validacion-nombre/) |
|  | `DELETE /v2/document-validations/{id}` | [Eliminar una Validación de Documento](/verifik-es/resources/eliminar-una-validacion-documento/) |

---

## Inicio Rápido para Agentes IA y Laboratorio Interactivo

Copia el prompt a continuación en **Cursor**, **Claude Code**, **VS Code Copilot** o **Codex** para integrar el pipeline de 3 capas sin rutas inventadas:

    - [Laboratorio de Vivacidad de Documentos](/verifik-es/demos/): Activa los 4 pipelines antisuplantación, ajusta umbrales SOFT/REGULAR/HARD e inspecciona respuestas forenses IA de ejemplo.

    - [Demos en Vivo de Biometría y HumanID](https://ai.verifik.co/smart-enroll/demos): Prueba vitalidad facial pasiva iBeta Nivel 2, comparación 1:1, búsqueda 1:N y pruebas HumanID directamente en Smart-Agent.

    - [Conecta Verifik MCP a tu IDE](/verifik-es/ai/mcp/): Descubre esquemas biométricos, de vivacidad y OCR junto con su costo en créditos antes de ejecutar llamadas de producción.
