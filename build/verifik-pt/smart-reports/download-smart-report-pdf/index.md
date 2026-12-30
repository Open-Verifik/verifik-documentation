# Baixar PDF do Smart Report

> Baixe o fluxo binário do PDF renderizado para uma linha de SmartReport.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/download-smart-report-pdf/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/download`

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-reports/{id}/download usando o seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/pdf` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartReport. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rowIndex` | `number` | No | — | Índice da linha em base zero para baixar. Usa dataSnapshot.rowIndex como fallback e depois 0. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "rowIndex": 0
}
```

### Sample Responses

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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "row_not_found",
  "code": "row_not_found"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

Baixe o arquivo PDF renderizado de um `SmartReport` como um fluxo binário (`Content-Type: application/pdf`). Use este endpoint sempre que o seu backend, portal ou integração precisar dos bytes brutos do PDF em vez do envelope JSON em base64 retornado por [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf).

O parâmetro de consulta opcional `rowIndex` seleciona qual linha do `SmartBatch` vinculado será renderizada ou baixada. Se `rowIndex` for omitido, o endpoint usa `dataSnapshot.rowIndex` no `SmartReport` e, em seguida, `0`.

#### Códigos de erro

| Status | Código / Tipo de erro | Causa |
| ------ | --------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente ou inválido. |
| `403` | `Forbidden` | Tentativa de execução compartilhada via x402; use o seu próprio JWT por cliente. |
| `404` | `not_found` | O ID do relatório não existe ou pertence a outro cliente. |
| `404` | `template_not_found` | O template vinculado não foi encontrado. |
| `409` | `MissingParameter` | A validação Joi falhou nos parâmetros de consulta ou de caminho. |
| `409` | `row_not_found` | O `rowIndex` resolvido não existe no lote. |
| `422` | `UnprocessableEntity` | Erro de validação do Mongoose. |

### Webhooks e integração MCP

- **Webhooks**: O caminho `downloadUrl` (`/v2/smart-reports/{id}/download`) é retornado por [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report), [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report) e [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf), bem como nas notificações de ciclo de vida de relatório documentadas em [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).
- **Equivalente MCP**: Agentes de IA podem obter downloads de PDF do relatório usando a ferramenta MCP `smart_report_download_pdf`. Veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf)
- [Obter HTML do Smart Report](/verifik-pt/smart-reports/retrieve-smart-report-html)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/download
```

- Parâmetros de caminho: `id`
- Parâmetros de consulta: `rowIndex`
