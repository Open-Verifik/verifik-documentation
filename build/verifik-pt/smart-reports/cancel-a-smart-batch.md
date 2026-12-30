# Cancelar um Smart Batch

> Cancele um Smart Batch não terminal e qualquer execução ativa, marcando o status como cancelled com completedAt.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/cancel-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/cancel`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/cancel usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch a cancelar. |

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
    "status": "cancelled",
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
    "completedAt": "2026-11-24T20:25:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:25:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_already_terminal",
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

Cancele um `SmartBatch` (e qualquer execução `FeatureRunner` anexada). O lote faz a transição para `status: "cancelled"` e define `completedAt`.

Lotes que já estão em um status terminal (`"completed"`, `"failed"` ou `"cancelled"`) não podem ser cancelados e retornam `400 BadRequest` (`batch_already_terminal`).

### Notas

- Lotes cancelados preservam todos os resultados de linhas coletados anteriormente e podem ser reiniciados mais tarde via [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch).
- Se você quiser interromper o processamento temporariamente e continuar depois sem reiniciar, use [Pausar um Smart Batch](/verifik-pt/smart-reports/pause-a-smart-batch).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Pausar um Smart Batch](/verifik-pt/smart-reports/pause-a-smart-batch)
- [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/cancel
```

- Parâmetros de caminho: `id`
