# Actualizar un Smart Batch

> Actualiza el nombre, estado, ejecutor o filas de un Smart Batch con recálculo automático de estadísticas.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/update-a-smart-batch/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-batches/{id}`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id} usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a actualizar. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nombre visible actualizado del lote. Máximo 150 caracteres. Example: `Colombia Onboarding — Updated`. |
| `status` | `string` | No | — | Valores permitidos: "draft", "pending", "processing", "completed", "failed" o "cancelled". Usa POST /v2/smart-batches/{id}/pause para "paused". Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"`, `"cancelled"`. |
| `executor` | `string` | No | — | Valores permitidos: "queue", "featureRunner" o "browser". Solo surte efecto cuando el estado actual del lote es "draft", "pending" o "cancelled". Values: `"queue"`, `"featureRunner"`, `"browser"`. |
| `rows` | `object[]` | No | — | Lista de filas de reemplazo. El formato envuelto requiere rowIndex e inputData y acepta opcionalmente status, results, errors y processedAt; las filas planas se normalizan automáticamente. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Onboarding — Updated",
  "executor": "queue",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      },
      "status": "pending"
    }
  ]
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
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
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
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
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
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

Actualiza campos en un `SmartBatch` existente propiedad del cliente autenticado. Puedes actualizar `name`, `status`, `executor` o reemplazar `rows`. Cuando se proporciona `rows`, el servidor recalcula `totalRows`, `completedRows`, `failedRows` y `partialRows`, y sincroniza las instantáneas externas de filas.

Usa el endpoint dedicado [Pausar un Smart Batch](/verifik-es/smart-reports/pause-a-smart-batch) para pasar un lote a `"paused"`. Cambiar `executor` solo tiene efecto cuando el lote se encuentra actualmente en estado `"draft"`, `"pending"` o `"cancelled"`.

### Notas

- `"paused"` no se acepta en `PUT /v2/smart-batches/{id}`; en su lugar llama a [Pausar un Smart Batch](/verifik-es/smart-reports/pause-a-smart-batch).
- Actualizar `executor` se ignora a menos que el lote se encuentre actualmente en estado `"draft"`, `"pending"` o `"cancelled"`.
- Para añadir nuevas filas a un lote existente sin reemplazar las actuales, usa [Agregar filas a un Smart Batch](/verifik-es/smart-reports/append-smart-batch-rows).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Agregar filas a un Smart Batch](/verifik-es/smart-reports/append-smart-batch-rows)
- [Pausar un Smart Batch](/verifik-es/smart-reports/pause-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
- Body params: `name`, `status`, `executor`, `rows`
