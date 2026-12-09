# Recuperar el esquema de entrada de una configuración

> Inspecciona los campos requeridos, campos opcionales, JSON Schema, ID de plantilla y entrada de ejemplo de una Batch Configuration
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-configuration-input-schema/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}/input-schema`

También es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/batch-configurations/{id}/input-schema usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de BatchConfiguration a inspeccionar. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "configurationId": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "country": "CO",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "stepCount": 2,
    "estimatedCreditsPerRow": 0.15,
    "requiredFields": [
      {
        "field": "documentType",
        "apiField": "documentType",
        "type": "string",
        "required": true,
        "enum": [
          "CC",
          "CE"
        ]
      },
      {
        "field": "documentNumber",
        "apiField": "documentNumber",
        "type": "string",
        "required": true
      }
    ],
    "optionalFields": [],
    "jsonSchema": {
      "type": "object",
      "properties": {
        "documentType": {
          "type": "string",
          "enum": [
            "CC",
            "CE"
          ]
        },
        "documentNumber": {
          "type": "string"
        }
      },
      "required": [
        "documentType",
        "documentNumber"
      ]
    },
    "exampleInput": {
      "documentType": "CC",
      "documentNumber": "123456789"
    }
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

#### 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

Resuelve el contrato exacto de entrada para una `BatchConfiguration` guardada antes de enviar filas. Este endpoint devuelve `preferredReportTemplate` (recurriendo a la última `SmartReportTemplate` activa vinculada a la configuración), `webhookUrl`, `stepCount`, `estimatedCreditsPerRow`, `requiredFields`, `optionalFields`, un `jsonSchema` estándar y una carga útil `exampleInput` lista para enviar.

El resolvedor omite automáticamente pasos deshabilitados, opciones de `dependencyGroup` inactivas, indicadores internos y campos ya suministrados mediante `parameterDefaults` o encadenamiento de pasos en `visitaFlow` (`{{results.N.field}}`), mientras reasigna los nombres de columnas según `inputFieldMapping`. Esta ruta está registrada antes de `/{id}` para que `/input-schema` se resuelva directamente, y también está disponible como la herramienta MCP `smart_report_get_input_schema`.

### Notas

- Inspeccionar el esquema de entrada no ejecuta consultas y no consume créditos.
- Si `preferredReportTemplate` no está configurado en la configuración, el servidor recurre a la última `SmartReportTemplate` activa vinculada a `{id}` (o `null` si no existe ninguna).
- Cuando `inputFieldMapping` mapea una columna de entrada a un parámetro de API, `requiredFields`, `optionalFields`, `jsonSchema` y `exampleInput` exponen el nombre de columna de entrada mapeado en lugar del nombre de parámetro sin procesar de la API.
- Los valores `{id}` faltantes o pertenecientes a otro cliente devuelven `404` (`not_found`), a diferencia de [Recuperar una configuración de lote](/verifik-es/smart-reports/retrieve-a-batch-configuration) que devuelve `200` con `data: null`.
- Para agentes de IA y pipelines headless, este endpoint corresponde a la herramienta MCP `smart_report_get_input_schema`.

### Relacionado

- [Recuperar una configuración de lote](/verifik-es/smart-reports/retrieve-a-batch-configuration)
- [Clonar un preset de reporte](/verifik-es/smart-reports/clone-a-report-preset)
- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
```

- Path params: `id`
