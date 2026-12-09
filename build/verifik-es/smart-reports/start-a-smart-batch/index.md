# Iniciar un Smart Batch

> Valida permisos de cuenta y pasa un Smart Batch en estado draft, pending o cancelled a processing.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/start-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/start`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/start usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a iniciar. |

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
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:10:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_in_startable_state",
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

Inicia la ejecución de un `SmartBatch` existente. El lote debe encontrarse actualmente en estado `"draft"`, `"pending"` o `"cancelled"`; cualquier otro estado falla con `400 BadRequest` (`batch_not_in_startable_state`).

Antes de iniciar, el servidor valida que cada paso habilitado en la `BatchConfiguration` vinculada esté autorizado en tu cuenta de cliente (`409 endpoints_not_in_account` si falta alguna funcionalidad), establece `status: "processing"` y `startedAt`, y devuelve el `SmartBatch` actualizado.

### Notas

- Solo se pueden iniciar lotes en estado `"draft"`, `"pending"` o `"cancelled"`; los lotes pausados deben usar [Reanudar un Smart Batch](/verifik-es/smart-reports/resume-a-smart-batch).
- Reiniciar un lote `"cancelled"` borra `completedAt` y restablece cualquier fila en `"processing"` a `"pending"`.
- Consulta los cargos de créditos proyectados con anticipación usando [Estimar costo de Smart Batch](/verifik-es/smart-reports/estimate-smart-batch-cost) y monitorea la ejecución con [Obtener progreso de Smart Batch](/verifik-es/smart-reports/get-smart-batch-progress).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Estimar costo de Smart Batch](/verifik-es/smart-reports/estimate-smart-batch-cost)
- [Obtener progreso de Smart Batch](/verifik-es/smart-reports/get-smart-batch-progress)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/start
```

- Path params: `id`
