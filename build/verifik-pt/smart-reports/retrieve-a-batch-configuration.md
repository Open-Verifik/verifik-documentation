# Obter uma configuração de lote

> Obtenha uma única Configuração de Lote por ID na sua conta de cliente
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-a-batch-configuration/

### Endpoint

**GET** `https://api.verifik.co/v2/batch-configurations/{id}`

Também acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/batch-configurations/{id} usando seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId da BatchConfiguration obtido na criação, clonagem ou listagem. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia Citizen Essential",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "isActive": true,
    "steps": [
      {
        "_id": "67d1b4a0e4f5a60718293b13",
        "appFeature": {
          "_id": "65f0a1b2c3d4e5f607182901",
          "name": "Colombian Cédula Validation",
          "code": "co-cedula",
          "url": "/v2/co/cedula",
          "method": "GET",
          "price": 0.05,
          "smartCheckPrice": 0.05,
          "country": "Colombia"
        },
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {},
        "queryMode": "byDocument",
        "inputFieldMapping": {},
        "outputFieldsToKeep": [],
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "createdAt": "2026-10-15T14:20:00.000Z",
    "updatedAt": "2026-10-15T14:20:00.000Z"
  }
}
```

#### 200 não encontrado

```json
{
  "data": null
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

Obtenha uma única `BatchConfiguration` pelo seu ObjectId (`{id}`). A consulta é restrita ao JWT de cliente autenticado e retorna os detalhes de `steps.appFeature` preenchidos e enriquecidos com os preços `ClientFeature` da sua conta.

Se não existir nenhuma configuração correspondente ou se o ID pertencer a outra conta de cliente, o endpoint retorna HTTP `200` com `data: null`. Ler uma configuração não executa consultas e não consome créditos.

### Notas

- Se `{id}` não existir ou pertencer a outra conta de cliente, este endpoint retorna HTTP `200` com `{ "data": null }`.
- Verifique `data !== null` na sua integração antes de ler propriedades de `data`.
- Para inspecionar os campos de entrada obrigatórios/opcionais resolvidos e um payload `exampleInput` de uma configuração, chame [Obter schema de entrada da configuração](/verifik-pt/smart-reports/retrieve-configuration-input-schema).

### Relacionado

- [Obter schema de entrada da configuração](/verifik-pt/smart-reports/retrieve-configuration-input-schema)
- [Atualizar uma configuração de lote](/verifik-pt/smart-reports/update-a-batch-configuration)
- [Excluir uma configuração de lote](/verifik-pt/smart-reports/delete-a-batch-configuration)
- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}
```

- Parâmetros de caminho: `id`
