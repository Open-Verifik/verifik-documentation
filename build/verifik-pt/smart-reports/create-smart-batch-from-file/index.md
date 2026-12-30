# Criar um Smart Batch a partir de arquivo

> Analise e valide arquivos de entrada CSV, XLSX ou JSONL em um Smart Batch com estimativa de custo e início automático opcional.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/create-smart-batch-from-file/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-batches/from-file`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/from-file usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | Yes | — | ObjectId da BatchConfiguration pertencente ao cliente autenticado. Example: `6801a2b3c4d5e6f7a8b9c0d4`. |
| `name` | `string` | Yes | — | Nome de exibição do lote. Máximo de 150 caracteres. Example: `November CSV Import`. |
| `content` | `string` | Yes | — | Texto CSV/JSONL bruto ou URL de dados em base64 (data:<mime>;base64,<payload>). Example: `Document Type,Document Number
CC,123456789
CC,1007463534
`. |
| `format` | `string` | No | `batchConfiguration.inputFormat` | Formato de entrada: "csv", "xlsx" ou "jsonl". Assume o padrão batchConfiguration.inputFormat ou "csv". |
| `autoStart` | `boolean` | No | — | Defina como true para iniciar o lote criado imediatamente após a ingestão. Example: `false`. |

### Example Request Body

```json
{
  "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
  "name": "November CSV Import",
  "format": "csv",
  "content": "Document Type,Document Number\nCC,123456789\nCC,1007463534\n",
  "autoStart": false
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
      "name": "November CSV Import",
      "status": "pending",
      "executor": "browser",
      "source": "smart_batch",
      "headlessRun": false,
      "creditsSpent": 0,
      "rows": [
        {
          "rowIndex": 0,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "123456789",
            "documentNumber": "123456789"
          },
          "status": "pending",
          "results": {},
          "errors": []
        },
        {
          "rowIndex": 1,
          "inputData": {
            "Document Type": "CC",
            "documentType": "CC",
            "Document Number": "1007463534",
            "documentNumber": "1007463534"
          },
          "status": "pending",
          "results": {},
          "errors": []
        }
      ],
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:05:00.000Z",
      "updatedAt": "2026-11-24T20:05:00.000Z"
    },
    "columns": [
      "Document Type",
      "documentType",
      "Document Number",
      "documentNumber"
    ],
    "accepted": 2,
    "rejected": 0,
    "rejectedRows": [],
    "estimate": {
      "itemCount": 2,
      "creditsPerItem": 0.04,
      "totalCredits": 0.08,
      "breakdown": [
        {
          "sequence": 1,
          "featureCode": "co-cedula",
          "price": 0.04,
          "total": 0.08
        }
      ]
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

#### 404

```json
{
  "message": "batch_configuration_not_found",
  "code": "NotFound"
}
```

#### 409 (Ingestão / Config)

```json
{
  "message": "batch_file_is_empty",
  "code": "Conflict"
}
```

Ingira um payload CSV, XLSX ou JSONL em um novo `SmartBatch`. O servidor decodifica texto bruto ou URLs de dados em base64, aplica `MAX_ROWS` (`20000` por padrão), resolve cabeçalhos de colunas e aliases em camelCase em relação às dependências de etapas da sua `BatchConfiguration` e calcula uma estimativa de custo em créditos.

As linhas aceitas são salvas no lote com status `pending`, enquanto as linhas malformadas são retornadas em `rejectedRows`. Envie `autoStart: true` para verificar as permissões de endpoint da conta e iniciar o processamento imediatamente; caso contrário, nenhuma consulta é executada e nenhum crédito é gasto.

### Notas

- A análise do arquivo aplica `MAX_ROWS` (padrão `20000`) e gera aliases de cabeçalho em camelCase automaticamente para que colunas como `Document Number` sejam resolvidas para `documentNumber`.
- Para planilhas `.xlsx`, envie uma URL de dados em base64 (`data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,<payload>`) com `format: "xlsx"`.
- Os erros `409 Conflict` incluem `batch_file_has_no_sheets`, `batch_file_is_empty`, `batch_file_has_no_rows`, `batch_file_has_no_usable_rows`, `batch_jsonl_parse_failed_on_line_`, `batch_configuration_has_no_steps` e `endpoints_not_in_account`.
- Erros de validação de linhas inválidas (`0` linhas válidas), erros de formato não suportado e erros de limite `MAX_ROWS` retornam HTTP `500`.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Criar um Smart Batch](/verifik-pt/smart-reports/create-a-smart-batch)
- [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-batches/from-file
```

- Parâmetros do corpo: `batchConfiguration`, `name`, `content`, `format`, `autoStart`
