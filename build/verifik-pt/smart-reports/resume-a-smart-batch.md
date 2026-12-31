# Retomar um Smart Batch

> Retome um Smart Batch pausado após verificar novamente as permissões de recursos da conta.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/resume-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/resume`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/resume usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch a retomar. |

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
    "creditsSpent": 0.4,
    "rows": [],
    "totalRows": 25,
    "completedRows": 10,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:16:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_paused",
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

Retome um `SmartBatch` pausado (e qualquer execução `FeatureRunner` subjacente). O servidor verifica se a sua conta de cliente ainda possui permissões para todas as etapas configuradas (`409 endpoints_not_in_account` se algum acesso a endpoint tiver sido revogado), confirma que o lote está no status `"paused"` e faz a transição dele de volta para `"processing"`.

Se o lote não estiver atualmente em `"paused"`, a requisição falha com `400 BadRequest` (`batch_not_paused`, ou `run_not_paused` quando uma execução `FeatureRunner` subjacente não estiver pausada).

### Notas

- A retomada revalida as permissões de recursos do cliente e rejeita a requisição com `409 endpoints_not_in_account` se qualquer endpoint de etapa não estiver mais habilitado na sua conta.
- Linhas concluídas mantêm seus resultados armazenados e não são reexecutadas nem cobradas em duplicidade ao retomar.
- Se o lote estava em `"draft"`, `"pending"` ou `"cancelled"`, use [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch) em vez disso.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Pausar um Smart Batch](/verifik-pt/smart-reports/pause-a-smart-batch)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/resume
```

- Parâmetros de caminho: `id`
