# Agregar filas a un Smart Batch

> Agrega nuevas filas de entrada a un Smart Batch existente con valores rowIndex secuenciales asignados por el servidor.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/append-smart-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/rows/append`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/rows/append usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch al que agregar filas. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `object[]` | Yes | — | Arreglo no vacío (min 1) de filas de entrada envueltas ({ rowIndex?, inputData }) o planas ({ rowIndex?, ...inputFields }). El servidor asigna secuencialmente rowIndex = maxExisting + 1. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rows": [
    {
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1098765432"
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
    "name": "Colombia Onboarding — November",
    "status": "pending",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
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

Agrega nuevas filas de entrada a un `SmartBatch` existente sin sobrescribir las filas existentes ni los resultados almacenados. Se aceptan tanto filas envueltas (`{ rowIndex?, inputData }`) como filas planas (`{ rowIndex?, ...inputFields }`), y el servidor asigna índices de fila secuenciales a partir de `maxExisting + 1`.

Agregar filas está prohibido mientras el lote está en `"processing"` (`400 batch_append_not_allowed_while_processing`). Si el lote estaba previamente en `"completed"` o `"failed"`, agregar filas restablece `status` a `"pending"` y borra `completedAt` para que las nuevas filas puedan ejecutarse.

### Notas

- Agregar filas no ejecuta comprobaciones ni consume créditos; inicia el lote después con [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch).
- Cualquier `rowIndex` enviado por el cliente se ignora en favor de una numeración secuencial asignada por el servidor a partir de `maxExisting + 1`.
- Si el lote estaba en `"completed"` o `"failed"`, su `status` se restablece a `"pending"` y se borra `completedAt`.

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch)
- [Actualizar un Smart Batch](/verifik-es/smart-reports/update-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

- Path params: `id`
- Body params: `rows`
