# Listar respuestas simuladas

> Lista los endpoints del catálogo que cuentan con respuestas simuladas de sandbox preparadas para diseñar plantillas de Smart Report
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-simulated-responses/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | Filtra los endpoints simulados por país. Example: `Colombia`. |
| `q` | `string` | No | — | Cadena de búsqueda para filtrar endpoints por nombre, código o metadatos. Example: `cedula`. |

### Example Query

```json
{
  "country": "Colombia",
  "q": "cedula"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": [
          "documentType",
          "documentNumber"
        ],
        "hasExample": true
      }
    ]
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

Lista los endpoints del catálogo de Verifik que disponen de respuestas simuladas de sandbox preconstruidas en el inventario de diseño de plantillas. Filtra por `country` o consulta de búsqueda (`q`) para descubrir los identificadores `code` de endpoint y los `inputs` esperados.

En constructores de reportes headless y pipelines de agentes de IA, usa este endpoint de descubrimiento del catálogo para seleccionar conjuntos de datos simulados realistas sin ejecutar consultas en vivo facturables ni manipular PII de producción. Pasa cualquier `code` devuelto a [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response) para obtener payloads de muestra para [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data), [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout) o [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html).

### Notas

- Consultar respuestas simuladas no ejecuta consultas en vivo del catálogo ni consume créditos.
- Usa el `code` de cada elemento con [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response) para obtener los payloads completos `dataSample` y `emptySample`.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Recuperar una respuesta simulada](/verifik-es/smart-reports/retrieve-simulated-response)
- [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data)
- [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

- Query params: `country`, `q`
