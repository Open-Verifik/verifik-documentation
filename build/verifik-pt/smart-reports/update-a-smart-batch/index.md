# Atualizar um Smart Batch

> Atualize o nome, status, executor ou linhas de um Smart Batch com recálculo automático das estatísticas de linhas.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/update-a-smart-batch/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-batches/{id}`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id} usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch a atualizar. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome de exibição atualizado do lote. Máximo de 150 caracteres. Example: `Colombia Onboarding — Updated`. |
| `status` | `string` | No | — | Valores permitidos: "draft", "pending", "processing", "completed", "failed" ou "cancelled". Use POST /v2/smart-batches/{id}/pause para "paused". Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"`, `"cancelled"`. |
| `executor` | `string` | No | — | Valores permitidos: "queue", "featureRunner" ou "browser". Só tem efeito quando o status atual do lote é "draft", "pending" ou "cancelled". Values: `"queue"`, `"featureRunner"`, `"browser"`. |
| `rows` | `object[]` | No | — | Lista de linhas de substituição. O formato encapsulado exige rowIndex e inputData e aceita opcionalmente status, results, errors e processedAt; linhas planas são normalizadas automaticamente. |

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
        "documentNumber": "123456789"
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
          "documentNumber": "123456789"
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

Atualize campos de um `SmartBatch` existente pertencente ao cliente autenticado. Você pode atualizar `name`, `status`, `executor` ou substituir `rows`. Quando `rows` é fornecido, o servidor recalcula `totalRows`, `completedRows`, `failedRows` e `partialRows` e sincroniza os snapshots externos de linhas.

Use o endpoint dedicado [Pausar um Smart Batch](/verifik-pt/smart-reports/pause-a-smart-batch) para fazer a transição de um lote para `"paused"`. Alterar `executor` só tem efeito quando o lote está atualmente no status `"draft"`, `"pending"` ou `"cancelled"`.

### Notas

- `"paused"` não é aceito em `PUT /v2/smart-batches/{id}`; chame [Pausar um Smart Batch](/verifik-pt/smart-reports/pause-a-smart-batch) em vez disso.
- A atualização de `executor` é ignorada, a menos que o lote esteja atualmente no status `"draft"`, `"pending"` ou `"cancelled"`.
- Para adicionar novas linhas a um lote existente sem substituir as existentes, use [Adicionar linhas a um Smart Batch](/verifik-pt/smart-reports/append-smart-batch-rows).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Adicionar linhas a um Smart Batch](/verifik-pt/smart-reports/append-smart-batch-rows)
- [Pausar um Smart Batch](/verifik-pt/smart-reports/pause-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/smart-batches/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `name`, `status`, `executor`, `rows`
