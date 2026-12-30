# Listar presets de relatório

> Liste os presets de sistema selecionados do Smart Report com disponibilidade na conta, etapas do fluxo de trabalho e schemas de entrada resolvidos
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-report-presets/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batch-presets`

Também acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batch-presets usando seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada nesta rota com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | Filtro de código de país. Aparado e convertido para maiúsculas pelo servidor (por exemplo, CO). |
| `category` | `string` | No | — | Filtro de categoria do preset. Valores permitidos: citizen, company ou vehicle. Values: `citizen`, `company`, `vehicle`. |
| `tier` | `string` | No | — | Filtro de profundidade do preset. Valores permitidos: essential ou comprehensive. Values: `essential`, `comprehensive`. |
| `search` | `string` | No | — | Correspondência regex sem distinção entre maiúsculas e minúsculas em name, description e systemKey. |
| `text` | `string` | No | — | Alias para search. |

### Example Query

```json
{
  "country": "CO",
  "category": "citizen",
  "tier": "essential"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "templateId": "67d1b2c3e4f5a60718293a01",
      "systemKey": "co.citizen.essential",
      "name": "Colombia Citizen Essential",
      "description": "Core Colombian identity and registry verification for citizens.",
      "country": "CO",
      "category": "citizen",
      "tier": "essential",
      "stepCount": 2,
      "available": true,
      "presetSteps": [
        {
          "sequence": 1,
          "appFeatureCode": "co-cedula",
          "queryMode": "byDocument",
          "featureName": "Colombian Cédula Validation"
        },
        {
          "sequence": 2,
          "appFeatureCode": "co-procuraduria",
          "queryMode": "byDocument",
          "featureName": "Colombian Procuraduría Check"
        }
      ],
      "inputSchema": {
        "stepCount": 2,
        "estimatedCreditsPerRow": 0.15,
        "requiredFields": [
          {
            "field": "documentType",
            "apiField": "documentType",
            "type": "string",
            "required": true,
            "enum": [
              "CC",
              "CE"
            ]
          },
          {
            "field": "documentNumber",
            "apiField": "documentNumber",
            "type": "string",
            "required": true
          }
        ],
        "optionalFields": [],
        "jsonSchema": {
          "type": "object",
          "properties": {
            "documentType": {
              "type": "string",
              "enum": [
                "CC",
                "CE"
              ]
            },
            "documentNumber": {
              "type": "string"
            }
          },
          "required": [
            "documentType",
            "documentNumber"
          ]
        },
        "exampleInput": {
          "documentType": "CC",
          "documentNumber": "123456789"
        }
      }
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
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

Liste os presets de sistema selecionados do Smart Report disponíveis para a sua conta. Cada preset inclui seu `systemKey`, metadados (`country`, `category`, `tier`), disponibilidade na conta (`available`), `presetSteps` ordenados e um `inputSchema` resolvido com `exampleInput` pronto para execução headless ou agentes de IA.

O `inputSchema` resolvido exclui automaticamente parâmetros internos de execução e entradas de etapas já fornecidas por meio de dependências encadeadas do `visitaFlow`, deixando apenas os campos que o chamador precisa enviar. Listar presets é uma chamada de descoberta somente leitura e não consome créditos. Este endpoint também é exposto como a ferramenta MCP `smart_report_list_presets`.

### Notas

- `country` é aparado e convertido para maiúsculas antes da filtragem (por exemplo, `co` corresponde a `CO`).
- `search` e `text` executam a mesma correspondência de expressão regular sem distinção entre maiúsculas e minúsculas em `name`, `description` e `systemKey`.
- `inputSchema.estimatedCreditsPerRow` estima o custo de créditos por linha entre as etapas habilitadas do preset.
- Quando `available` é `true`, todos os recursos em `presetSteps` estão ativos para o ambiente e prontos para clonar com [Clonar um preset de relatório](/verifik-pt/smart-reports/clone-a-report-preset).
- Para integrações com agentes de IA, este endpoint corresponde à ferramenta MCP `smart_report_list_presets`.

### Relacionado

- [Clonar um preset de relatório](/verifik-pt/smart-reports/clone-a-report-preset)
- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-batch-presets
```

- Parâmetros de consulta: `country`, `category`, `tier`, `search`, `text`
