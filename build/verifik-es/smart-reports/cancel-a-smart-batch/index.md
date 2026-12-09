# Cancelar un Smart Batch

> Cancela un Smart Batch no terminal y cualquier ejecución activa, marcando su estado como cancelled con completedAt.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/cancel-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/cancel`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/cancel usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a cancelar. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — November",
    "status": "cancelled",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "completedAt": "2026-11-24T20:25:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:25:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_already_terminal",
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

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Cancela un `SmartBatch` (y cualquier ejecución adjunta de `FeatureRunner`). El lote pasa a `status: "cancelled"` y establece `completedAt`.

Los lotes que ya están en un estado terminal (`"completed"`, `"failed"` o `"cancelled"`) no pueden cancelarse y devuelven `400 BadRequest` (`batch_already_terminal`).

### Notas

- Los lotes cancelados conservan todos los resultados de filas recopilados previamente y pueden reiniciarse más tarde mediante [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch).
- Si deseas detener el procesamiento temporalmente y continuar más tarde sin reiniciar, usa [Pausar un Smart Batch](/verifik-es/smart-reports/pause-a-smart-batch).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Pausar un Smart Batch](/verifik-es/smart-reports/pause-a-smart-batch)
- [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/cancel
```

- Path params: `id`
