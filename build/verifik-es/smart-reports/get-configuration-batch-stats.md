# Obtener estadísticas de lotes de configuración

> Recupera conteos agregados de lotes, totales de finalización de filas y desglose por estado para una BatchConfiguration.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/get-configuration-batch-stats/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/stats/{configId}`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/stats/{configId} usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `configId` | `string` | Yes | — | ObjectId de BatchConfiguration para agregar estadísticas de lotes. |

### Example Path Parameters

```json
{
  "configId": "configId_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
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
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "\"configId\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Recupera estadísticas agregadas de ejecución en todos los registros `SmartBatch` que pertenecen a una `BatchConfiguration` específica en la cuenta de cliente autenticada. La respuesta devuelve conteos de lotes, totales de finalización de filas y un desglose por estado entre `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"` y `"cancelled"`.

Consultar las estadísticas de configuración no ejecuta comprobaciones y no consume créditos.

### Notas

- Las estadísticas están delimitadas al cliente autenticado (`clientId` en tu JWT).
- `pendingRows` se calcula como `totalRows - completedRows - failedRows - partialRows`.
- Para inspeccionar lotes individuales pertenecientes a esta configuración, pasa `batchConfiguration` a [Listar Smart Batches](/verifik-es/smart-reports/list-smart-batches).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Listar Smart Batches](/verifik-es/smart-reports/list-smart-batches)
- [Obtener progreso de Smart Batch](/verifik-es/smart-reports/get-smart-batch-progress)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

- Path params: `configId`
