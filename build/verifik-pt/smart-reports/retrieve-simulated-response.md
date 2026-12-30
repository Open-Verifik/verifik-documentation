# Consultar uma resposta simulada

> Obtenha um payload simulado de sandbox, estrutura de campos e variantes vazias ou ausentes para um código específico de endpoint do catálogo
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-simulated-response/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `code` | `string` | Yes | — | Código do endpoint do catálogo obtido em Listar respostas simuladas. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `availability` | `string` | No | — | Estado simulado a retornar em sample: "data", "empty" ou "missing". O padrão é "data". |
| `listSize` | `integer` | No | — | Quantidade de itens sintéticos a gerar para campos de array/lista. Intervalo válido: 2 a 30. Example: `5`. |

### Example Path Parameters

```json
{
  "code": "code_123456"
}
```

### Example Query

```json
{
  "availability": "data",
  "listSize": 5
}
```

### Sample Responses

#### 200 (Encontrado)

```json
{
  "data": {
    "code": "co_cedula",
    "found": true,
    "name": "Colombia National ID Verification",
    "country": "Colombia",
    "category": "citizen",
    "method": "GET",
    "url": "https://api.verifik.co/v2/co/cedula",
    "inputs": [
      "documentType",
      "documentNumber"
    ],
    "availability": "data",
    "outline": {
      "fullName": "string",
      "documentNumber": "string",
      "status": "string"
    },
    "sample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "dataSample": {
      "fullName": "MATEO ROJAS",
      "documentNumber": "1020304050",
      "status": "VIGENTE"
    },
    "emptySample": {}
  }
}
```

#### 200 (Não encontrado)

```json
{
  "data": {
    "code": "unknown_code",
    "found": false,
    "outline": {},
    "sample": {},
    "note": "No simulated response found in sandbox endpoint inventory for the requested code."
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
  "message": "\"availability\" must be one of [data, empty, missing]",
  "code": "MissingParameter"
}
```

Obtenha a resposta simulada de sandbox, o `outline` de campos, `dataSample` e `emptySample` para um `code` de endpoint do catálogo descoberto via [Listar respostas simuladas](/verifik-pt/smart-reports/list-simulated-responses). Você pode alternar o estado retornado em `sample` entre registros preenchidos (`"data"`), correspondências vazias (`"empty"`) ou dados ausentes (`"missing"`), e controlar a quantidade de linhas em arrays com `listSize`.

Em design de templates headless e fluxos de trabalho automatizados de QA, este endpoint permite validar como seu template renderiza casos extremos — como tabelas vazias, campos opcionais ausentes ou arrays com várias páginas (`listSize` de `2` a `30`) — antes de salvar ou publicar um template para pipelines `SmartBatch` em produção.

### Notas

- Se `{code}` não estiver presente no inventário do sandbox, o endpoint retorna HTTP `200` com `found: false`, objetos `outline` e `sample` vazios e um campo explicativo `note`.
- `listSize` aceita inteiros de `2` a `30` e é útil para testar paginação de PDFs multipágina via [Baixar amostra do template](/verifik-pt/smart-reports/download-template-sample).
- Este endpoint não executa verificações ao vivo e não consome créditos.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar respostas simuladas](/verifik-pt/smart-reports/list-simulated-responses)
- [Inspecionar dados de exemplo](/verifik-pt/smart-reports/introspect-sample-data)
- [Gerar layout do template](/verifik-pt/smart-reports/generate-template-layout)
- [Pré-visualizar HTML do template](/verifik-pt/smart-reports/preview-template-html)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses/{code}
```

- Parâmetros de caminho: `code`
- Parâmetros de consulta: `availability`, `listSize`
