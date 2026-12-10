# Agent Skills y Documentación Legible por Máquinas

> Dale a Claude Code, Cursor, Codex y Antigravity dominio inmediato de las APIs de Verifik y reglas de seguridad MCP usando docs.verifik.co/skill.md, skills modulares, llms.txt, espejos .md y OpenAPI 3.1.
> Canonical docs: https://docs.verifik.co/verifik-es/ai/skills/

Verifik publica una **Capa de Documentación Nativa para Agentes** para que asistentes de código (Claude Code, Cursor, Codex, VS Code Copilot, Windsurf y Antigravity) descubran endpoints, inspeccionen esquemas exactos, respeten reglas de seguridad de PII/facturación y escriban integraciones listas para producción en un solo turno.

## Skill Raíz Canónico (`skill.md`)

Apunta cualquier agente directamente al skill raíz de Verifik:

```text
https://docs.verifik.co/skill.md
```

### Prompt de Incorporación en Una Línea

Copia y pega este prompt en tu asistente de programación IA para cargar el contexto de Verifik de inmediato:

## Skills Modulares por Dominio

Carga solo el skill del dominio que necesita tu tarea para mantener la ventana de contexto rápida, limpia y enfocada:

    - [verifik-kyc-smartenroll.md](https://docs.verifik.co/skills/verifik-kyc-smartenroll.md): Registros de Aplicación, enlaces reanudables de 30m, puntajes poblados, webhooks y borrado GDPR/Habeas Data.

    - [verifik-kyb-business.md](https://docs.verifik.co/skills/verifik-kyb-business.md): Colombia RUES v3, México SAT/RFC, Brasil CNPJ, Perú SUNAT, Chile SII, UK Companies House, EU VIES y listas OFAC.

    - [verifik-document-liveness.md](https://docs.verifik.co/skills/verifik-document-liveness.md): Foto de pantalla, fotocopia impresa, sustitución de retrato, edición digital, calibraciones SOFT/REGULAR/HARD e informes forenses IA opcionales.

    - [verifik-biometrics-liveness.md](https://docs.verifik.co/skills/verifik-biometrics-liveness.md): Vitalidad facial pasiva, comparación 1:1, comparación con vitalidad, búsqueda 1:N, colecciones, HumanAuthn y OCR SmartScan.

    - [verifik-smartaccess-auth.md](https://docs.verifik.co/skills/verifik-smartaccess-auth.md): OTP sin contraseña, Passkeys, Magic Links, TOTP MFA, OIDC/JWKS y autenticación Step-Up vinculada a acciones.

    - [verifik-smartreports-batch.md](https://docs.verifik.co/skills/verifik-smartreports-batch.md): Presets encadenados, SmartBatch asíncrono/síncrono, motor PDF Puppeteer, puntajes de verificación y webhooks firmados.

    - [verifik-mcp.md](https://docs.verifik.co/skills/verifik-mcp.md): Configuración de MCP hospedado (HTTP) y local (@verifik/mcp), herramientas de descubrimiento gratuitas y guardrails de gasto.

## Artefactos Legibles por Máquinas

| Artefacto | URL | Uso Ideal |
| :--- | :--- | :--- |
| **Skill Raíz** | [`https://docs.verifik.co/skill.md`](/skill.md) | Reglas globales, autenticación, manejo de errores y mapa de skills |
| **Índice LLM** | [`https://docs.verifik.co/llms.txt`](/llms.txt) | Índice curado de documentación con enlaces directos a espejos `.md` |
| **Contexto Completo** | [`https://docs.verifik.co/llms-full.txt`](/llms-full.txt) | Paquete consolidado de las guías principales en un solo archivo Markdown |
| **Hoja de Endpoints** | [`https://docs.verifik.co/llms-api.txt`](/llms-api.txt) | Tabla compacta de más de 600 endpoints verificados con método y ruta |
| **OpenAPI 3.1** | [`https://docs.verifik.co/openapi.json`](/openapi.json) | Especificación OpenAPI 3.1.0 para generación de clientes y pruebas |
| **Espejos `.md` por página** | Agrega `.md` a cualquier ruta (ej. `/verifik-es/biometrics.md`) | Lee cualquier página sin ruido HTML ni JSX |

## Instalación Rápida en tu IDE

#### Claude Code

```bash
# 1. Conectar Verifik MCP (HTTP)
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"

# 2. Guardar el skill raíz para el proyecto
mkdir -p .claude/skills/verifik
curl -sSL https://docs.verifik.co/skill.md -o .claude/skills/verifik/SKILL.md
```

#### Cursor

```bash
# Guardar como regla de Cursor (.cursor/rules/verifik.mdc)
mkdir -p .cursor/rules
curl -sSL https://docs.verifik.co/skill.md -o .cursor/rules/verifik.mdc
```

## Siguientes Pasos

- Crea un token en [Smart-Agent Configuración → API Keys](https://ai.verifik.co/settings/api-key).
- Configura tu cliente MCP en la [Guía de IA y MCP](/verifik-es/ai/mcp/).
- Prueba endpoints en vivo en el [Playground de SmartCheck](https://ai.verifik.co/postman).
