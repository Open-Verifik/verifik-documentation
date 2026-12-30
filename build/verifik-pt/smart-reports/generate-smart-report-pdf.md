# Gerar PDF de Smart Report

> Renderize um PDF a partir de um SmartReport, calcule opcionalmente uma pontuação de verificação, emita webhooks de geração e receba a saída em base64 e as URLs de download.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/generate-smart-report-pdf/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-reports/{id}/generate`

Este endpoint aceita payloads JSON de até 64 MB (para acomodar documentos printHtml personalizados). Ele também pode ser acessado pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-reports/{id}/generate usando o seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartReport. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `engine` | `string` | No | — | Motor de renderização de PDF: "pdfkit" ou "puppeteer". |
| `rowIndex` | `number` | No | `.` | Índice da linha em base zero do SmartBatch vinculado. Assume a linha 0 por padrão. |
| `printHtml` | `string` | No | — | String HTML completa (máx. 64000000 caracteres) usada para templates sem tema contendo <html. |
| `score` | `boolean` | No | — | Se deve calcular verificationScore e armazenar verificationScoreSummary no relatório. Example: `true`. |
| `scoreProfile` | `string` | No | — | Identificador do perfil de pontuação usado quando score está habilitado. Máximo de 64 caracteres. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "engine": "puppeteer",
  "rowIndex": 0,
  "score": true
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
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "pdfEngine": "puppeteer",
    "pdfSize": 148320,
    "generationDurationMs": 1840,
    "generatedAt": "2026-11-24T20:00:04.000Z",
    "verificationScoreSummary": {},
    "rowIndex": 0,
    "externalRefId": "applicant-42"
  },
  "pdf": {
    "buffer": "JVBERi0xLjQK...",
    "size": 148320,
    "engine": "puppeteer",
    "generationDurationMs": 1840,
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
  },
  "verificationScore": {}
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

Renderize um PDF para um `SmartReport` existente usando `"puppeteer"` ou `"pdfkit"`, calcule opcionalmente `verificationScore` e receba o buffer do PDF codificado em base64 junto com `downloadUrl` e `htmlUrl`.

Em caso de sucesso, este endpoint marca o relatório com `status: "generated"`, persiste `verificationScoreSummary` quando a pontuação está habilitada e emite o webhook `smart_batch_report_generated`. Se a geração do PDF falhar, o relatório é marcado com `status: "failed"` e o webhook `smart_batch_report_generation_failed` é emitido.

#### Comportamento de renderização e pontuação

- **Seleção de linha padrão**: Quando `rowIndex` é omitido, a geração assume a linha `0`. Solicitar uma linha fora do intervalo retorna `409 Conflict` (`row_not_found`).
- **HTML personalizado (`printHtml`)**: Ao trabalhar com templates sem tema que fornecem marcação `<html` completa, passe `printHtml` (até `64000000` caracteres).
- **Pontuação de verificação**: Defina `score: true` (e opcionalmente `scoreProfile`) para calcular `verificationScore`, retorná-lo no nível superior da resposta e salvar `verificationScoreSummary` no `SmartReport`. Perfis desconhecidos falham com `409 Conflict` (`unknown_score_profile`).

#### Códigos de erro

| Status | Código / Tipo de erro | Causa |
| ------ | --------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente ou inválido. |
| `403` | `Forbidden` | Tentativa de execução compartilhada via x402; use o seu próprio JWT por cliente. |
| `404` | `not_found` | O ID do relatório não existe ou pertence a outro cliente. |
| `404` | `template_not_found` | O template vinculado não foi encontrado. |
| `404` | `batch_not_found` | O `SmartBatch` vinculado não foi encontrado. |
| `409` | `MissingParameter` | A validação Joi falhou em um ou mais campos. |
| `409` | `row_not_found` | O `rowIndex` solicitado não existe no lote. |
| `409` | `unknown_score_profile` | O `scoreProfile` solicitado não é reconhecido. |
| `422` | `UnprocessableEntity` | Erro de validação do Mongoose. |
| `500` | `InternalServerError` | Falha na renderização do PDF ou processamento interno (marca o relatório como `"failed"` e emite `smart_batch_report_generation_failed`). |

### Webhooks e integração MCP

- **Webhooks**: Emite `smart_batch_report_generated` na criação bem-sucedida do PDF, ou `smart_batch_report_generation_failed` se ocorrerem erros de renderização (e atualiza `status` para `"failed"`). Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).
- **Equivalente MCP**: Agentes de IA podem renderizar o PDF de um relatório diretamente por meio da ferramenta MCP `smart_report_generate_pdf`. Veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).

### Notas

- `pdf.buffer` contém os bytes do PDF codificados em base64 diretamente na resposta JSON; se preferir um fluxo binário de PDF, chame [Baixar PDF do Smart Report](/verifik-pt/smart-reports/download-smart-report-pdf).
- `verificationScore` é incluído na resposta quando `score` está habilitado.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Baixar PDF do Smart Report](/verifik-pt/smart-reports/download-smart-report-pdf)
- [Enviar Smart Report por e-mail](/verifik-pt/smart-reports/send-smart-report-email)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-reports/{id}/generate
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `engine`, `rowIndex`, `printHtml`, `score`, `scoreProfile`
