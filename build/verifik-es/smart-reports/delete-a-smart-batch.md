# Eliminar un Smart Batch

> Elimina un Smart Batch de tu cuenta de cliente y devuelve el documento eliminado.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/delete-a-smart-batch/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-batches/{id}`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id} usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a eliminar. |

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
    "status": "draft",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T19:58:00.000Z"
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

Elimina un `SmartBatch` propiedad del cliente autenticado. Si el lote existe y pertenece a tu cuenta de cliente, el servidor lo elimina y devuelve el documento `SmartBatch` eliminado en `data`.

Si el ID del lote no existe o pertenece a otro cliente, el endpoint devuelve `404` (`not_found`). Eliminar un lote no reembolsa los créditos consumidos previamente.

### Notas

- Para detener un lote activo conservando su historial de filas y resultados, usa [Cancelar un Smart Batch](/verifik-es/smart-reports/cancel-a-smart-batch) en lugar de eliminarlo.
- Los lotes pertenecientes a otra cuenta de cliente devuelven `404` (`not_found`).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Listar Smart Batches](/verifik-es/smart-reports/list-smart-batches)
- [Cancelar un Smart Batch](/verifik-es/smart-reports/cancel-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-batches/{id}
```

- Path params: `id`
