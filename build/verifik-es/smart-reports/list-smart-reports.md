# Listar Smart Reports

> Lista los Smart Reports del cliente autenticado con filtros opcionales, ordenamiento y paginación.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-smart-reports/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-reports usando tu propio encabezado por cliente Authorization: Bearer . La ejecución compartida mediante x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `smartBatch` | `string` | No | — | Filtra los reportes vinculados a un ObjectId de SmartBatch específico. |
| `template` | `string` | No | — | Filtra los reportes vinculados a un ObjectId de plantilla específico. |
| `status` | `string` | No | — | Valores permitidos: "draft", "pending", "generating", "generated", "failed", "sent". Aceptado por la validación Joi por compatibilidad futura; el filtrado actual de lista opera sobre smartBatch, template, externalRefId y createdByChannel. Values: `"draft"`, `"pending"`, `"generating"`, `"generated"`, `"failed"`, `"sent"`. |
| `externalRefId` | `string` | No | — | Filtra por tu identificador externo de correlación. Máx. 200 caracteres. Example: `applicant-42`. |
| `createdByChannel` | `string` | No | — | Filtra por canal de origen: "portal", "api", "mcp", "x402" o "webhook". |
| `page` | `number` | No | — | Número de página a recuperar. Indicar page habilita la salida paginada con total, limit, page y pages. Example: `1`. |
| `limit` | `number` | No | `20` | Cantidad máxima de elementos por página. Predeterminado 20 cuando se define page. |
| `sort` | `string` | No | `-updatedAt` | Campo y dirección de ordenamiento. Predeterminado "-updatedAt" cuando se define page. |

### Example Query

```json
{
  "createdByChannel": "api",
  "externalRefId": "applicant-42",
  "page": 1,
  "limit": 20,
  "sort": "-updatedAt"
}
```

### Sample Responses

#### 200 OK (Con page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (Sin page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"smartBatch\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Lista los registros `SmartReport` pertenecientes al cliente autenticado. Los resultados incluyen las referencias pobladas de `template`, `smartBatch` y `client`, y pueden filtrarse por `smartBatch`, `template`, `externalRefId` y `createdByChannel`, con paginación y ordenamiento opcionales.

Cuando pasas `page`, la respuesta incluye metadatos de paginación (`total`, `limit`, `page` y `pages`). Omite `page` para recibir la lista coincidente dentro de `{ data: [...] }` sin metadatos de paginación.

#### Notas sobre filtrado y paginación

- **Parámetro `status` compatible a futuro**: Joi valida `status` contra `"draft"`, `"pending"`, `"generating"`, `"generated"`, `"failed"` y `"sent"`, mientras que la consulta subyacente filtra actualmente por `smartBatch`, `template`, `externalRefId` y `createdByChannel`.
- **Dos formas de respuesta `200`**: Envía `page` siempre que tu panel o tarea de sincronización necesite `total` y `pages`; omite `page` para obtener un payload `{ data: [...] }` más simple.

### Notas

- `GET /v2/smart-reports` incluye las referencias `template`, `smartBatch` y `client` en cada `SmartReport` devuelto.
- Los valores de parámetros de consulta inválidos fallan la validación Joi con `409 MissingParameter`.
- Para inspeccionar un único reporte con los campos `downloadUrl` y `htmlUrl` listos para usar, utiliza [Recuperar un Smart Report](/verifik-es/smart-reports/retrieve-a-smart-report).
- Para ejecutar un nuevo reporte de extremo a extremo sin gestionar registros de `SmartBatch` y `SmartReport` por separado, utiliza [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Crear un Smart Report](/verifik-es/smart-reports/create-a-smart-report)
- [Recuperar un Smart Report](/verifik-es/smart-reports/retrieve-a-smart-report)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports
```

- Query params: `smartBatch`, `template`, `status`, `externalRefId`, `createdByChannel`, `page`, `limit`, `sort`
