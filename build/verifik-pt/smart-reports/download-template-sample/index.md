# Baixar amostra do template

> Renderize um template do Smart Report para um arquivo PDF binário para download usando dados de exemplo ou HTML personalizado
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/download-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/download-sample`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do template do Smart Report. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sampleData` | `object` | No | — | Payload de exemplo (inputData, results, batchName, rowIndex). Usa template.sampleData se omitido. |
| `printHtml` | `string` | No | — | String HTML pré-renderizada opcional para renderizar diretamente em PDF. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sampleData": {
    "batchName": "Driver Onboarding Sample",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      }
    }
  }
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

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

Renderize um template salvo do Smart Report (`{id}`) em um arquivo PDF binário e transmita-o diretamente na resposta HTTP (`Content-Type: application/pdf`). Você pode fornecer `sampleData` no corpo da requisição, omiti-lo para usar o `sampleData` salvo no template ou enviar `printHtml` pré-renderizado.

Em pipelines headless e suítes de verificação de CI, use este endpoint após iterar com [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html) para inspecionar a paginação real do Chromium ou PDFKit, fontes personalizadas, marcas d'água, cabeçalhos/rodapés e margens da página em disco antes de promover o template para execuções do `SmartBatch` em produção. São aceitos corpos de requisição JSON de até `64MB`.

### Notas

- Não chame `res.json()` em uma resposta `200` deste endpoint; leia a resposta como um buffer binário (`arraybuffer` / `bytes` / `io.Copy`) e grave-a em disco ou armazenamento de objetos.
- Se você omitir `sampleData` e `printHtml` (por exemplo, enviando `{}`), o endpoint usará o `sampleData` salvo no próprio template.
- Para verificações rápidas e iterativas de layout sem geração completa de PDF, use [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html).

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Enviar amostra do template](/verifik-pt/smart-reports/send-template-sample)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Obter um template de relatório](/verifik-pt/smart-reports/retrieve-a-report-template)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `sampleData`, `printHtml`
