# Crear un Smart Batch

> Crea un Smart Batch con filas de entrada vinculado a una BatchConfiguration existente.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/create-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | ObjectId de BatchConfiguration que define los pasos del flujo. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Nombre visible del lote. Máximo 150 caracteres. Example: `Colombia Onboarding — November`. |
| `executor` | `string` | No | — | Modo de ejecución: "queue", "featureRunner" o "browser". Cuando se deriva de batchConfiguration, se normaliza a "queue" o "browser". |
| `source` | `string` | No | — | Identificador del producto de origen: "smart_batch" (predeterminado) o "smart_fleet". |
| `rows` | `object[]` | Yes | — | Arreglo de al menos 1 fila (min 1). Acepta { rowIndex?, inputData } envuelto o { rowIndex?, ...inputFields } plano. No envíes status, results ni errors al crear. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "Colombia Onboarding — November",
  "source": "smart_batch",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1032386359"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1007463534"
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
    "status": "draft",
    "executor": "browser",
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
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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

#### 409

```json
{
  "message": "\"rows[0].status\" is not allowed",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Crea un `SmartBatch` vinculado a una `BatchConfiguration` existente. Debes proporcionar un `name` visible y al menos una fila de entrada en `rows`. Crear el lote persiste las filas de entrada con `status: "draft"` y no ejecuta pasos del catálogo ni consume créditos hasta que inicie la ejecución.

Cada entrada en `rows` acepta un objeto envuelto (`{ rowIndex?, inputData }`) o un objeto plano (`{ rowIndex?, ...inputFields }`), que la capa de validación normaliza en `{ rowIndex, inputData }`. **No** incluyas `status`, `results` ni `errors` al crear.

### Notas

- Nunca pases `status`, `results` ni `errors` dentro de `rows` al crear un lote; las filas recién creadas siempre comienzan en estado `pending`.
- Si se omite `executor`, se resuelve desde `batchConfiguration.executor` y se normaliza a `"queue"` o `"browser"`.
- Después de crearlo, llama a [Estimar costo de Smart Batch](/verifik-es/smart-reports/estimate-smart-batch-cost) para previsualizar los cargos de créditos y a [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch) para comenzar el procesamiento.
- Para importaciones masivas en CSV, XLSX o JSONL con validación de dependencias y ejecución inmediata opcional, usa [Crear un Smart Batch desde un archivo](/verifik-es/smart-reports/create-smart-batch-from-file).

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Crear un Smart Batch desde un archivo](/verifik-es/smart-reports/create-smart-batch-from-file)
- [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches
```

- Body params: `batchConfiguration`, `name`, `executor`, `source`, `rows`
