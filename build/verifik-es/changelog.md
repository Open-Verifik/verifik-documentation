# Historial de Cambios de API y MCP

> Línea de tiempo de lanzamientos de Verifik APIs, Vivacidad de Documentos, Biometría, SmartReports, SmartAccess OIDC/Passkeys, Verifik MCP y cobertura global.

> Canonical docs: https://docs.verifik.co/verifik-es/changelog/
const palettes = {
    api: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    biometrics: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    liveness: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.15)", border: "rgba(139, 92, 246, 0.36)" },
    mcp: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    coverage: { accent: "#0ea5e9", bg: "rgba(14, 165, 233, 0.14)", border: "rgba(14, 165, 233, 0.34)" },
  };
  const p = palettes[kind] || palettes.api;
  return (

      {children}

  );
};

# Historial de Cambios de API y MCP

Sigue los nuevos endpoints de verificación, mejoras de biometría y antisuplantación, capacidades de orquestación en SmartReports y herramientas para agentes IA en toda la plataforma Verifik.

Las fechas corresponden a cuándo se publicó cada página en esta documentación.

---

## Diciembre 2026 — Documentación Nativa para Agentes, Skills y Laboratorio Interactivo

MCP
Vivacidad de Documentos
API

- **Infraestructura Documental Nativa para Agentes**: Publicamos [`skill.md`](/skill.md), [`llms.txt`](/llms.txt), [`openapi.json`](/openapi.json) y [Agent Skills](/verifik-es/ai/skills/) modulares para que asistentes IA lean espejos Markdown limpios y esquemas exactos sin ruido HTML.
- **Workbench Interactivo en 7 Idiomas**: Actualizamos más de 600 endpoints en español con ``, generación de código en 7 lenguajes, simulador `Probar` (0 créditos) y `Copiar Prompt IA`.
- **Simulador Interactivo de Vivacidad de Documentos**: Lanzamos el [Laboratorio de Calibración de Vivacidad de Documentos](/verifik-es/demos/) para evaluar umbrales `SOFT` / `REGULAR` / `HARD` y respuestas forenses IA en el navegador.
- **Prompts MCP por País**: Agregamos botones de copia de prompt MCP acotado por país en los 51 países y 2 alcances regionales de [SmartCheck](/verifik-es/verificacion-inteligente/).

---

## Diciembre 2026 — Vivacidad de Documentos v2 y Informe Forense IA

Vivacidad de Documentos
Biometría
API

- **Cuatro Pipelines Antisuplantación Independientes**: `POST /v2/document-liveness` (documentado desde noviembre de 2025) cubre **Foto de Pantalla**, **Fotocopia Impresa**, **Sustitución de Retrato** y **Manipulación Digital** en una sola solicitud ([Crear una Validación de Vivacidad de Documento](/verifik-es/resources/crear-una-vivacidad-documento/)).
- **Calibración por Pipeline (`SOFT` / `REGULAR` / `HARD`)**: Configura umbrales independientes (`0.35` / `0.50` / `0.70`) por verificación y controles de advertencias de recorte o escala de grises.
- **`includeForensicReport` opcional**: Incluye un reporte estructurado `forensicAnalysis` (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) sin cargo adicional; pagas los pipelines que activas.
- **Devolución de créditos si la fuente no responde**: si Verifik no puede consultar la fuente principal (errores de validación, `503`, timeouts), los créditos se devuelven y la llamada cuesta `$0`. Una vez solicitada la verificación a la fuente, los créditos se cobran.

---

## Diciembre 2026 — Servidor Público Verifik MCP (`mcp.verifik.co`) y `@verifik/mcp`

MCP
API

- **MCP Hospedado Streamable HTTP**: Lanzamos `https://mcp.verifik.co/mcp` con aislamiento por token Bearer para Claude Code, Cursor, VS Code y clientes MCP personalizados ([Guía de IA y MCP](/verifik-es/ai/mcp/)).
- **Paquete Local (`@verifik/mcp`)**: Ejecuta `npx -y @verifik/mcp` localmente con descubrimiento automático del catálogo en vivo.
- **Descubrimiento Sin Costo**: `verifik_list_catalog` y `verifik_get_feature` permiten inspeccionar parámetros y costos en créditos antes de pedir aprobación humana para llamadas reales.

---

## Diciembre 2026 — Expansión a 51 Países

Cobertura Global

- **Cobertura Global y LATAM**: Ampliamos el catálogo documentado a **51 países y territorios** más **2 alcances regionales/globales (LATAM y Global)** con más de **240 páginas de verificación** en Identidad, Empresas (KYB), Vehículos, Conductores, Antecedentes, Salud, Legal y Votación ([SmartCheck](/verifik-es/verificacion-inteligente/)).

---

## Noviembre 2026 — SmartAccess OIDC, Passkeys FIDO2 y TOTP MFA

API
Biometría

- **OAuth 2.0 / OIDC Estándar**: Agregamos `/.well-known/openid-configuration`, claves rotativas ES256 JWKS (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`) y rotación de refresh tokens ([OIDC y JWKS](/verifik-es/acceso/oidc-y-jwks/)).
- **Passkeys FIDO2 / WebAuthn y TOTP RFC 6238**: Autenticación con Face ID, Touch ID, Windows Hello (`acr: "aal2"`), Magic Links de un solo uso y apps autenticadoras con 10 códigos de recuperación ([Passkeys, Magic Links y MFA](/verifik-es/acceso/passkeys-magic-links-mfa/)).
- **Directorio Unificado y Webhooks Firmados**: APIs de ciclo de vida de usuarios, borrado GDPR, políticas de sesión y webhooks `auth.*` firmados con HMAC-SHA256 ([Usuarios, Sesiones y Webhooks](/verifik-es/acceso/usuarios-sesiones-webhooks/)).

---

## Noviembre 2026 — API Headless de SmartReports y Motor PDF Puppeteer

API
Cobertura Global

- **Ejecución Headless Todo-en-Uno (`POST /v2/smart-reports/run`)**: Ejecuta presets multipaso (`systemKey` o `batchConfigurationId`), calcula `verificationScore`, genera reportes HTML/PDF con Puppeteer o PDFKit, envía correos y dispara webhooks en una sola llamada ([Run a Smart Report](/verifik-es/smart-reports/run-a-smart-report/)).
- **Transición Automática Síncrono a Asíncrono**: Ejecuciones pequeñas (`≤ 5` filas) responden síncronamente en menos de 90s (`200 OK`), mientras lotes mayores pasan automáticamente a `202 Accepted` con URL de consulta y webhooks.

---

## Agosto 2026 — Guía de Requisitos de Imagen Facial

Biometría

- **Requisitos de Captura Facial iBeta Nivel 2**: Publicamos reglas detalladas de calidad (`224×224` px, `≥ 80px` entre pupilas, `±30°` de pose) y códigos de rechazo ([Requisitos de la imagen facial](/verifik-es/requisitos-imagen-facial/)).
