# IA y MCP

> Conecta Cursor, Claude, VS Code y otros clientes MCP al catálogo público de APIs de Verifik.
> Canonical docs: https://docs.verifik.co/verifik-es/ai/mcp/

Verifik expone su catálogo público de verificación como herramientas de Model Context Protocol (MCP). El servidor descubre las APIs disponibles en tu cuenta, valida los argumentos y envía solicitudes autenticadas a Verifik sin duplicar definiciones de endpoints dentro del agente.

## Qué puedes hacer

- Descubrir las APIs disponibles en tu cuenta con **`verifik_list_catalog`**.
- Consultar campos, método HTTP, esquema y costo en créditos de cualquier endpoint con **`verifik_get_feature`**.
- Ejecutar herramientas de identidad, empresas, vehículos, biometría, documentos y antecedentes disponibles en tu cuenta.
- Usar un servidor Streamable HTTP alojado o un paquete local por stdio.
- Mantener el servidor en modo solo lectura o exigir confirmación explícita para acciones destructivas.

Ambas herramientas de catálogo son gratuitas: inspeccionan metadatos MCP y no llaman a endpoints de verificación con costo.

> **WARNING: Aprobación humana antes de llamadas con costo**
Actualmente no hay un token público general de sandbox documentado. Empieza con el descubrimiento del catálogo y solicita aprobación explícita antes de cualquier llamada de producción que consuma créditos. Nunca imprimas el token, lo subas al repositorio ni lo envíes al navegador.

## Elige cómo conectarte

#### MCP Alojado

Usa el endpoint público Streamable HTTP:

```text
https://mcp.verifik.co/mcp
```

Cada solicitud debe incluir un token de Verifik:

```text
Authorization: Bearer <VERIFIK_API_TOKEN>
```

Ejemplo en Claude Code:

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

El servicio alojado recibe un token por solicitud y no comparte credenciales globales entre clientes.

#### Paquete local

Ejecuta el servidor local por stdio:

```bash
export VERIFIK_API_TOKEN="TU_API_TOKEN"
export VERIFIK_API_BASE="https://api.verifik.co"
npx -y @verifik/mcp
```

El paquete descubre el catálogo al iniciar y actualiza los esquemas automáticamente cuando cambia el catálogo de tu cuenta Verifik.

## Crear un token

1. Inicia sesión en [Smart-Agent](https://ai.verifik.co/settings/api-key).
2. Abre [**Settings → API Tokens**](https://ai.verifik.co/settings/api-key).
3. Crea un token y guárdalo en la configuración segura de tu cliente MCP.

Usa `VERIFIK_API_TOKEN` para MCP y `VERIFIK_API_KEY` o `VERIFIK_TOKEN` en integraciones backend REST. Nunca expongas estas credenciales en JavaScript del navegador.

## Flujo seguro de descubrimiento

Indica al agente seguir esta secuencia:

1. Llamar a `verifik_list_catalog`.
2. Filtrar por país, categoría o código de función si es necesario.
3. Llamar a `verifik_get_feature` para la función seleccionada.
4. Revisar el esquema de entrada y el costo en créditos.
5. Pedir aprobación humana antes de la primera solicitud que consuma créditos.
6. Ejecutar el endpoint seleccionado con argumentos validados.

Usa el **Prompt de integración MCP de Verifik** al inicio de esta página para configurar Cursor, Claude Code, VS Code Copilot o Codex con estas reglas.

## Cursor

Agrega el paquete local en `mcp.json`:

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

## VS Code y GitHub Copilot

Configura el servidor alojado como conexión Streamable HTTP:

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer ${input:verifikToken}"
      }
    }
  }
}
```

Guarda el token mediante el gestor de secretos o entradas de tu cliente; nunca incluyas tokens reales en archivos confirmados en Git.

## Seguridad y filtros

El servidor MCP admite:

- **Modo solo lectura:** `VERIFIK_MCP_READ_ONLY=true`.
- **Filtro por país:** `VERIFIK_MCP_COUNTRY=Colombia,Mexico`.
- **Filtro por categoría:** `VERIFIK_MCP_BASE_CATEGORY=identity,transit`.
- **Lista blanca de funciones:** `VERIFIK_MCP_CODES=feature_code_1,feature_code_2`.
- **Protección destructiva:** las herramientas afectadas requieren `confirm: true`.
- **Límites de salida:** compactación automática de imágenes base64 y respuestas muy grandes.

Acotar la lista de herramientas mejora el rendimiento en clientes que no manejan cientos de herramientas a la vez.

## Productos MCP

Verifik ofrece dos superficies MCP distintas:

| Servidor | Endpoint | Alcance |
| --- | --- | --- |
| MCP del catálogo público | `https://mcp.verifik.co/mcp` | Catálogo de identidad, empresas, vehículos, antecedentes, documentos y biometría de tu cuenta. |
| MCP de SmartReports | `https://ai.verifik.co/mcp` | Operaciones específicas de SmartReports y herramientas de Smart-Agent. |

Usa [MCP y Agentes de IA de SmartReports](/verifik-es/smart-reports/mcp-and-ai-agents) solo para flujos de SmartReports. No sustituyas un endpoint por el otro.

## Siguientes pasos

- [Crear un token API en Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Explorar la guía MCP de SmartReports](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Abrir el servidor MCP público](https://mcp.verifik.co)
- [Ver el paquete `@verifik/mcp`](https://github.com/Open-Verifik/verifik-mcp)
