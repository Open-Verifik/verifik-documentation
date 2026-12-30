# Pausar um Smart Batch

> Pause um Smart Batch ativo ou enfileirado sem descartar os resultados das linhas concluídas.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/pause-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/pause`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/pause usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch a pausar. |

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
    "status": "paused",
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
    "updatedAt": "2026-11-24T20:14:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_pausable",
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

Pause um `SmartBatch` ativo (e qualquer execução `FeatureRunner` anexada) sem perder os resultados já gravados para as linhas concluídas. Os workers param de reivindicar as linhas restantes até que você retome o lote.

Lotes de fila e navegador devem estar no status `"processing"` ou `"pending"` (`400 batch_not_pausable` caso contrário). Lotes apoiados por uma execução `FeatureRunner` exigem que a execução esteja no status `"queued"` ou `"processing"` (`400 run_not_pausable` caso contrário). Pausar não consome créditos.

### Notas

- Para pausar um lote programaticamente, sempre use este endpoint em vez de `PUT /v2/smart-batches/{id}` (que não aceita `"paused"`).
- Um lote apoiado por `FeatureRunner` retorna `400 BadRequest` com `run_not_pausable` se sua execução não estiver no status `"queued"` ou `"processing"`.
- Continue a execução mais tarde usando [Retomar um Smart Batch](/verifik-pt/smart-reports/resume-a-smart-batch), ou encerre permanentemente com [Cancelar um Smart Batch](/verifik-pt/smart-reports/cancel-a-smart-batch).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Retomar um Smart Batch](/verifik-pt/smart-reports/resume-a-smart-batch)
- [Cancelar um Smart Batch](/verifik-pt/smart-reports/cancel-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/pause
```

- Parâmetros de caminho: `id`
