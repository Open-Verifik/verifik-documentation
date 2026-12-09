# Resumen de la API de Verifik

> Vista general de las APIs REST de Verifik — flujos alojados SmartEnroll y SmartAccess, más de 240 APIs independientes, SmartBatch, SmartReports y APIs de gestión.
> Canonical docs: https://docs.verifik.co/verifik-es/api-reference/overview/

> **INFO: Descubrimiento para IA y agentes**
Consulta el mapa completo de la documentación en [`/llms.txt`](https://docs.verifik.co/llms.txt) o conecta tu agente mediante [Verifik MCP](/verifik-es/ai/mcp) (`https://mcp.verifik.co/mcp`) para inspeccionar esquemas y costos en créditos antes de ejecutar cualquier endpoint con costo.

La API REST de Verifik puede integrarse de **cuatro formas**: **Flujos Alojados** para experiencias guiadas de KYC y autenticación, **APIs Independientes** para validar documentos, rostros, personas, empresas, vehículos o listas en una llamada servidor a servidor, **SmartBatch y SmartReports** para encadenar consultas y generar dossiers PDF puntuados, y **APIs de Gestión** para operar proyectos, webhooks, centros de costo, créditos y cumplimiento de privacidad.

Todas comparten autenticación por token Bearer (`Authorization: Bearer

    }
      title="APIs Independientes"
      description="Consulta más de 240 fuentes oficiales por país más Vivacidad de Documentos, Biometría iBeta Nivel 2 y SmartScan OCR."
      link="#apis-independientes"
      cta="Ver APIs independientes"
    />

    }
      title="SmartBatch y SmartReports"
      description="Encadena consultas del catálogo, procesa en cola vía async.verifik.co y genera dossiers HTML/PDF."
      link="#orquestacion-y-reportes"
      cta="Ver lotes y reportes"
    />

    }
      title="Gestión, Facturación y Privacidad"
      description="Administra Proyectos, Flujos, Webhooks, Centros de Costo, Uso/Créditos y borrado GDPR / Ley 1581."
      link="#gestion-facturacion-y-privacidad"
      cta="Ver APIs de gestión"
    />

---

## URLs Base, Autenticación y Respuesta

| Superficie | URL Base | Cabecera Auth | Uso principal |
| :--- | :--- | :--- | :--- |
| **API REST Principal** | `https://api.verifik.co` | `Authorization: Bearer ` | Flujos alojados, consultas por país, biometría, OCR, gestión, créditos y uso |
| **Gateway de Cola Asíncrona** | `https://async.verifik.co` | `Authorization: Bearer ` | Agrega `type=queue` a cualquier ruta del catálogo para encolar y recibir HTTP `202` |
| **Proxy Smart-Agent y Reportes** | `https://ai.verifik.co` | `Authorization: Bearer ` | Mismas rutas `/v2/smart-reports/*` y `/v2/smart-batches/*` con JWT por cliente |
| **Servidor MCP del Catálogo** | `https://mcp.verifik.co/mcp` | `Authorization: Bearer ` | Descubrimiento seguro por cuenta (`verifik_list_catalog`, `verifik_get_feature`) |

Cabecera opcional de asignación de costos: envía `x-cost-center: ` en tus solicitudes para separar el consumo por equipo o país ([Centros de costo](/verifik-es/resources/centros-de-costo)).

Todas las respuestas estándar usan la envoltura firmada:

```json
{
  "id": "REQ_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "December 9, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

| Código | Significado | Causa habitual |
| :--- | :--- | :--- |
| `200` | Éxito | Validación síncrona completada o recurso retornado |
| `202` | Aceptado | Solicitud encolada (`type=queue`) o lote/reporte asíncrono iniciado |
| `401` | No autorizado | Token Bearer faltante, expirado o inválido |
| `403` | Prohibido | Falta permiso de función, restricción de política o código OTP incorrecto |
| `404` | No encontrado | Sin registros en la fuente oficial o ID de recurso inexistente |
| `409` | Conflicto | Parámetro faltante (`MissingParameter`), correo/teléfono ya inscrito o límite síncrono excedido |
| `429` | Demasiadas solicitudes | Límite de tasa o espera entre reenvíos de OTP alcanzado (`Retry-After`) |
| `504` | Tiempo agotado | La fuente oficial externa tardó demasiado en responder |

---

## Flujos Alojados (SmartEnroll y SmartAccess) {#flujos-alojados}

Los flujos alojados son la **ruta más rápida para onboarding y autenticación de usuarios finales**. Verifik gestiona cámara, captura documental, vivacidad facial y de documento, OCR, OTP/passkeys e idioma, y entrega el resultado verificado a tu servidor.

### Cómo funciona

1. **Crear inscripción o reto** — Llama a `POST /v2/app-registrations` con `project`, `projectFlow` y el contacto (`email` o `phone` + `countryCode`). Verifik devuelve un `token` y enlace alojado `link` (vigencia de 120 minutos).
2. **Presentar la interfaz** — Redirige al usuario a `data.link`, intégralo en tu app o usa las rutas de [SmartEnroll Auto-alojado](/verifik-es/smart-enroll-auto-alojado) si controlas la interfaz.
3. **Reanudar sin duplicados** — Nunca vuelvas a llamar `POST /v2/app-registrations` con el mismo correo o teléfono (`409`). Llama a `POST /v2/app-registrations/{id}/resend-link` para emitir un nuevo enlace de 30 minutos.
4. **Consultar resultados y puntajes** — Recibe [Webhooks](/verifik-es/resources/webhooks) o consulta `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation,informationValidation`.

### Endpoints principales

| Endpoint | Método | Propósito |
| :--- | :--- | :--- |
| [`/v2/app-registrations`](/verifik-es/resources/registros-aplicacion/crear-un-registro-aplicacion) | `POST` | Crear un Registro de Aplicación y obtener el enlace alojado SmartEnroll |
| [`/v2/app-registrations/{id}`](/verifik-es/resources/registros-aplicacion/recuperar-un-registro-aplicacion) | `GET` | Consultar estado y puntajes (`compareFaceVerification`, `documentValidation`) |
| [`/v2/app-registrations`](/verifik-es/resources/registros-aplicacion/listar-todos-los-registros-aplicacion) | `GET` | Listar y filtrar inscripciones por proyecto o estado |
| [`/v2/app-registrations/{id}/resend-link`](/verifik-es/resources/registros-aplicacion/reenviar-enlace-registro-aplicacion) | `POST` | Emitir un enlace fresco de continuación (30 minutos) para inscripciones incompletas |
| [`/v2/app-registrations/{id}/sync`](/verifik-es/resources/registros-aplicacion/sincronizar-estado-registro-aplicacion) | `PUT` | Sincronizar estado del registro |
| [`/v3/auth/step-up`](/verifik-es/acceso/autenticacion-step-up) | `POST` | Crear reto AAL2 (Passkey/TOTP) ligado a una acción con prueba ES256 JWKS |

---

## APIs Independientes (Servidor a Servidor) {#apis-independientes}

Las APIs independientes verifican una imagen de documento, selfie, ciudadano, empresa, vehículo o lista restrictiva **en una sola llamada directa**, sin interfaz de usuario de Verifik.

### Antifraude, Biometría, OCR y Comunicación

| Dominio | Endpoints principales | Qué hace |
| :--- | :--- | :--- |
| **Vivacidad de Documentos** | [`POST /v2/document-liveness`](/verifik-es/resources/crear-una-vivacidad-documento) | Detecta reproducción en pantalla, copias impresas, reemplazo de retrato y edición digital con informe forense opcional |
| **Biometría Facial** | [`POST /v2/face-recognition/liveness`](/verifik-es/deteccion-vitalidad) [`POST /v2/face-recognition/compare`](/verifik-es/comparar) [`POST /v2/face-recognition/compare-with-liveness`](/verifik-es/comparar-con-deteccion-vitalidad) [`POST /v2/face-recognition/search`](/verifik-es/buscar) | Vivacidad iBeta Nivel 2, comparación 1:1, comparación con vivacidad, búsqueda 1:N y pruebas ZK [HumanAuthn](/verifik-es/biometrics/humanauthn) |
| **SmartScan OCR** | [`POST /v3/ocr/scan-studio`](/verifik-es/ocr-engines/escaneo-estudio) [`POST /v2/ocr/scan-gpt`](/verifik-es/ocr-engines/scan-gpt) [`POST /v2/ocr/scan-prompt`](/verifik-es/escaneo-prompt) | Extracción estructurada de documentos, lectura frente/reverso y extracción guiada por prompt |
| **Comunicación OTP** | [`POST /v2/communication/email`](/verifik-es/communication/email-otp) [`POST /v2/communication/sms`](/verifik-es/communication/sms) [`POST /v2/communication/whatsapp`](/verifik-es/communication/whatsapp) | Envío de códigos OTP por Email, SMS o WhatsApp (`authentication` / `flow2`) |

### Catálogo por País y Especialidad (240+ fuentes)

| Área | Cobertura principal | Explorar |
| :--- | :--- | :--- |
| **Identidad** | Documentos nacionales, CE/PPT/PEP, identificación tributaria, registro civil, licencias profesionales, IP y teléfono | [Guía eKYC](/verifik-es/identidad/guia-verificacion-identidad-ekyc) · [Colombia ID](/verifik-es/identidad/colombia) |
| **Empresas (KYB)** | Registros mercantiles, DIAN, RUES, VIES UE, SIRENE, Companies House y GLEIF LEI | [Guía KYB](/verifik-es/validacion-empresarial/guia-verificacion-empresarial-kyb) · [RUES v3](/verifik-es/business-validation/rues-complete-v3) |
| **Vehículos** | Matrícula, placa, VIN, SOAT, revisiones técnicas (CITV/RTO/RTM), comparendos SIMIT, captura SAT y recalls | [Guía Vehículos](/verifik-es/validacion-vehiculos/guia-verificacion-vehicular) |
| **Licencias de Manejo** | RUNT Colombia (Premium/Básica), Chile municipal y bloqueos, Perú, Ontario, Florida y Kansas | [Licencias de Manejo](/verifik-es/driver-validation) |
| **Antecedentes y Listas** | Policía, INPEC, Contraloría, Procuraduría, PACO, PEP por país, OFAC, ONU, Interpol, Europol y 100+ listas | [Antecedentes](/verifik-es/services/background-check) |
| **Salud** | SISA (AR), CRM (BR), RNPI (CL), RETHUS/ADRES/RUAF (CO), México, MINSA (PA) y HHS OIG LEIE | [Salud](/verifik-es/health) |
| **Votación y Legal** | Puestos de votación Colombia/India EPIC, abogados, procesos judiciales, SIGEP y COPNIA | [Votación](/verifik-es/voting-records) · [Catálogo SmartCheck](/verifik-es/verificacion-inteligente) |

---

## Orquestación y Reportes (SmartBatch y SmartReports) {#orquestacion-y-reportes}

Cuando necesitas combinar múltiples fuentes oficiales o generar reportes listos para auditoría:

| Capacidad | Endpoints principales | Cuándo usarla |
| :--- | :--- | :--- |
| **Reporte Headless todo en uno** | [`POST /v2/smart-reports/run`](/verifik-es/smart-reports/run-a-smart-report) | Ejecuta un preset (`systemKey`) o configuración, calcula `verificationScore`, genera HTML/PDF, envía correos y dispara webhooks (`sync <= 5` filas, `async > 5`) |
| **Presets y Configuraciones** | `GET /v2/smart-batch-presets` `POST /v2/batch-configurations` | Consulta esquemas requeridos y `estimatedCreditsPerRow` sin gastar créditos ([SmartReports](/verifik-es/smart-reports)) |
| **Cola Asíncrona (1 llamada)** | `https://async.verifik.co/v2/...?type=queue` | Encola cualquier consulta lenta del catálogo (`202 Accepted`) y recibe el resultado por webhook o `GET /v2/smart-batches/{id}` ([Cola Async](/verifik-es/smart-batch/async-queue)) |
| **Lotes masivos** | `POST /v2/smart-batches` `POST /v2/smart-batches/from-file` | Procesa hasta 20,000 filas encadenando resultados (`{{results.N.*}}`) con reintentos y control de costo ([SmartBatch](/verifik-es/smart-batch)) |

---

## Gestión, Facturación y Privacidad {#gestion-facturacion-y-privacidad}

| Recurso | Endpoints principales | Guía |
| :--- | :--- | :--- |
| **Proyectos y Flujos** | `GET/POST /v3/projects` · `PUT /v3/project-flows/{id}` | [Crear Proyecto](/verifik-es/resources/proyectos/crear-un-proyecto) · [Actualizar Flujo](/verifik-es/resources/flujos-de-proyecto/actualizar-un-flujo-de-proyecto) |
| **Webhooks** | `POST /v2/webhooks` | [Webhooks](/verifik-es/resources/webhooks) · [Crear Webhook](/verifik-es/resources/webhooks/crear-un-webhook) |
| **Créditos y Cuenta** | `GET /v2/clients/me` · `GET /v2/credits` | [Información de Cuenta](/verifik-es/informacion-cuenta) · [Créditos](/verifik-es/resources/creditos) |
| **Uso y Centros de Costo** | `GET /v2/usage` (JSON/CSV gratuito, 60 req/min) · `POST /v2/cost-centers` | [API de Uso](/verifik-es/resources/uso) · [Centros de Costo](/verifik-es/resources/centros-de-costo) |
| **Equipos y Accesos** | Sub-equipos, aislamiento por país y permisos | [Equipos y Control de Acceso](/verifik-es/team-and-access/overview-and-roles) |
| **Retención y Supresión** | `GET /v2/data-retention/policy` · `PUT /v2/client-settings/data` · `DELETE /v2/app-registrations/{id}/data` · `POST /v2/data-retention/erase` | [APIs de Retención y Privacidad](/verifik-es/resources/data-retention/data-retention-overview) |

---

## Comparativa y Arquitectura Híbrida

| | Flujos Alojados (`SmartEnroll` / `SmartAccess`) | APIs Independientes | `SmartBatch` y `SmartReports` |
| :--- | :--- | :--- | :--- |
| **Esfuerzo de integración** | Bajo — crea enlace/sesión y recibe webhook | Bajo–Medio — llamada HTTP directa por validación | Bajo–Medio — un preset o configuración |
| **Interfaz para usuario final** | Sí — UI alojada o auto-alojada | No — solo servidor a servidor | No — backend / portal |
| **Múltiples fuentes encadenadas** | Sí — configuradas en Project Flow | Una validación por llamada | Sí — cadenas (`{{results.N.*}}`) + puntaje + PDF |
| **Modo de ejecución** | Asíncrono (ritmo del usuario + webhook) | Síncrono (o `202` en `async.verifik.co`) | Síncrono (`<= 5` filas) o Asíncrono (`> 5` / `type=queue`) |

**¿Puedo combinar varios enfoques?** Sí. El patrón habitual en producción combina **SmartEnroll** en el registro inicial, **Document Liveness** y **Face Search (1:N)** para prevenir fraude y duplicados, **SmartReports** para expedientes KYC/KYB completos en PDF, y **Data Retention + Usage API** para cumplimiento de Ley 1581 / GDPR y control presupuestario.

> **NOTE: Autenticación y Catálogo**
La referencia dedicada de acceso sin contraseña, OIDC/JWKS, Passkeys, Magic Links y Step-Up vive en [Access API](/verifik-es/acceso). Para explorar las 240+ fuentes por país de forma interactiva, abre [SmartCheck](/verifik-es/verificacion-inteligente) o [IA y MCP](/verifik-es/ai/mcp).

---

## Primeros Pasos

    }
      title="Autenticación y Tokens"
      description="Obtén tu JWT Bearer por correo/teléfono o genera llaves API por cuenta en Smart-Agent."
      link="/verifik-es/autenticacion/acceso-con-llave-por-email"
      cta="Obtener token"
    />

    }
      title="Catálogo SmartCheck"
      description="Filtra 51 países y más de 240 endpoints para identidad, empresas, vehículos y antecedentes."
      link="/verifik-es/verificacion-inteligente"
      cta="Explorar SmartCheck"
    />

    }
      title="Configurar Webhooks"
      description="Recibe eventos firmados en tiempo real de SmartEnroll, SmartBatch y SmartAccess."
      link="/verifik-es/resources/webhooks"
      cta="Configurar webhooks"
    />

    }
      title="Conectar IA y MCP"
      description="Permite que Cursor, Claude o VS Code descubran esquemas y costos de créditos con MCP."
      link="/verifik-es/ai/mcp"
      cta="Conectar MCP"
    />
