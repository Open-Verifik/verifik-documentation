# Consultar um Smart Report

> Busque um único SmartReport por ID com referências populadas de template, smartBatch e client, além das URLs de download de PDF e HTML.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-a-smart-report/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}`

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-reports/{id} usando o seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartReport retornado por POST /v2/smart-reports/run, POST /v2/smart-reports ou GET /v2/smart-reports. |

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
    "pdfEngine": "puppeteer",
    "pdfSize": 148320,
    "generationDurationMs": 1840,
    "generatedAt": "2026-11-24T20:00:04.000Z",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
  }
}
```

#### 200 OK (Não encontrado / Null)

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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Consulte um único `SmartReport` pelo seu ID. A resposta popula `template`, `smartBatch` e `client`, e anexa os caminhos prontos para uso `downloadUrl` (`/v2/smart-reports/{id}/download`) e `htmlUrl` (`/v2/smart-reports/{id}/html`).

Este endpoint também é o destino de polling (`pollUrl`) retornado quando `POST /v2/smart-reports/run` é executado no modo `"async"` ou faz fallback para `202 Accepted` após o prazo síncrono de 90 segundos. Se o ID do relatório não existir ou pertencer a um cliente diferente, o endpoint retorna HTTP `200 OK` com `{ "data": null }`.

### Webhooks e integração MCP

- **Polling vs Webhooks**: Para execuções assíncronas, você pode fazer polling em `GET /v2/smart-reports/{id}` até que `data.status` estabilize (`"generated"`, `"sent"` ou `"failed"`), ou assinar os eventos de webhook (`smart_batch_report_generated`, `smart_batch_report_generation_failed`, `smart_batch_report_sent`, `smart_batch_report_delivery_failed`). Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).
- **Equivalente MCP**: Agentes de IA podem obter um registro de relatório usando a ferramenta MCP `smart_report_get`. Veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).

### Notas

- Relatórios inexistentes ou pertencentes a outro cliente retornam `200 OK` com `{ "data": null }` em vez de `404`.
- `downloadUrl` e `htmlUrl` são caminhos relativos da API que podem ser anexados a `https://api.verifik.co` (ou `https://ai.verifik.co`).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Baixar PDF do Smart Report](/verifik-pt/smart-reports/download-smart-report-pdf)
- [Obter HTML do Smart Report](/verifik-pt/smart-reports/retrieve-smart-report-html)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}
```

- Parâmetros de caminho: `id`
