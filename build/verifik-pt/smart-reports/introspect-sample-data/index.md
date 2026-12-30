# Inspecionar dados de exemplo

> Inspecione um JSON de verificação de exemplo para descobrir caminhos de campos, estruturas e configurações recomendadas de ReportSection
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/introspect-sample-data/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/introspect`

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
| `sampleData` | `object` | Yes | — | Payload de verificação de exemplo com batchName (string), rowIndex (number), inputData (object) e results (object) opcionais. |

### Example Request Body

```json
{
  "sampleData": {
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

#### 200

```json
{
  "data": {
    "nodes": [
      {
        "path": "results.identity",
        "shape": "object",
        "sectionType": "keyValueGrid",
        "alternatives": [
          "card",
          "table"
        ],
        "columns": [
          {
            "key": "fullName",
            "label": "Full Name"
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "suggestion": {
          "type": "keyValueGrid",
          "dataPath": "results.identity"
        }
      },
      {
        "path": "results.fines",
        "shape": "array",
        "sectionType": "dataTable",
        "alternatives": [
          "repeater",
          "table"
        ],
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
        ],
        "suggestion": {
          "type": "dataTable",
          "dataPath": "results.fines"
        }
      }
    ],
    "batch": [
      {
        "path": "inputData",
        "shape": "object",
        "sectionType": "keyValueGrid"
      }
    ],
    "count": 2,
    "truncated": false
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
  "message": "\"sampleData\" is required",
  "code": "MissingParameter"
}
```

Inspecione um payload de verificação `sampleData` e receba um mapa estruturado de caminhos de campos, formatos de valores, escolhas recomendadas de `sectionType`, tipos de seção alternativos, colunas de tabela sugeridas e sugestões de vinculação.

Em autoria de relatórios headless e pipelines de agentes de IA, chame este endpoint logo após buscar um payload em [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response) ou capturar uma linha de `SmartBatch`. Em vez de adivinhar strings de `dataPath` ou escrever lógica frágil de travessia de JSON, sua interface ou agente pode usar os metadados inspecionados de `nodes` e `batch` para montar `sections` válidas diretamente ou enriquecer o contexto de `prompt` para [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout). O inspetor percorre até a profundidade `5` e até `600` nós.

### Notas

- A travessia para na profundidade `5` e tem limite de `600` nós. Quando um payload muito grande atinge o limite, `truncated` é `true`.
- Este endpoint é somente leitura e sem estado; ele não salva um template nem consome créditos de verificação.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)
- [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template)

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/introspect
```

- Parâmetros do corpo: `sampleData`
