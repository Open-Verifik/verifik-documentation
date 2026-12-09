# Pausar un Smart Batch

> Pausa un Smart Batch activo o en cola sin descartar los resultados de las filas completadas.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/pause-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/pause`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/pause usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a pausar. |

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
    "status": "paused",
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
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:14:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_pausable",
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

Pausa un `SmartBatch` activo (y cualquier ejecución adjunta de `FeatureRunner`) sin perder los resultados ya escritos para las filas completadas. Los workers dejan de reclamar las filas restantes hasta que reanudes el lote.

Los lotes de cola y navegador deben estar en estado `"processing"` o `"pending"` (`400 batch_not_pausable` en caso contrario). Los lotes respaldados por una ejecución de `FeatureRunner` requieren que la ejecución esté en estado `"queued"` o `"processing"` (`400 run_not_pausable` en caso contrario). Pausar no consume créditos.

### Notas

- Para pausar un lote programáticamente, usa siempre este endpoint en lugar de `PUT /v2/smart-batches/{id}` (que no acepta `"paused"`).
- Un lote respaldado por `FeatureRunner` devuelve `400 BadRequest` con `run_not_pausable` si su ejecución no está en estado `"queued"` o `"processing"`.
- Continúa la ejecución más tarde usando [Reanudar un Smart Batch](/verifik-es/smart-reports/resume-a-smart-batch), o termínala permanentemente con [Cancelar un Smart Batch](/verifik-es/smart-reports/cancel-a-smart-batch).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Reanudar un Smart Batch](/verifik-es/smart-reports/resume-a-smart-batch)
- [Cancelar un Smart Batch](/verifik-es/smart-reports/cancel-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/pause
```

- Path params: `id`
