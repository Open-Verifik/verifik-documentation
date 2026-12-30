# Obter HTML do Smart Report

> Obtenha o HTML renderizado do relatório, os dados da linha do lote e a pontuação de verificação opcional dentro de um envelope JSON.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-smart-report-html/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-reports/{id}/html`

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-reports/{id}/html usando o seu próprio cabeçalho Authorization: Bearer </head><body><h1>Verification Report</h1></body></html>",
    "verificationScore": {},
    "row": {
      "rowIndex": 0,
      "status": "completed",
      "inputData": {
        "documentType": "CC",
        "documentNumber": "123456789"
      },
      "results": {},
      "errors": []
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
  "message": "template_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "unknown_score_profile",
  "code": "unknown_score_profile"
}
```

Obtenha o HTML renderizado de um `SmartReport`, juntamente com seus campos vinculados `batchId`, `templateId`, `rowIndex`, `verificationScore` opcional e o payload correspondente de `row` (`rowIndex`, `status`, `inputData`, `results`, `errors`).

**Importante**: Este endpoint responde com `Content-Type: application/json` e retorna a string HTML dentro de `data.html`, **não** como um documento `text/html` bruto.

#### Códigos de erro

| Status | Código / Tipo de erro | Causa |
| ------ | --------------------- | ----- |
| `401` | `Unauthorized` | JWT ausente ou inválido. |
| `403` | `Forbidden` | Tentativa de execução compartilhada via x402; use o seu próprio JWT por cliente. |
| `404` | `not_found` | O ID do relatório não existe ou pertence a outro cliente. |
| `404` | `template_not_found` | O template vinculado não foi encontrado. |
| `409` | `MissingParameter` | A validação Joi falhou nos parâmetros de consulta ou de caminho. |
| `409` | `row_not_found` | O `rowIndex` solicitado não existe no lote. |
| `409` | `unknown_score_profile` | O `scoreProfile` informado não é reconhecido. |
| `422` | `UnprocessableEntity` | Erro de validação do Mongoose. |

### Webhooks e integração MCP

- **Equivalente MCP**: Agentes de IA podem obter o HTML renderizado do relatório e a estrutura da linha por meio da ferramenta MCP `smart_report_get_html`. Veja [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents).
- **Webhooks**: O caminho `htmlUrl` (`/v2/smart-reports/{id}/html`) é incluído nas respostas de [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report), [Consultar um Smart Report](/verifik-pt/smart-reports/retrieve-a-smart-report) e [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf). Veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks).

### Notas

- Como a resposta HTTP utiliza `application/json`, extraia `data.html` do payload JSON antes de incorporá-lo em uma webview, iframe ou renderizador de PDF.
- `data.verificationScore` está presente quando `score=true` é enviado.
- `data.row` é `null` caso nenhum objeto de linha do lote esteja anexado para o contexto.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Gerar PDF de Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf)
- [Baixar PDF do Smart Report](/verifik-pt/smart-reports/download-smart-report-pdf)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-reports/{id}/html
```

- Parâmetros de caminho: `id`
- Parâmetros de consulta: `rowIndex`, `preview`, `score`, `scoreProfile`
