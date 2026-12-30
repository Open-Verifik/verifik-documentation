# Tentar novamente etapas da linha do Smart Batch

> Reexecute sequências de etapas específicas em uma única linha do Smart Batch preservando os resultados de todas as outras etapas.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retry-batch-row-steps/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-steps`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/retry-steps usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `integer` | Yes | — | Índice baseado em 0 (>= 0) da linha a ser tentada novamente de forma parcial. Example: `2`. |
| `sequences` | `integer[]` | Yes | — | Números de sequência de etapas (>= 0, mínimo de 1, máximo de 200 itens) a limpar e reexecutar nessa linha. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndex": 2,
  "sequences": [
    2,
    3
  ]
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
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 9,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:22:00.000Z"
    },
    "retried": 2
  }
}
```

#### 400

```json
{
  "message": "retry_steps_invalid",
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

#### 404 (Lote)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

Limpe e reenfileire apenas `sequences` específicas em uma única linha (`rowIndex`) de um `SmartBatch`, mantendo intactas a saída armazenada de todas as outras etapas e todas as outras linhas. Tanto `rowIndex` quanto `sequences` são obrigatórios.

O servidor rejeita a requisição com `409 Conflict` se o lote, a linha de destino, a execução `FeatureRunner` subjacente ou o item da execução estiver sendo processado no momento (`batch_is_processing`, `row_is_processing`, `run_is_processing`, `item_is_processing`).

### Notas

- Os `results` e `errors` armazenados são limpos apenas para as `sequences` especificadas em `rowIndex`; os resultados de todas as outras sequências de etapas permanecem intactos.
- Os motivos possíveis de `409 Conflict` são `batch_is_processing`, `row_is_processing`, `run_is_processing` e `item_is_processing`.
- Passar referências de sequência de etapas inválidas ou vazias retorna `400 BadRequest` (`retry_steps_invalid`).
- Para tentar novamente linhas inteiras com falha ou parciais em todo o lote, use [Tentar novamente linhas com falha do Smart Batch](/verifik-pt/smart-reports/retry-failed-batch-rows).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Tentar novamente linhas com falha do Smart Batch](/verifik-pt/smart-reports/retry-failed-batch-rows)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-steps
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `rowIndex`, `sequences`
