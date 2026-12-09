# Recuperar una configuración de lote

> Recupera una única Batch Configuration por ID en tu cuenta de cliente
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-a-batch-configuration/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}`

También es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/batch-configurations/{id} usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de BatchConfiguration obtenido al crear, clonar o listar. |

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
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
        },
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T14:20:00.000Z"
  }
}
```

#### 200 no encontrado

```json
{
  "data": null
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

Recupera una única `BatchConfiguration` por su ObjectId (`{id}`). La consulta está delimitada al JWT de cliente autenticado y devuelve los detalles de `steps.appFeature` populados y enriquecidos con los precios `ClientFeature` de tu cuenta.

Si no existe ninguna configuración coincidente o el ID pertenece a otra cuenta de cliente, el endpoint devuelve HTTP `200` con `data: null`. Leer una configuración no ejecuta consultas y no consume créditos.

### Notas

- Si `{id}` no existe o pertenece a otra cuenta de cliente, este endpoint devuelve HTTP `200` con `{ "data": null }`.
- Verifica `data !== null` en tu integración antes de leer propiedades de `data`.
- Para inspeccionar las entradas requeridas y opcionales resueltas y una carga útil `exampleInput` para una configuración, llama a [Recuperar el esquema de entrada de una configuración](/verifik-es/smart-reports/retrieve-configuration-input-schema).

### Relacionado

- [Recuperar el esquema de entrada de una configuración](/verifik-es/smart-reports/retrieve-configuration-input-schema)
- [Actualizar una configuración de lote](/verifik-es/smart-reports/update-a-batch-configuration)
- [Eliminar una configuración de lote](/verifik-es/smart-reports/delete-a-batch-configuration)
- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
