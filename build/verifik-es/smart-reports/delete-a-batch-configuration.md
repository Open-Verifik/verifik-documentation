# Eliminar una configuración de lote

> Elimina una Batch Configuration de tu cuenta de cliente y recibe el documento eliminado
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/delete-a-batch-configuration/

### Endpoint

**DELETE** `https://api.verifik.co/v2/batch-configurations/{id}`

También es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/batch-configurations/{id} usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de BatchConfiguration a eliminar. |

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
        "appFeature": "65f0a1b2c3d4e5f607182901",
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

Elimina una `BatchConfiguration` propiedad de tu cuenta de cliente. El endpoint elimina el documento de configuración y devuelve el documento eliminado en `data`.

Si `{id}` no existe o pertenece a otra cuenta de cliente, el endpoint devuelve `404` (`not_found`). Eliminar una configuración no ejecuta consultas y no consume créditos.

### Notas

- Eliminar una configuración devuelve el documento eliminado dentro de `data`. Las solicitudes posteriores de `GET`, `PUT` o `DELETE` usando el mismo `{id}` ya no encontrarán el registro (`GET` devuelve `data: null`; `GET /input-schema`, `PUT` y `DELETE` devuelven `404` `not_found`).
- Eliminar una configuración no consume créditos.

### Relacionado

- [Listar configuraciones de lote](/verifik-es/smart-reports/list-batch-configurations)
- [Crear una configuración de lote](/verifik-es/smart-reports/create-a-batch-configuration)
- [Recuperar una configuración de lote](/verifik-es/smart-reports/retrieve-a-batch-configuration)
- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/batch-configurations/{id}
```

- Path params: `id`
