# Tentar novamente linhas com falha do Smart Batch

> Reenfileire linhas com falha e parciais do Smart Batch sem reexecutar ou cobrar novamente linhas concluídas.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retry-failed-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/retry-failed`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/retry-failed usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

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
| `rowIndexes` | `integer[]` | No | — | Índices de linha específicos baseados em 0 (>= 0, máximo de 10000 itens) para tentar novamente. Omita para tentar novamente todas as linhas "failed" e "partial". |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rowIndexes": [
    2,
    5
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
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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

#### 409 (Lote em processamento)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

Reenfileire linhas no status `"failed"` ou `"partial"` em um `SmartBatch` sem afetar as linhas que já foram concluídas. Opcionalmente, envie `rowIndexes` para tentar novamente apenas um subconjunto específico de linhas; omita `rowIndexes` para tentar novamente todas as linhas `"failed"` e `"partial"` do lote.

A requisição falha com `409 Conflict` (`batch_is_processing`) se o lote estiver atualmente no status `"processing"`. Retornar `retried: 0` indica que nenhuma linha elegível com falha ou parcial correspondeu.

### Notas

- Envie `{}` (ou omita `rowIndexes`) para tentar novamente todas as linhas `"failed"` e `"partial"` de uma só vez.
- Quando `rowIndexes` é fornecido, linhas nos status `"completed"` ou `"pending"` são ignoradas mesmo que seus índices estejam incluídos.
- Para reexecutar apenas sequências de etapas específicas em uma única linha preservando os resultados de outras etapas, use [Tentar novamente etapas da linha do Smart Batch](/verifik-pt/smart-reports/retry-batch-row-steps).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Tentar novamente etapas da linha do Smart Batch](/verifik-pt/smart-reports/retry-batch-row-steps)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `rowIndexes`
