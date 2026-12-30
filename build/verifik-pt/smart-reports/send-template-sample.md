# Enviar amostra do template

> Renderize um PDF de amostra de Smart Report e envie por e-mail para um ou mais destinatários para revisão das partes interessadas
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/send-template-sample/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/{id}/send-sample`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do template de Smart Report. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `recipients` | `string[]` | Yes | — | Array de endereços de e-mail válidos dos destinatários (mínimo de 1). |
| `sampleData` | `object` | Yes | — | Payload de exemplo contendo inputData, results, batchName e rowIndex. |
| `subject` | `string` | No | `usando` | Linha de assunto personalizada do e-mail. Assume ` Sample Report: <name> como padrão usando o name` do template. Example: `Sample Report: Colombia Driver Onboarding`. |
| `language` | `string` | No | — | Idioma do texto do e-mail: "en" ou "es". O padrão é "es". |
| `printHtml` | `string` | No | — | Documento HTML pré-renderizado opcional para converter em PDF em vez de renderizar a partir das sections do template. |
| `pdfBase64` | `string` | No | — | Anexo PDF codificado em base64 opcional para enviar diretamente sem geração de PDF no servidor. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "recipients": [
    "compliance@acme.example"
  ],
  "subject": "Sample Report: Colombia Driver Onboarding",
  "language": "en",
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

#### 200

```json
{
  "success": true,
  "message": "Sample email sent successfully",
  "recipients": [
    "compliance@acme.example"
  ],
  "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
  "delivery": {
    "sentAt": "2026-09-10T04:15:22.000Z",
    "recipients": [
      "compliance@acme.example"
    ],
    "subject": "Sample Report: Colombia Driver Onboarding",
    "status": "sent",
    "messageId": "<a1b2c3d4-5678-90ef-1234-567890abcdef@verifik.co>",
    "errorMessage": null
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
  "message": "\"recipients\" must contain at least 1 items",
  "code": "MissingParameter"
}
```

Renderize um template de Smart Report salvo (`{id}`) com `sampleData` e envie o PDF resultante por e-mail diretamente para um ou mais `recipients`. Opcionalmente, forneça `printHtml` para ignorar a geração de HTML ou `pdfBase64` para anexar um buffer de PDF pré-renderizado.

Em pipelines de CI/CD headless, fluxos de aprovação de templates e automações com agentes de IA, use este endpoint para distribuir pré-visualizações formatadas de relatórios a revisores de conformidade ou partes interessadas do produto sem precisar configurar sua própria infraestrutura de e-mail. Corpos de requisição JSON de até `64MB` são aceitos para acomodar fontes incorporadas, logotipos, HTML pré-renderizado ou PDFs em base64.

### Notas

- Diferente de outros endpoints de template que encapsulam payloads em `{ "data": ... }`, `send-sample` retorna os campos `success`, `message`, `recipients`, `messageId` e `delivery` no nível superior.
- Se `language` for omitido, o e-mail assume `"es"` por padrão. Passe `"en"` para notificações em inglês às partes interessadas.
- Para salvar o PDF renderizado localmente em vez de enviá-lo por e-mail, use [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Consultar um template de relatório](/verifik-pt/smart-reports/retrieve-a-report-template)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/send-sample
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `recipients`, `sampleData`, `subject`, `language`, `printHtml`, `pdfBase64`
