# Crear un Smart Batch desde un archivo

> Procesa y valida archivos de entrada CSV, XLSX o JSONL en un Smart Batch con estimación de costos e inicio automático opcional.
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/create-smart-batch-from-file/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/from-file`

Este endpoint también es accesible a través del proxy de Smart-Agent en https://ai.verifik.co/v2/smart-batches/from-file usando tu propio encabezado Authorization: Bearer  por cliente. La ejecución compartida x402 está bloqueada con 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | ObjectId de BatchConfiguration propiedad del cliente autenticado. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Nombre visible del lote. Máximo 150 caracteres. Example: `November CSV Import`. |
| `content` | `string` | Yes | — | Texto CSV/JSONL sin formato o una URL de datos base64 (data:<mime>;base64,<payload>). Example: `Document Type,Document Number
CC,1032386359
CC,1007463534
`. |
| `format` | `string` | No | `batchConfiguration.inputFormat` | Formato de entrada: "csv", "xlsx" o "jsonl". Por defecto batchConfiguration.inputFormat o "csv". |
| `autoStart` | `boolean` | No | — | Establece true para iniciar el lote creado inmediatamente después de la ingesta. Example: `false`. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "November CSV Import",
  "format": "csv",
  "content": "Document Type,Document Number\nCC,1032386359\nCC,1007463534\n",
  "autoStart": false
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
      "name": "November CSV Import",
      "status": "pending",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0,
      "rows": [
        {
          "rowIndex": 0,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1032386359",
            "documentNumber": "1032386359"
          },
          "status": "pending",
          "results": {},
          "errors": []
        },
        {
          "rowIndex": 1,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1007463534",
            "documentNumber": "1007463534"
          },
          "status": "pending",
          "results": {},
          "errors": []
        }
      ],
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:05:00.000Z",
      "updatedAt": "2026-11-24T20:05:00.000Z"
    },
    "columns": [
      "Document Type",
      "documentType",
      "Document Number",
      "documentNumber"
    ],
    "accepted": 2,
    "rejected": 0,
    "rejectedRows": [],
    "estimate": {
      "itemCount": 2,
      "creditsPerItem": 0.04,
      "totalCredits": 0.08,
      "breakdown": [
        {
          "sequence": 1,
          "featureCode": "co-cedula",
          "price": 0.04,
          "total": 0.08
        }
      ]
    }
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
  "message": "batch_configuration_not_found",
  "code": "NotFound"
}
```

#### 409 (Ingesta / Configuración)

```json
{
  "message": "batch_file_is_empty",
  "code": "Conflict"
}
```

Ingesta una carga útil CSV, XLSX o JSONL en un nuevo `SmartBatch`. El servidor decodifica texto sin formato o URLs de datos base64, aplica `MAX_ROWS` (`20000` por defecto), resuelve encabezados de columnas y alias en camelCase contra las dependencias de pasos de tu `BatchConfiguration`, y calcula una estimación de costo en créditos.

Las filas aceptadas se guardan en el lote en estado `pending`, mientras que las filas malformadas se devuelven en `rejectedRows`. Pasa `autoStart: true` para verificar los permisos de endpoints de la cuenta y comenzar el procesamiento de inmediato; de lo contrario, no se ejecuta ninguna comprobación ni se consumen créditos.

### Notas

- El análisis del archivo aplica `MAX_ROWS` (`20000` por defecto) y genera alias de encabezados en camelCase automáticamente para que columnas como `Document Number` se resuelvan a `documentNumber`.
- Para libros `.xlsx`, pasa una URL de datos base64 (`data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,<payload>`) con `format: "xlsx"`.
- Los errores `409 Conflict` incluyen `batch_file_has_no_sheets`, `batch_file_is_empty`, `batch_file_has_no_rows`, `batch_file_has_no_usable_rows`, `batch_jsonl_parse_failed_on_line_`, `batch_configuration_has_no_steps` y `endpoints_not_in_account`.
- La validación de filas inválidas (`0` filas válidas), los errores de formato no compatible y los errores de límite `MAX_ROWS` devuelven HTTP `500`.

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Crear un Smart Batch](/verifik-es/smart-reports/create-a-smart-batch)
- [Iniciar un Smart Batch](/verifik-es/smart-reports/start-a-smart-batch)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/from-file
```

- Body params: `batchConfiguration`, `name`, `content`, `format`, `autoStart`
