# Obtener progreso de Smart Batch

> Consulta contadores ligeros de filas, modo de ejecución y métricas de ejecución y gasto de créditos de FeatureRunner para un Smart Batch.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/get-smart-batch-progress/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/progress`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/progress usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a consultar. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK (Con FeatureRunner)

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "processing",
    "serverSide": true,
    "totalRows": 25,
    "completedRows": 12,
    "failedRows": 1,
    "partialRows": 2,
    "pendingRows": 10,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "creditsSpent": 1.6,
    "run": {
      "id": "6801a2b3c4d5e6f7a8b9c0e1",
      "status": "processing",
      "mergeStrategy": "sequential",
      "totalItems": 25,
      "completedItems": 12,
      "failedItems": 1,
      "partialItems": 2,
      "startedAt": "2026-11-24T20:10:00.500Z",
      "completedAt": null
    },
    "spend": {
      "credits": 1.6,
      "calls": 28,
      "billableCalls": 24
    }
  }
}
```

#### 200 OK (Sin run)

```json
{
  "data": {
    "batchId": "6801a2b3c4d5e6f7a8b9c0d3",
    "status": "completed",
    "serverSide": true,
    "totalRows": 10,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "pendingRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "completedAt": "2026-11-24T20:12:30.000Z",
    "creditsSpent": 0.4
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

Obtén un resumen ligero de progreso para un `SmartBatch` sin transferir todo el arreglo `rows`. La respuesta incluye contadores de filas (`totalRows`, `completedRows`, `failedRows`, `partialRows`, `pendingRows`), marcas de tiempo de ejecución, `creditsSpent` y —cuando está respaldado por una ejecución de `FeatureRunner`— los detalles anidados de `run` y el libro mayor de gasto (`spend`).

Las ejecuciones de `FeatureRunner` del lado del servidor también emiten un evento webhook `smart_batch_batch_completed` (incluyendo `runId` y `creditsSpent`) al finalizar cuando está configurado `batchConfiguration.notification.webhookUrl`. Consultar este endpoint no consume créditos.

### Notas

- `run` y `spend` se incluyen cuando el lote tiene una ejecución de `FeatureRunner` asociada (`run` es `null` si el registro de ejecución referenciado no se devuelve).
- Las ejecuciones de `FeatureRunner` del lado del servidor emiten el evento webhook `smart_batch_batch_completed` (con `runId` y `creditsSpent`) al finalizar si está configurado `batchConfiguration.notification.webhookUrl`. Consulta [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks).
- Una vez que el lote alcance un estado terminal, usa [Recuperar un Smart Batch](/verifik-es/smart-reports/retrieve-a-smart-batch) para inspeccionar `results` y `errors` por fila.

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Recuperar un Smart Batch](/verifik-es/smart-reports/retrieve-a-smart-batch)
- [Pausar un Smart Batch](/verifik-es/smart-reports/pause-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/progress
```

- Path params: `id`
