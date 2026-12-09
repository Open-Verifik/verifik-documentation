# Reintentar filas fallidas de Smart Batch

> Vuelve a encolar filas fallidas y parciales de un Smart Batch sin volver a ejecutar ni cobrar filas completadas.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retry-failed-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-failed`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/retry-failed usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndexes` | `integer[]` | No | — | Índices de fila específicos en base 0 (>= 0, máximo 10000 elementos) a reintentar. Omítelo para reintentar todas las filas "failed" y "partial". |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndexes": [
    2,
    5
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409 (Lote en procesamiento)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

Vuelve a encolar las filas en estado `"failed"` o `"partial"` de un `SmartBatch` sin afectar las filas que ya se completaron. Opcionalmente pasa `rowIndexes` para reintentar solo un subconjunto específico de filas; omite `rowIndexes` para reintentar todas las filas `"failed"` y `"partial"` del lote.

La solicitud falla con `409 Conflict` (`batch_is_processing`) si el lote se encuentra actualmente en estado `"processing"`. Devolver `retried: 0` indica que no coincidió ninguna fila fallida o parcial elegible.

### Notas

- Envía `{}` (u omite `rowIndexes`) para reintentar todas las filas `"failed"` y `"partial"` a la vez.
- Cuando se proporciona `rowIndexes`, las filas en estado `"completed"` o `"pending"` se ignoran aunque su índice esté incluido.
- Para volver a ejecutar únicamente secuencias de pasos específicas en una sola fila conservando los resultados de los demás pasos, usa [Reintentar pasos de fila de Smart Batch](/verifik-es/smart-reports/retry-batch-row-steps).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Reintentar pasos de fila de Smart Batch](/verifik-es/smart-reports/retry-batch-row-steps)
- [Obtener progreso de Smart Batch](/verifik-es/smart-reports/get-smart-batch-progress)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

- Path params: `id`
- Body params: `rowIndexes`
