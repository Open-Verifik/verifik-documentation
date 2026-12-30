# Iniciar um Smart Batch

> Valide as permissões da conta e faça a transição de um Smart Batch em rascunho, pendente ou cancelado para processamento.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/start-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/start`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/start usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch a iniciar. |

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
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:10:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_in_startable_state",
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

Inicie a execução de um `SmartBatch` existente. O lote deve estar atualmente no status `"draft"`, `"pending"` ou `"cancelled"`; qualquer outro status falha com `400 BadRequest` (`batch_not_in_startable_state`).

Antes de iniciar, o servidor valida se todas as etapas habilitadas na `BatchConfiguration` vinculada estão liberadas na sua conta de cliente (`409 endpoints_not_in_account` se algum recurso estiver ausente), define `status: "processing"` e `startedAt`, e retorna o `SmartBatch` atualizado.

### Notas

- Apenas lotes nos status `"draft"`, `"pending"` ou `"cancelled"` podem ser iniciados; lotes pausados devem usar [Retomar um Smart Batch](/verifik-pt/smart-reports/resume-a-smart-batch).
- Reiniciar um lote `"cancelled"` limpa `completedAt` e redefine quaisquer linhas `"processing"` de volta para `"pending"`.
- Verifique as cobranças de créditos projetadas antes usando [Estimar custo do Smart Batch](/verifik-pt/smart-reports/estimate-smart-batch-cost) e acompanhe a execução com [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Estimar custo do Smart Batch](/verifik-pt/smart-reports/estimate-smart-batch-cost)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/start
```

- Parâmetros de caminho: `id`
