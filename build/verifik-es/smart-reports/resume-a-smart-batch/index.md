# Reanudar un Smart Batch

> Reanuda un Smart Batch pausado después de volver a verificar los permisos de funcionalidades de la cuenta.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/resume-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/resume`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/resume usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a reanudar. |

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
    "status": "processing",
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
    "updatedAt": "2026-11-24T20:16:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_paused",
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

Reanuda un `SmartBatch` pausado (y cualquier ejecución subyacente de `FeatureRunner`). El servidor verifica que tu cuenta de cliente aún tenga permisos de funcionalidades para todos los pasos configurados (`409 endpoints_not_in_account` si se revocó el acceso a algún endpoint), comprueba que el lote esté en estado `"paused"` y lo pasa nuevamente a `"processing"`.

Si el lote no está actualmente en `"paused"`, la solicitud falla con `400 BadRequest` (`batch_not_paused`, o `run_not_paused` cuando una ejecución subyacente de `FeatureRunner` no está pausada).

### Notas

- Reanudar vuelve a validar los permisos de funcionalidades del cliente y rechaza la solicitud con `409 endpoints_not_in_account` si algún endpoint de paso ya no está habilitado en tu cuenta.
- Las filas completadas conservan sus resultados almacenados y no se vuelven a ejecutar ni se cobran dos veces al reanudar.
- Si el lote estaba en estado `"draft"`, `"pending"` o `"cancelled"`, usa [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch) en su lugar.

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Pausar un Smart Batch](/verifik-es/smart-reports/pause-a-smart-batch)
- [Obtener progreso de Smart Batch](/verifik-es/smart-reports/get-smart-batch-progress)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/resume
```

- Path params: `id`
