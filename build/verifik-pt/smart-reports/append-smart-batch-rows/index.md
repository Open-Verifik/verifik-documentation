# Adicionar linhas a um Smart Batch

> Adicione novas linhas de entrada a um Smart Batch existente com valores sequenciais de rowIndex atribuídos pelo servidor.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/append-smart-batch-rows/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/{id}/rows/append`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/rows/append usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch ao qual adicionar linhas. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rows` | `object[]` | Yes | — | Array não vazio (min 1) de linhas de entrada encapsuladas ({ rowIndex?, inputData }) ou planas ({ rowIndex?, ...inputFields }). O servidor atribui rowIndex = maxExisting + 1 sequencial. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "rows": [
    {
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1098765432"
    }
  ]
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
    "status": "pending",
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
            "fullName": "JANE DOE"
          }
        },
        "errors": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "status": "pending",
        "results": {},
        "errors": []
      },
      {
        "rowIndex": 2,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1098765432"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 3,
    "completedRows": 1,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:28:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_append_not_allowed_while_processing",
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

Adicione novas linhas de entrada a um `SmartBatch` existente sem sobrescrever as linhas atuais nem os resultados armazenados. Tanto linhas encapsuladas (`{ rowIndex?, inputData }`) quanto linhas planas (`{ rowIndex?, ...inputFields }`) são aceitas, e o servidor atribui índices de linha sequenciais a partir de `maxExisting + 1`.

A adição de linhas é proibida enquanto o lote estiver em `"processing"` (`400 batch_append_not_allowed_while_processing`). Se o lote estava anteriormente em `"completed"` ou `"failed"`, adicionar linhas redefine `status` para `"pending"` e limpa `completedAt` para que as novas linhas possam ser executadas.

### Notas

- Adicionar linhas não executa verificações nem consome créditos; inicie o lote em seguida com [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch).
- Qualquer `rowIndex` fornecido pelo cliente é ignorado em favor da numeração sequencial atribuída pelo servidor a partir de `maxExisting + 1`.
- Se o lote estava em `"completed"` ou `"failed"`, seu `status` é redefinido para `"pending"` e `completedAt` é limpo.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch)
- [Atualizar um Smart Batch](/verifik-pt/smart-reports/update-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/{id}/rows/append
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `rows`
