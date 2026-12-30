# Listar Smart Reports

> Liste os Smart Reports do cliente autenticado com filtros opcionais, ordenação e paginação.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-smart-reports/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports`

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-reports usando o seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `smartBatch` | `string` | No | — | Filtra relatórios vinculados a um ObjectId de SmartBatch específico. |
| `template` | `string` | No | — | Filtra relatórios vinculados a um ObjectId de template específico. |
| `status` | `string` | No | — | Valores permitidos: "draft", "pending", "generating", "generated", "failed", "sent". Aceito pela validação Joi para compatibilidade futura; a filtragem atual da listagem opera sobre smartBatch, template, externalRefId e createdByChannel. Values: `"draft"`, `"pending"`, `"generating"`, `"generated"`, `"failed"`, `"sent"`. |
| `externalRefId` | `string` | No | — | Filtra pelo seu identificador externo de correlação. Máximo de 200 caracteres. Example: `applicant-42`. |
| `createdByChannel` | `string` | No | — | Filtra pelo canal de origem: "portal", "api", "mcp", "x402" ou "webhook". |
| `page` | `number` | No | — | Número da página a recuperar. Fornecer page habilita saída paginada com total, limit, page e pages. Example: `1`. |
| `limit` | `number` | No | `quando` | Quantidade máxima de itens por página. Assume 20 como padrão quando page é definido. |
| `sort` | `string` | No | `quando` | Campo e direção de ordenação. Assume "-updatedAt" como padrão quando page é definido. |

### Example Query

```json
{
  "createdByChannel": "api",
  "externalRefId": "applicant-42",
  "page": 1,
  "limit": 20,
  "sort": "-updatedAt"
}
```

### Sample Responses

#### 200 OK (Com page)

```json
{
  "data": [
    {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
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
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "generated",
      "template": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d2"
      },
      "smartBatch": {
        "_id": "6801a2b3c4d5e6f7a8b9c0d3"
      },
      "client": {
        "_id": "507f1f77bcf86cd799439013"
      },
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "rowIndex": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "\"smartBatch\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Liste os registros `SmartReport` pertencentes ao cliente autenticado. Os resultados populam `template`, `smartBatch` e `client`, e podem ser filtrados por `smartBatch`, `template`, `externalRefId` e `createdByChannel`, com paginação e ordenação opcionais.

Quando você passa `page`, a resposta inclui metadados de paginação (`total`, `limit`, `page` e `pages`). Omita `page` para receber a lista correspondente dentro de `{ data: [...] }` sem metadados de paginação.

#### Notas sobre filtragem e paginação

- **Parâmetro `status` compatível com futuras versões**: O Joi valida `status` contra `"draft"`, `"pending"`, `"generating"`, `"generated"`, `"failed"` e `"sent"`, enquanto a consulta de listagem subjacente atualmente filtra por `smartBatch`, `template`, `externalRefId` e `createdByChannel`.
- **Dois formatos de resposta `200`**: Envie `page` sempre que seu dashboard ou tarefa de sincronização precisar de `total` e `pages`; omita `page` para obter um payload `{ data: [...] }` mais simples.

### Notas

- `GET /v2/smart-reports` popula `template`, `smartBatch` e `client` em cada `SmartReport` retornado.
- Valores inválidos de parâmetros de consulta falham na validação Joi com `409 MissingParameter`.
- Para inspecionar um único relatório com os campos prontos `downloadUrl` e `htmlUrl`, use [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report).
- Para executar um novo relatório de ponta a ponta sem gerenciar registros `SmartBatch` e `SmartReport` separadamente, use [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Criar um Smart Report](/verifik-pt/smart-reports/create-a-smart-report)
- [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports
```

- Parâmetros de consulta: `smartBatch`, `template`, `status`, `externalRefId`, `createdByChannel`, `page`, `limit`, `sort`
