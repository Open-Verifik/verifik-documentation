# Recuperar una respuesta simulada

> Recupera un payload simulado de sandbox, esquema de campos y variantes vacías/faltantes para un código específico de endpoint del catálogo
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-simulated-response/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `code` | `string` | Yes | — | Código del endpoint del catálogo obtenido de Listar respuestas simuladas. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `availability` | `string` | No | `data` | Estado simulado a incluir en sample: "data", "empty" o "missing". Toma por defecto "data". |
| `listSize` | `integer` | No | — | Cantidad de elementos sintéticos a generar para campos de arreglo/lista. Rango válido: 2 a 30. Example: `5`. |

### Example Path Parameters

```json
{
  "code": "code_123456"
}
```

### Example Query

```json
{
  "availability": "data",
  "listSize": 5
}
```

### Sample Responses

#### 200 (Encontrado)

```json
{
  "data": {
    "code": "co_cedula",
    "found": true,
    "name": "Colombia National ID Verification",
    "country": "Colombia",
    "category": "citizen",
    "method": "GET",
    "url": "https://api.verifik.co/v2/co/cedula",
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "availability": "data",
    "outline": {
      "fullName": "string",
      "documentNumber": "string",
      "status": "string"
    },
    "sample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "dataSample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "emptySample": {}
  }
}
```

#### 200 (No encontrado)

```json
{
  "data": {
    "code": "unknown_code",
    "found": false,
    "outline": {},
    "sample": {},
    "note": "No simulated response found in sandbox endpoint inventory for the requested code."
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

#### 409

```json
{
  "message": "\"availability\" must be one of [data, empty, missing]",
  "code": "MissingParameter"
}
```

Recupera la respuesta simulada de sandbox, el esquema de campos (`outline`), `dataSample` y `emptySample` para un código (`code`) de endpoint del catálogo descubierto mediante [Listar respuestas simuladas](/verifik-es/smart-reports/list-simulated-responses). Puedes alternar el estado `sample` devuelto entre registros poblados (`"data"`), coincidencias vacías (`"empty"`) o datos faltantes (`"missing"`), y controlar la cantidad de filas de arreglo con `listSize`.

En diseño de plantillas headless y flujos automatizados de QA, este endpoint te permite validar cómo renderiza tu plantilla casos límite —como tablas vacías, campos opcionales faltantes o arreglos multipágina (`listSize` de `2` a `30`)— antes de guardar o enviar una plantilla a pipelines de producción de `SmartBatch`.

### Notas

- Si `{code}` no está presente en el inventario de sandbox, el endpoint devuelve HTTP `200` con `found: false`, objetos `outline` y `sample` vacíos y una `note` explicativa.
- `listSize` acepta enteros de `2` a `30` y resulta útil para probar paginación PDF multipágina mediante [Descargar muestra de plantilla](/verifik-es/smart-reports/download-template-sample).
- Este endpoint no ejecuta verificaciones en vivo ni consume créditos.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar respuestas simuladas](/verifik-es/smart-reports/list-simulated-responses)
- [Introspeccionar datos de muestra](/verifik-es/smart-reports/introspect-sample-data)
- [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}
```

- Path params: `code`
- Query params: `availability`, `listSize`
