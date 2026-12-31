# Criar um Smart Batch

> Crie um Smart Batch com linhas de entrada vinculadas a uma BatchConfiguration existente.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/create-a-smart-batch/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | ObjectId da BatchConfiguration que define as etapas do fluxo de trabalho. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Nome de exibição do lote. Máximo de 150 caracteres. Example: `Colombia Onboarding — November`. |
| `executor` | `string` | No | — | Modo de execução: "queue", "featureRunner" ou "browser". Quando derivado de batchConfiguration, é normalizado para "queue" ou "browser". |
| `source` | `string` | No | — | Identificador do produto de origem: "smart_batch" (padrão) ou "smart_fleet". |
| `rows` | `object[]` | Yes | — | Array com pelo menos 1 linha (min 1). Aceita { rowIndex?, inputData } encapsulado ou { rowIndex?, ...inputFields } plano. Não envie status, results ou errors na criação. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "Colombia Onboarding — November",
  "source": "smart_batch",
  "rows": [
    {
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "123456789"
      }
    },
    {
      "documentType": "CC",
      "documentNumber": "1007463534"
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
    "status": "draft",
    "executor": "browser",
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
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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
  "message": "\"rows[0].status\" is not allowed",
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

Crie um `SmartBatch` vinculado a uma `BatchConfiguration` existente. Você fornece um `name` de exibição e pelo menos uma linha de entrada em `rows`. Criar o lote persiste as linhas de entrada com `status: "draft"` e não executa etapas do catálogo nem consome créditos até que a execução seja iniciada.

Cada entrada em `rows` aceita um objeto encapsulado (`{ rowIndex?, inputData }`) ou um objeto plano (`{ rowIndex?, ...inputFields }`), que a camada de validação normaliza para `{ rowIndex, inputData }`. **Não** inclua `status`, `results` ou `errors` na criação.

### Notas

- Nunca passe `status`, `results` ou `errors` dentro de `rows` ao criar um lote; linhas recém-criadas sempre começam no status `pending`.
- Se `executor` for omitido, ele é resolvido a partir de `batchConfiguration.executor` e normalizado para `"queue"` ou `"browser"`.
- Após a criação, chame [Estimar custo do Smart Batch](/verifik-pt/smart-reports/estimate-smart-batch-cost) para pré-visualizar as cobranças de créditos e [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch) para iniciar o processamento.
- Para importações em massa de CSV, XLSX ou JSONL com validação de dependências e execução imediata opcional, use [Criar um Smart Batch a partir de arquivo](/verifik-pt/smart-reports/create-smart-batch-from-file).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Criar um Smart Batch a partir de arquivo](/verifik-pt/smart-reports/create-smart-batch-from-file)
- [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches
```

- Parâmetros do corpo: `batchConfiguration`, `name`, `executor`, `source`, `rows`
