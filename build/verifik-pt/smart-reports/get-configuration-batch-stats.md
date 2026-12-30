# Obter estatísticas de lotes da configuração

> Obtenha contagens agregadas de lotes, totais de conclusão de linhas e detalhamento por status para uma BatchConfiguration.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/get-configuration-batch-stats/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/stats/{configId}`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/stats/{configId} usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `configId` | `string` | Yes | — | ObjectId da BatchConfiguration para a qual agregar as estatísticas de lotes. |

### Example Path Parameters

```json
{
  "configId": "configId_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "totalBatches": 4,
    "totalRows": 120,
    "completedRows": 95,
    "failedRows": 5,
    "partialRows": 4,
    "pendingRows": 16,
    "statusBreakdown": {
      "draft": 0,
      "pending": 1,
      "processing": 1,
      "completed": 2,
      "failed": 0,
      "cancelled": 0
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

#### 409

```json
{
  "message": "\"configId\" is required",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Obtenha estatísticas agregadas de execução entre todos os registros `SmartBatch` pertencentes a uma `BatchConfiguration` específica na conta de cliente autenticada. A resposta retorna contagens de lotes, totais de conclusão de linhas e um detalhamento por status entre `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"failed"` e `"cancelled"`.

Ler as estatísticas da configuração não executa verificações e não consome créditos.

### Notas

- As estatísticas são restritas ao cliente autenticado (`clientId` no seu JWT).
- `pendingRows` é calculado como `totalRows - completedRows - failedRows - partialRows`.
- Para inspecionar lotes individuais pertencentes a esta configuração, passe `batchConfiguration` para [Listar Smart Batches](/verifik-pt/smart-reports/list-smart-batches).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Listar Smart Batches](/verifik-pt/smart-reports/list-smart-batches)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/stats/{configId}
```

- Parâmetros de caminho: `configId`
