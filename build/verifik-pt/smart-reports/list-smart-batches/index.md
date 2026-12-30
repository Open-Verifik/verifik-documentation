# Listar Smart Batches

> Liste os Smart Batches do cliente autenticado com filtragem, busca, ordenação e paginação opcional.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-smart-batches/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | Filtra lotes pelo ObjectId da BatchConfiguration. |
| `status` | `string` | No | — | Filtra pelo status do lote: "draft", "pending", "processing", "paused", "completed", "failed" ou "cancelled". |
| `page` | `number` | No | — | Número da página (>= 1). Habilita a paginação e adiciona total, limit, page e pages à resposta. |
| `limit` | `number` | No | — | Máximo de itens por resposta (1 a 200). |
| `perPage` | `number` | No | — | Tamanho da página (1 a 200) quando page é definido. O padrão é 20. |
| `includeRows` | `boolean` | No | — | Defina como true para incluir rows em cada lote retornado. Quando omitido ou false, rows é excluído. |
| `search` | `string` | No | — | Busca regex sem distinção entre maiúsculas e minúsculas no campo name do lote. Example: `Colombia`. |
| `sort` | `string` | No | — | Campo e direção de ordenação. O padrão é "-createdAt". |
| `sortBy` | `string` | No | — | Nome do campo de ordenação quando combinado com sortOrder. |
| `sortOrder` | `string` | No | — | Direção de ordenação para sortBy: "asc" ou "desc". |

### Example Query

```json
{
  "status": "processing",
  "page": 1,
  "perPage": 20,
  "search": "Colombia",
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200 OK (Com page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ],
  "total": 1,
  "limit": 20,
  "page": 1,
  "pages": 1
}
```

#### 200 OK (Sem page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d4",
        "name": "Colombia Identity Check"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0.4,
      "totalRows": 25,
      "completedRows": 10,
      "failedRows": 0,
      "partialRows": 0,
      "startedAt": "2026-11-24T19:50:00.000Z",
      "createdAt": "2026-11-24T19:48:00.000Z",
      "updatedAt": "2026-11-24T19:52:00.000Z"
    }
  ]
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
  "message": "\"status\" must be one of [draft, pending, processing, paused, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

Liste os registros `SmartBatch` pertencentes à conta de cliente autenticada. Os resultados vêm ordenados por padrão do mais recente para o mais antigo (`-createdAt`) e excluem o array `rows`, a menos que você envie explicitamente `includeRows=true`, mantendo as respostas de listagem compactas.

Envie `page` para habilitar a saída paginada com os metadados `total`, `limit`, `page` e `pages`. Omita `page` para receber `{ data }` contendo o array de lotes correspondente sem campos de paginação. Listar lotes não executa verificações e não consome créditos.

### Notas

- Os resultados são restritos ao cliente autenticado (`clientId` no seu JWT).
- Deixar `includeRows` omitido ou `false` mantém as respostas de listagem pequenas; busque os `rows` completos de um lote usando [Obter um Smart Batch](/verifik-pt/smart-reports/retrieve-a-smart-batch).
- Valores de consulta inválidos ou chaves de consulta desconhecidas falham na validação Joi com `409 MissingParameter`.
- Quando `page` é fornecido (`>= 1`), `perPage` assume o padrão `20` e aceita de `1` a `200`.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Criar um Smart Batch](/verifik-pt/smart-reports/create-a-smart-batch)
- [Obter um Smart Batch](/verifik-pt/smart-reports/retrieve-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches
```

- Parâmetros de consulta: `batchConfiguration`, `status`, `page`, `limit`, `perPage`, `includeRows`, `search`, `sort`, `sortBy`, `sortOrder`
