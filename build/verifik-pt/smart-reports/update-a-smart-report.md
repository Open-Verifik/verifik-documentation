# Atualizar um Smart Report

> Atualize campos de um registro SmartReport existente, incluindo nome, status, snapshots, metadados, resumo de pontuação ou configurações de webhook.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/update-a-smart-report/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-reports/{id}`

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-reports/{id} usando o seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartReport a atualizar. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome de exibição do relatório. Example: `Background Check - Applicant 42 (Reviewed)`. |
| `status` | `string` | No | — | Status do relatório: "draft", "generating", "generated", "sent" ou "failed". |
| `pdfUrl` | `string` | No | — | URL armazenada para o artefato PDF gerado. |
| `pdfSize` | `number` | No | — | Tamanho do PDF gerado em bytes. |
| `htmlSnapshot` | `string` | No | — | Snapshot HTML salvo do relatório renderizado. |
| `pageCount` | `number` | No | — | Contagem de páginas do PDF gerado. |
| `pdfEngine` | `string` | No | — | Motor de renderização: "pdfkit" ou "puppeteer". |
| `generatedAt` | `string` | No | — | Carimbo de data/hora ISO 8601 de quando o relatório foi gerado. |
| `generationDurationMs` | `number` | No | — | Duração da geração do PDF em milissegundos. |
| `dataSnapshot` | `object` | No | — | Snapshot da linha ou dos dados de entrada usados para o relatório. |
| `externalRefId` | `string` | No | — | Identificador de correlação do chamador. Example: `applicant-42-v2`. |
| `webhookUrl` | `string` | No | — | URL de substituição de webhook http ou https por relatório. Example: `https://webhooks.example.com/verifik`. |
| `rowIndex` | `number` | No | — | Índice da linha em base zero associado a este relatório. |
| `createdByChannel` | `string` | No | — | Canal de origem: "portal", "api", "mcp", "x402" ou "webhook". |
| `verificationScoreSummary` | `object` | No | — | Metadados de resumo da pontuação de verificação. |
| `error` | `object ou string` | No | — | Payload ou mensagem de erro registrada para estados com falha. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Background Check - Applicant 42 (Reviewed)",
  "externalRefId": "applicant-42-v2",
  "webhookUrl": "https://webhooks.example.com/verifik"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42 (Reviewed)",
    "status": "generated",
    "externalRefId": "applicant-42-v2",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:05:00.000Z"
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
  "message": "\"status\" must be one of [draft, generating, generated, sent, failed]",
  "code": "MissingParameter"
}
```

Atualize um `SmartReport` existente pertencente ao cliente autenticado. Envie apenas os campos que deseja modificar; os campos omitidos na requisição permanecem inalterados.

Se o ID do relatório não existir ou pertencer a outro cliente, o endpoint retorna `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`).

### Webhooks e integração MCP

- Atualizar `webhookUrl` ou `externalRefId` atualiza a URL de callback de destino e o ID de correlação usados por chamadas subsequentes de [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf) e [Enviar Smart Report por e-mail](/verifik-pt/smart-reports/send-smart-report-email). Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).
- Para inspecionar o registro atualizado ou executar operações headless de relatório por meio de um agente de IA, veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).

### Notas

- Atualizar um `SmartReport` modifica apenas os campos armazenados no relatório; isso não regenera automaticamente um PDF nem envia e-mails. Chame [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf) ou [Enviar Smart Report por e-mail](/verifik-pt/smart-reports/send-smart-report-email) quando quiser renderizar novamente ou enviar.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report)
- [Excluir um Smart Report](/verifik-pt/smart-reports/delete-a-smart-report)

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/smart-reports/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `name`, `status`, `pdfUrl`, `pdfSize`, `htmlSnapshot`, `pageCount`, `pdfEngine`, `generatedAt`, `generationDurationMs`, `dataSnapshot`, `externalRefId`, `webhookUrl`, `rowIndex`, `createdByChannel`, `verificationScoreSummary`, `error`
