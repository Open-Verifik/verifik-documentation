# Estimar costo de Smart Batch

> Previsualiza el costo en créditos por paso, filas pendientes, saldo disponible y déficit antes de ejecutar un lote.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/estimate-smart-batch-cost/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/estimate`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/{id}/estimate usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId de SmartBatch a estimar. |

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
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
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

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

Calcula una estimación previa de créditos para todas las filas no terminales restantes en un `SmartBatch`. La respuesta desglosa el precio por cada paso habilitado en la `BatchConfiguration` del lote y compara el costo proyectado con el saldo de créditos disponible en tu cuenta de cliente.

Llamar a este endpoint no realiza consultas al catálogo y consume cero créditos.

### Notas

- `itemCount` y `pendingRows` reflejan únicamente las filas que aún no se encuentran en un estado terminal (`completed`, `failed` o `partial`).
- `availableCredits` combina `credits` y `extraCredits` de tu cuenta de cliente; cuando `sufficientCredits` es `false`, `shortfall` indica los créditos adicionales necesarios.
- El precio por paso utiliza los precios de instantánea `ClientFeature` de tu cuenta de cliente cuando corresponde.

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch)
- [Obtener progreso de Smart Batch](/verifik-es/smart-reports/get-smart-batch-progress)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

- Path params: `id`
