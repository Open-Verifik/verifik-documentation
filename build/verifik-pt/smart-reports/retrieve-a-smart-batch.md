# Obter um Smart Batch

> Obtenha um Smart Batch por ID, mesclando os resultados armazenados das linhas e recuperando linhas incompletas.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-a-smart-batch/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id} usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `select` | `string` | No | — | Expressão de projeção de campos (por exemplo, "-rows" para excluir payloads de linhas). |
| `columns` | `string` | No | — | Subconjunto de campos a incluir no documento retornado. |
| `populates[]` | `string[]` | No | — | Documentos relacionados a popular: "batchConfiguration" e/ou "client". |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "batchConfiguration",
    "client"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d4",
      "name": "Colombia Identity Check"
    },
    "client": {
      "_id": "507f1f77bcf86cd799439013"
    },
    "name": "Colombia Onboarding — November",
    "status": "completed",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0.04,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "123456789"
        },
        "status": "completed",
        "results": {
          "1": {
            "fullName": "JANE DOE",
            "documentNumber": "123456789"
          }
        },
        "errors": [],
        "creditsSpent": 0.04,
        "attemptCount": 1,
        "processedAt": "2026-11-24T20:01:00.000Z"
      }
    ],
    "totalRows": 1,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:00:00.000Z",
    "completedAt": "2026-11-24T20:01:00.000Z",
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:01:00.000Z"
  }
}
```

#### 200 OK (Não encontrado)

```json
{
  "data": null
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

Obtenha um único documento `SmartBatch` por ID para o cliente autenticado. Antes de retornar o payload, o servidor mescla quaisquer saídas armazenadas externamente em `smartbatchrows` dentro de `rows[].results` e executa `healIncompleteRows()` para reabrir linhas marcadas como `completed` que estejam sem etapas habilitadas da configuração.

Se o lote não existir ou pertencer a outra conta de cliente, o endpoint retorna `200` com `{ "data": null }`. Ler um lote não executa verificações nem consome créditos.

### Notas

- Os resultados externos de etapas em `smartbatchrows` são mesclados automaticamente em `rows[].results` ao ler o lote.
- `healIncompleteRows()` inspeciona cada linha `completed` em relação às etapas habilitadas da `batchConfiguration` e reabre qualquer linha sem saída de etapa ou erros de volta para `pending`.
- Para consultas frequentes de status (polling), dê preferência a [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress) para evitar baixar repetidamente os payloads completos das linhas.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)
- [Atualizar um Smart Batch](/verifik-pt/smart-reports/update-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros de consulta: `select`, `columns`, `populates[]`
