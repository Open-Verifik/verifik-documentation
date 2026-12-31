# Listar respostas simuladas

> Liste os endpoints do catálogo que possuem respostas simuladas de sandbox preparadas para o design de templates de Smart Report
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/list-simulated-responses/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | No | — | Filtra endpoints simulados por país. Example: `Colombia`. |
| `q` | `string` | No | — | Texto de busca para filtrar endpoints por nome, código ou metadados. Example: `cedula`. |

### Example Query

```json
{
  "country": "Colombia",
  "q": "cedula"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": [
          "documentType",
          "documentNumber"
        ],
        "hasExample": true
      }
    ]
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

Liste os endpoints do catálogo da Verifik que possuem respostas simuladas de sandbox pré-construídas no inventário de design de templates. Filtre por `country` ou consulta de busca (`q`) para descobrir os identificadores `code` dos endpoints e as `inputs` esperadas.

Em construtores de relatórios headless e pipelines de agentes de IA, use este endpoint de descoberta de catálogo para selecionar conjuntos de dados simulados realistas sem executar consultas reais faturáveis nem manipular dados pessoais (PII) de produção. Passe qualquer `code` retornado para [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response) para obter payloads de exemplo para [Inspecionar dados de exemplo](/verifik-pt/smart-reports/introspect-sample-data), [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout) ou [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html).

### Notas

- Consultar respostas simuladas não executa consultas reais de catálogo e não consome créditos.
- Use o `code` de cada item com [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response) para buscar payloads completos `dataSample` e `emptySample`.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Consultar uma resposta simulada](/verifik-pt/smart-reports/retrieve-simulated-response)
- [Inspecionar dados de exemplo](/verifik-pt/smart-reports/introspect-sample-data)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

- Parâmetros de consulta: `country`, `q`
