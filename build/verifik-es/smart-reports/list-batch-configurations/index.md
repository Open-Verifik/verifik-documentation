# Listar configuraciones de lote

> Lista las Batch Configurations guardadas en tu cuenta de cliente, con búsqueda y paginación opcionales
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-batch-configurations/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations`

También es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/batch-configurations usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `search` | `string` | No | — | Filtro de nombre sin distinción de mayúsculas aplicado a las configuraciones guardadas. Example: `Colombia`. |
| `text` | `string` | No | — | Alias para search. |
| `page` | `integer` | No | — | Número de página (base 1). Cuando se proporciona, habilita los metadatos de paginación (total, limit, page, pages) en la respuesta. |
| `limit` | `integer` | No | — | Número máximo de configuraciones a devolver por página. Example: `20`. |
| `perPage` | `integer` | No | — | Alias para limit. |

### Example Query

```json
{
  "search": "Colombia",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200 con page

```json
{
  "data": [
    {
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
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 sin page

```json
{
  "data": [
    {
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
  ]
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

Lista las `BatchConfiguration` propiedad de tu cuenta de cliente autenticada. Los resultados están delimitados al cliente de tu JWT, ordenados de más reciente a más antiguo (`createdAt` descendente) y devueltos con metadatos `steps.appFeature` populados y precios `ClientFeature` específicos del cliente.

Pasa `page` cuando necesites resultados paginados con los metadatos `total`, `limit`, `page` y `pages`. Omite `page` para recibir directamente en `data` el arreglo coincidente. Listar configuraciones no ejecuta consultas y no consume créditos.

### Notas

- Los resultados se limitan automáticamente al JWT de cliente autenticado y se ordenan del más reciente al más antiguo (`-createdAt`).
- El campo `steps.appFeature` de cada paso se popula y enriquece con los precios `ClientFeature` de tu cuenta cuando están configurados.
- `perPage` es un alias para `limit`, y `text` es un alias para `search`.
- Los metadatos de paginación (`total`, `limit`, `page`, `pages`) solo se incluyen cuando se proporciona `page` en la cadena de consulta.

### Relacionado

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
GET https://api.verifik.co/v2/batch-configurations
```

- Query params: `search`, `text`, `page`, `limit`, `perPage`
