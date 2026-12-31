# Excluir um Smart Batch

> Exclua um Smart Batch pertencente à sua conta de cliente e retorne o documento removido.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/delete-a-smart-batch/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-batches/{id}`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id} usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch a excluir. |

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
    "status": "draft",
    "executor": "browser",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T19:58:00.000Z"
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
  "message": "\"id\" is required",
  "code": "MissingParameter"
}
```

Exclua um `SmartBatch` pertencente ao cliente autenticado. Se o lote existir e pertencer à sua conta de cliente, o servidor o exclui e retorna o documento `SmartBatch` removido em `data`.

Se o ID do lote não existir ou pertencer a outro cliente, o endpoint retorna `404` (`not_found`). Excluir um lote não reembolsa créditos gastos anteriormente.

### Notas

- Para interromper um lote ativo mantendo seu histórico de linhas e saídas, use [Cancelar um Smart Batch](/verifik-pt/smart-reports/cancel-a-smart-batch) em vez de excluí-lo.
- Lotes pertencentes a outra conta de cliente retornam `404` (`not_found`).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Listar Smart Batches](/verifik-pt/smart-reports/list-smart-batches)
- [Cancelar um Smart Batch](/verifik-pt/smart-reports/cancel-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-batches/{id}
```

- Parâmetros de caminho: `id`
