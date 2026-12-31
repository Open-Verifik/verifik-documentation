# Gerar layout do template

> Gere, adicione ou edite seções estruturadas de Smart Report a partir de linguagem natural usando IA
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/generate-template-layout/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/generate-layout`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `prompt` | `string` | Yes | — | Instruções em linguagem natural descrevendo o layout a criar, as seções a adicionar ou as alterações a aplicar no modo de edição. |
| `mode` | `string` | Yes | — | Modo de geração: "create", "edit" ou "append". |
| `previewData` | `object` | No | — | JSON de verificação de exemplo (por exemplo, inputData, results, batchName) usado para embasar as expressões dataPath e as colunas geradas. |
| `currentSections` | `object[]` | No | — | Array ReportSection existente. Recomendado no modo "append" para que as novas seções geradas continuem a sequência atual de order. |
| `selectedSection` | `object / null` | No | — | Objeto ReportSection de destino a modificar quando mode é "edit". Se for null ou omitido no modo "edit", o comportamento recorre ao modo "create". |

### Example Request Body

```json
{
  "prompt": "Create a clean 2-column driver summary section followed by a table of traffic citations.",
  "mode": "create",
  "previewData": {
    "batchName": "Driver Onboarding",
    "rowIndex": 0,
    "inputData": {
      "documentType": "CC",
      "documentNumber": "1020304050"
    },
    "results": {
      "identity": {
        "fullName": "Mateo Rojas",
        "status": "active"
      },
      "fines": [
        {
          "code": "C02",
          "amount": 580000,
          "status": "pending"
        }
      ]
    }
  }
}
```

### Sample Responses

#### 200 (modo create / append)

```json
{
  "data": [
    {
      "id": "sec-driver-summary",
      "type": "keyValueGrid",
      "order": 0,
      "label": "Driver Summary",
      "dataPath": "results.identity",
      "columnsPerRow": 2
    },
    {
      "id": "sec-traffic-fines",
      "type": "dataTable",
      "order": 1,
      "label": "Traffic Citations",
      "dataPath": "results.fines",
      "columns": [
        {
          "key": "code",
          "label": "Code"
        },
        {
          "key": "amount",
          "label": "Amount"
        },
        {
          "key": "status",
          "label": "Status"
        }
      ]
    }
  ]
}
```

#### 200 (modo edit)

```json
{
  "data": {
    "id": "sec-driver-summary",
    "type": "keyValueGrid",
    "order": 0,
    "label": "Driver Identity Summary",
    "dataPath": "results.identity",
    "columnsPerRow": 3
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

#### 409

```json
{
  "message": "\"prompt\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "Failed to generate valid report layout from AI response",
  "code": "InternalServerError"
}
```

Gere, adicione ou edite definições estruturadas de `ReportSection` a partir de um `prompt` em linguagem natural usando o modelo de layout da Verifik (temperatura `0.2`). Passe dados de verificação de exemplo em `previewData` para que o modelo alinhe as vinculações de `dataPath` e os layouts de coluna das seções com a estrutura real do seu payload.

Em construtores de relatórios headless e pipelines de agentes de IA, use este endpoint para criar layouts completos (`"create"`), acrescentar novas seções a um template existente (`"append"`) ou refinar uma única seção (`"edit"`) sem escrever o JSON da seção manualmente. Combine esta chamada com [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html) para inspecionar o resultado renderizado antes de persistir com [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template) ou [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template).

### Notas

- Os modos `"create"` e `"append"` retornam `{ "data": [ ...ReportSection ] }` (um array), enquanto o modo `"edit"` com um `selectedSection` não nulo retorna `{ "data": { ...ReportSection } }` (um único objeto).
- Chamar `"edit"` com `selectedSection: null` ou omitir `selectedSection` recorre ao modo `"create"` e retorna um array.
- Este endpoint não grava no banco de dados. Passe as `sections` retornadas para [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html) para inspecionar o HTML ou para [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template) para salvá-las.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Inspecionar dados de exemplo](/verifik-pt/smart-reports/introspect-sample-data)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)
- [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template)
- [Atualizar um template de relatório](/verifik-pt/smart-reports/update-a-report-template)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/generate-layout
```

- Parâmetros do corpo: `prompt`, `mode`, `previewData`, `currentSections`, `selectedSection`
