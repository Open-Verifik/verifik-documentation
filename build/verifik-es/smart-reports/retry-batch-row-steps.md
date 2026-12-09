# Reintentar pasos de fila de Smart Batch

> Vuelve a ejecutar secuencias de pasos específicas en una sola fila de Smart Batch conservando los resultados de los demás pasos.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retry-batch-row-steps/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-steps`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/retry-steps usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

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
| `rowIndex` | `integer` | Yes | — | Índice en base 0 (>= 0) de la fila a reintentar parcialmente. Example: `2`. |
| `sequences` | `integer[]` | Yes | — | Números de secuencia de paso (>= 0, mínimo 1, máximo 200 elementos) a limpiar y volver a ejecutar en esa fila. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndex": 2,
  "sequences": [
    2,
    3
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
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
  "code": "BadRequest"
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

#### 404 (Lote)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Limpia y vuelve a encolar únicamente las secuencias (`sequences`) específicas de una sola fila (`rowIndex`) en un `SmartBatch`, dejando intactos los resultados almacenados de todos los demás pasos y todas las demás filas. Tanto `rowIndex` como `sequences` son requeridos.

El servidor rechaza la solicitud con `409 Conflict` si el lote, la fila objetivo, la ejecución subyacente de `FeatureRunner` o el elemento de ejecución se encuentran actualmente en procesamiento (`batch_is_processing`, `row_is_processing`, `run_is_processing`, `item_is_processing`).

### Notas

- Los `results` y `errors` almacenados se limpian solo para las secuencias `sequences` especificadas en `rowIndex`; los resultados de todas las demás secuencias de pasos permanecen intactos.
- Los posibles motivos de `409 Conflict` son `batch_is_processing`, `row_is_processing`, `run_is_processing` y `item_is_processing`.
- Pasar referencias de secuencia de pasos inválidas o vacías devuelve `400 BadRequest` (`retry_steps_invalid`).
- Para reintentar filas completas fallidas o parciales en todo el lote, usa [Reintentar filas fallidas de Smart Batch](/verifik-es/smart-reports/retry-failed-batch-rows).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Reintentar filas fallidas de Smart Batch](/verifik-es/smart-reports/retry-failed-batch-rows)
- [Obtener progreso de Smart Batch](/verifik-es/smart-reports/get-smart-batch-progress)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

- Path params: `id`
- Body params: `rowIndex`, `sequences`
