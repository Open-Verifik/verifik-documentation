# IA y MCP

> Conecta Antigravity, Claude Code, Cursor, VS Code Copilot, Claude Desktop, Windsurf, Codex, ChatGPT y Zed al catálogo de verificación de Verifik, SmartEnroll, SmartScan, Vivacidad de Documentos, Webhooks y MCP Apps mediante OAuth 2.1 o Bearer MCP.
> Canonical docs: https://docs.verifik.co/verifik-es/ai/mcp/

Verifik expone su plataforma de verificación en vivo (**más de 240 endpoints documentados por país en 51 países** para identidad, empresas, tránsito/vehículos, antecedentes y OCR, además de **más de 40 herramientas curadas y de dominio** para SmartEnroll + HumanID, Vivacidad de Documentos, SmartScan, Webhooks, SmartFleet, Planes Unificados, Medios Adversos Globales, Reports B2C y MCP Apps interactivas) a través del **Model Context Protocol (MCP)**.

El servidor MCP descubre las APIs habilitadas en tu cuenta, admite **inicio de sesión en navegador con OAuth 2.1 (PKCE + Registro Dinámico de Clientes)** así como **tokens Bearer**, valida los argumentos localmente y aplica reglas de seguridad y confidencialidad de forma automática.

> **TIP: ¿Buscas también Agent Skills portables y documentación en Markdown puro?**
Consulta la [Guía de Agent Skills](/verifik-es/ai/skills) (`https://docs.verifik.co/skill.md`) o descarga [`/llms.txt`](https://docs.verifik.co/llms.txt), [`/llms-api.txt`](https://docs.verifik.co/llms-api.txt) y [`/openapi.json`](https://docs.verifik.co/openapi.json). Cada página de documentación cuenta también con un espejo en `.md`.

## Instalación en un Clic y Generador Interactivo de Configuración

Configura HTTP Transmitible Alojado (`https://mcp.verifik.co/mcp`) con **OAuth 2.1** o **Bearer Token**, o el paquete local stdio (`npx -y @verifik/mcp`). Activa el **Modo solo lectura** y filtra por país o `base_category` antes de copiar tu configuración o instalar en un clic:

## Prompt Rápido de Integración

Pega este prompt en **Antigravity**, **Cursor**, **Claude Code**, **VS Code Copilot** o **Codex** para que tu agente siga automáticamente las reglas de descubrimiento gratuito y aprobación humana de Verifik:

---

## Autenticación: OAuth 2.1 (PKCE + DCR) y Tokens Bearer

El endpoint MCP alojado (`https://mcp.verifik.co/mcp`) soporta dos modos de autenticación:

### 1. Inicio de Sesión en Navegador con OAuth 2.1 (Recomendado para Clientes Interactivos)
Los clientes MCP modernos (Antigravity, Claude Code, Cursor, VS Code, ChatGPT, Zed) pueden conectarse directamente a `https://mcp.verifik.co/mcp` **sin pegar manualmente un token API**. Verifik expone metadatos estándar OAuth 2.1 con PKCE (`S256`) y Registro Dinámico de Clientes (DCR):

- **Metadatos del Recurso Protegido**: `GET https://mcp.verifik.co/.well-known/oauth-protected-resource`
- **Metadatos del Servidor de Autorización**: `GET https://mcp.verifik.co/.well-known/oauth-authorization-server`
- **Endpoints OAuth**: `/oauth/register` (DCR), `/oauth/authorize` (consentimiento PKCE en navegador), `/oauth/token` (intercambio de código y renovación)
- **Scopes**:
  - `mcp:read` — Acceso de solo lectura (descubrimiento de catálogo, estado de cuenta, listado de proyectos/escaneos/webhooks/planes; bloquea herramientas de escritura)
  - `mcp:verify` — Acceso completo de verificación y gestión (consultas KYC/KYB en vivo, Vivacidad de Documentos, gestión de SmartEnroll y Webhooks)
  - `mcp:sandbox` — Restringe la ejecución al modo sandbox / pruebas sin consumo de créditos cuando esté soportado

### 2. Token API Bearer (Servidores, CI y Stdio Local)
Para agentes servidor a servidor, pipelines CI o stdio local (`npx -y @verifik/mcp`):
1. Abre [API Tokens en Smart-Agent](https://ai.verifik.co/settings/api-key) (**Settings → API Tokens**) y crea un token.
2. Envía `Authorization: Bearer ` (o `x-api-key: `) en solicitudes HTTP alojadas, o define `VERIFIK_API_TOKEN` para stdio local.
3. Recarga créditos en [Facturación y Créditos](https://ai.verifik.co/add-credits) o asigna presupuestos con [Centros de Costo](https://ai.verifik.co/settings/cost-centers).

> **WARNING: Aprobación humana antes de llamadas con costo**
Inicia siempre inspeccionando la cuenta y el catálogo de forma gratuita (`verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature`), y solicita aprobación humana explícita (`AWAITING_HUMAN`) antes de ejecutar cualquier verificación de producción que consuma créditos. Nunca imprimas ni subas `VERIFIK_API_TOKEN` a Git.

---

## Conecta tu Cliente de IA (9 Clientes)

#### Plugin Antigravity

Instala el plugin oficial de **Verifik** desde el **Antigravity Marketplace** sin configuración manual:
- MCP Alojado preconfigurado (`https://mcp.verifik.co/mcp`) con **inicio de sesión OAuth 2.1 en un clic**
- **Agent Skills** integradas para KYC/KYB, Vivacidad de Documentos e integración de SDK
- Renderizado nativo de ambas **MCP Apps interactivas** de Verifik (`ui://verifik/workbench.html` y `ui://reports/vehicle-report.html`)

O configúralo manualmente en tu archivo MCP de Antigravity:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp"
    }
  }
}
```

#### Claude Code

Conéctate con inicio de sesión OAuth 2.1 en un solo comando:

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp
```

O usa un token Bearer con filtros opcionales por país y categoría:

```bash
export VERIFIK_API_TOKEN="TU_API_TOKEN"
claude mcp add --transport http verifik "https://mcp.verifik.co/mcp?country=Colombia,Mexico&base_category=identity,business" \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Cursor

Haz clic en **Instalar en Cursor** en el generador superior, o agrega Verifik a `~/.cursor/mcp.json` (o `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

Para usar un token Bearer en lugar de OAuth 2.1, añade `"headers": { "Authorization": "Bearer TU_VERIFIK_API_TOKEN" }`, o usa stdio local (`"command": "npx"`, `"args": ["-y", "@verifik/mcp"]`).

#### VS Code Copilot

Haz clic en **Instalar en VS Code** arriba, o guarda `.vscode/mcp.json` (OAuth 2.1 funciona directamente sin necesidad de pegar secretos):

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

Si prefieres autenticar con Bearer Token, agrega un input `"promptString"` para `verifikToken` y `"headers": { "Authorization": "Bearer ${input:verifikToken}" }`.

#### Claude Desktop

Conéctate mediante MCP Remoto (OAuth 2.1) en **Settings → Connectors** con `https://mcp.verifik.co/mcp`, o agrega el servidor stdio local en `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "verifik": {
      "command": "npx",
      "args": ["-y", "@verifik/mcp"],
      "env": {
        "VERIFIK_API_TOKEN": "TU_API_TOKEN",
        "VERIFIK_API_BASE": "https://api.verifik.co"
      }
    }
  }
}
```

#### Windsurf

Abre **Settings → Cascade → MCP Servers** y agrega Verifik en `mcp_config.json`:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer TU_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

#### Codex

Registra Verifik MCP en `~/.codex/config.toml`:

```toml
[mcp_servers.verifik]
url = "https://mcp.verifik.co/mcp"
bearer_token_env_var = "VERIFIK_API_TOKEN"
```

O ejecútalo localmente por stdio:

```toml
[mcp_servers.verifik]
command = "npx"
args = ["-y", "@verifik/mcp"]

[mcp_servers.verifik.env]
VERIFIK_API_TOKEN = "TU_API_TOKEN"
VERIFIK_API_BASE = "https://api.verifik.co"
```

#### ChatGPT

1. En ChatGPT **Settings → Connectors / Apps** (Modo Desarrollador), haz clic en **Create Connector**.
2. Ingresa la URL del servidor MCP por HTTP Transmitible:
   ```text
   https://mcp.verifik.co/mcp
   ```
3. Selecciona **OAuth** (inicio de sesión automático mediante PKCE + DCR) o configura autenticación **Bearer** con tu `VERIFIK_API_TOKEN`.

#### Zed

Agrega Verifik en `context_servers` dentro de tu `settings.json` de Zed:

```json
{
  "context_servers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer TU_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

También puedes ejecutarlo por stdio local usando `"command": { "path": "npx", "args": ["-y", "@verifik/mcp"], "env": { "VERIFIK_API_TOKEN": "TU_API_TOKEN" } }`.

---

## Conjuntos de Herramientas Curadas y de Dominio

Además de exponer dinámicamente los **más de 240 endpoints documentados por país en 51 países** habilitados en tu cuenta, `mcp.verifik.co/mcp` incluye herramientas especializadas de plataforma:

| Dominio | Herramientas Expuestas | Capacidades Clave |
| --- | --- | --- |
| **Cuenta y Catálogo (Gratuito)** | `verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature` | Consulta tu plan de suscripción unificado, saldo de créditos, modo sandbox, esquemas exactos y costos en tiempo real |
| **Identidad, Empresas y Medios Adversos** | `verifik_verify_citizen`, `verifik_verify_company`, `verifik_adverse_media`, `verifik_compliance_brief` | Consultas guiadas KYC/KYB + Medios Adversos Globales (`GET /v2/media/google-rss` y Colombia `GET /v2/co/media/adverse`) |
| **Vivacidad de Documentos y Forense** | `verifik_document_liveness`, `verifik_list_document_liveness`, `verifik_get_document_liveness`, `verifik_delete_document_liveness` | Campo canónico `screenReplayCalibration`, calibraciones por pipeline (`printedCopy`, `portraitSubstitution`, `digitalManipulation`), banderas de calidad y re-ejecución sobre SmartScan vía `documentValidationId` |
| **SmartEnroll y HumanID** | `verifik_list_projects`, `verifik_get_project`, `verifik_create_project`, `verifik_update_project`, `verifik_seed_demo_project`, `verifik_list_project_flows`, `verifik_get_project_flow`, `verifik_update_project_flow`, `verifik_list_app_registrations`, `verifik_get_app_registration`, `verifik_app_registration_stats`, `verifik_sync_app_registration`, `verifik_resend_enrollment_link` | Configuración programática de flujos SmartEnroll (`documents.documentLiveness`, `humanAuthn`, `liveness.kycType`, `storage.provider`, `onboardingSettings`), `adminOverride` y reenvío de enlaces |
| **Historial de Documentos SmartScan** | `verifik_list_document_scans`, `verifik_document_scans_summary`, `verifik_get_document_scan`, `verifik_manual_verify_scan`, `verifik_manual_name_review` | Búsqueda y filtrado por `status`, `documentType`, `hasDocumentLiveness`, `livenessStatus` (`live`/`spoof`/`none`), resumen KPI y revisión manual |
| **Webhooks Core y Registro de Entregas** | `verifik_list_webhooks`, `verifik_get_webhook`, `verifik_create_webhook`, `verifik_update_webhook`, `verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_test_webhook`, `verifik_list_webhook_events`, `verifik_get_webhook_event`, `verifik_resend_webhook_event` | Gestión de `/v2/webhooks`, filtros de eventos, pruebas firmadas (`POST /v2/webhooks/test`), rotación de secretos sin interrupciones y reenvío de entregas |
| **Planes Unificados y SmartFleet** | `verifik_list_subscription_plans`, `verifik_get_my_subscription`, `verifik_fleet_list_assets`, `verifik_fleet_list_alerts`, `verifik_fleet_list_watch_rules` | Consulta de planes globales unificados (`SmartBasic`–`SmartEnterprise`), descuentos activos y activos/alertas/reglas de SmartFleet |
| **Reports B2C** | 15 herramientas orientadas al modelo + 4 auxiliares de interfaz | Búsqueda de productos de reportes B2C de vehículos/personas, creación de órdenes, seguimiento, exportación PDF y vista interactiva |

### MCP Apps Interactivas

Los clientes compatibles con la especificación **MCP Apps UI** (como Antigravity y Claude Desktop) renderizan automáticamente las vistas visuales devueltas por Verifik:

- **Verifik Verification Workbench (`ui://verifik/workbench.html`)**: Panel interactivo para inspeccionar tarjetas KYC/KYB, puntuaciones forenses de Vivacidad de Documentos y estado de cuenta.
- **Visor de Reportes Vehiculares (`ui://reports/vehicle-report.html`)**: Expediente vehicular interactivo para consultas Reports B2C (matrícula, seguros, inspecciones, multas y exportación PDF).

---

## Flujo Seguro de Descubrimiento

Indica a cada agente seguir esta secuencia de 6 pasos:

1. Llamar a **`verifik_account_status`** (gratuito) para revisar el plan activo, créditos y modo sandbox.
2. Llamar a **`verifik_list_catalog`** (gratuito) y filtrar por `country`, `baseCategory`, `code` o `smartCheckOnly`.
3. Llamar a **`verifik_get_feature`** (gratuito) para el código de función seleccionado.
4. Revisar el método HTTP exacto, el JSON Schema de entrada y el costo en créditos.
5. Solicitar aprobación humana explícita (`AWAITING_HUMAN`) antes de la primera solicitud que consuma créditos.
6. Ejecutar la herramienta validada manejando los datos personales de forma segura sin registrar documentos ni tokens en logs.

## Banderas de Seguridad y Filtros por Solicitud

Tanto **HTTP Transmitible Alojado** como **Stdio local** permiten acotar el catálogo expuesto para mejorar la precisión y latencia del modelo:

| Filtro | Variable de Entorno (Stdio Local) | Query / Header (HTTP Alojado) | Valores Válidos / Efecto |
| :--- | :--- | :--- | :--- |
| **Modo solo lectura** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` o `x-verifik-read-only: true` | Desactiva todas las herramientas mutantes (`POST`, `PUT`, `PATCH`, `DELETE`) |
| **Filtro por país** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` o `x-verifik-country` | Limita las herramientas del catálogo a los países seleccionados |
| **Filtro por categoría** | `VERIFIK_MCP_BASE_CATEGORY=identity,transit` | `?base_category=identity,transit` o `x-verifik-base-category` | Categorías exactas: `identity`, `business`, `transit`, `background_check`, `verification`, `OCR` |
| **Lista blanca de códigos** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` o `x-verifik-codes` | Expone únicamente los códigos de función aprobados |
| **Solo SmartCheck** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` o `x-verifik-smartcheck-only: true` | Restringe el catálogo a fuentes habilitadas en SmartCheck |

- **Protección destructiva**: Herramientas sensibles (`verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_delete_document_liveness`, `face_recognition_persons_delete`) exigen `confirm: true` y aprobación explícita del usuario.
- **Salidas compactadas**: Imágenes base64 grandes y binarios se compactan automáticamente para proteger la ventana de contexto del agente.

---

## Superficies MCP de Verifik

Verifik ofrece dos endpoints MCP distintos; elige el adecuado para tu flujo:

| Servidor | Endpoint | Alcance |
| :--- | :--- | :--- |
| **MCP de Plataforma y Catálogo Público** | `https://mcp.verifik.co/mcp` | OAuth 2.1 + Bearer; más de 240 endpoints documentados por país en 51 países + SmartEnroll/HumanID, SmartScan, Vivacidad de Documentos, Webhooks, SmartFleet, Planes Unificados, Reports B2C y MCP Apps |
| **MCP de SmartReports** | `https://ai.verifik.co/mcp` | Orquestación de reportes PDF y lotes de SmartReports y Smart-Agent (11 herramientas) |

Usa [MCP y Agentes de IA de SmartReports](/verifik-es/smart-reports/mcp-and-ai-agents) únicamente para flujos de SmartReports. No sustituyas un endpoint por el otro.

## Siguientes Pasos

- [Instalar Agent Skills de Verifik (`skill.md` y skills modulares)](/verifik-es/ai/skills)
- [Crear un token API en Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Probar endpoints en SmartCheck Playground](https://ai.verifik.co/postman)
- [Explorar la guía MCP de SmartReports](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Inspeccionar la especificación OpenAPI 3.1.0](https://docs.verifik.co/openapi.json)
- [Ver `@verifik/mcp` en GitHub](https://github.com/Open-Verifik/verifik-mcp)
