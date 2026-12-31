# Atualizar uma configuração de lote

> Atualize as etapas do fluxo de trabalho, formatos, notificações, vínculo de template ou status ativo de uma Configuração de Lote
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/update-a-batch-configuration/

### Endpoint

**PUT** `https://api.verifik.co/v2/batch-configurations/{id}`

Também acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/batch-configurations/{id} usando seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId da BatchConfiguration a atualizar. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome de exibição da configuração. Aparado, máximo de 150 caracteres. Example: `Colombia KYC Workflow (Updated)`. |
| `description` | `string` | No | — | Resumo opcional do fluxo de trabalho. Máximo de 800 caracteres. |
| `country` | `string` | No | — | Escopo de país. Aparado e convertido para maiúsculas pelo servidor. |
| `steps` | `object[]` | No | — | Substitui o array ordenado de etapas. sequence ausente assume index + 1; retryDelayBaseSeconds é limitado a >= 1 e timeoutSeconds é limitado a >= 5. |
| `inputFormat` | `string` | No | `de` | Formato padrão de entrada: csv, jsonl ou xlsx. |
| `outputFormat` | `string` | No | `de` | Formato padrão de saída: csv, jsonl ou xlsx. |
| `mergeStrategy` | `string` | No | — | Estratégia de execução de etapas: sequential, parallel-independent ou parallel-with-fallback. |
| `notification` | `object` | No | — | Configurações de notificação de conclusão (webhookUrl e emailOnCompletion). Sincroniza automaticamente um Webhook Verifik ativo quando webhookUrl é definido. |
| `scheduleExpression` | `string` | No | — | Expressão de agendamento para execuções automatizadas. |
| `preferredReportTemplate` | `string` | No | — | ObjectId do SmartReportTemplate vinculado a esta configuração. |
| `visitaFlow` | `object` | No | — | Grafo visual de nós que define o encadeamento de etapas (expressões {{results.N.field}} são excluídas das entradas manuais no schema de entrada derivado). |
| `isActive` | `boolean` | No | — | Se a configuração está ativa. Example: `true`. |
| `executor` | `string` | No | — | Alvo de execução: queue, featureRunner ou browser (featureRunner é persistido como browser). Sincroniza lotes filhos não terminais quando alterado. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia KYC Workflow (Updated)",
  "mergeStrategy": "parallel-independent",
  "notification": {
    "webhookUrl": "https://example.com/webhooks/smart-reports",
    "emailOnCompletion": [
      "compliance@example.com"
    ]
  },
  "isActive": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67d1b4a0e4f5a60718293b12",
    "name": "Colombia KYC Workflow (Updated)",
    "description": "Core Colombian identity and registry verification for citizens.",
    "country": "CO",
    "executor": "browser",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "parallel-independent",
    "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": [
        "compliance@example.com"
      ]
    },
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
    "updatedAt": "2026-10-15T15:45:00.000Z"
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
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 422

```json
{
  "message": "BatchConfiguration validation failed: mergeStrategy: `invalid` is not a valid enum value for path `mergeStrategy`.",
  "code": "UnprocessableEntity"
}
```

Atualize uma `BatchConfiguration` existente pertencente à sua conta de cliente. Envie apenas os campos que deseja alterar; os campos omitidos mantêm seus valores atuais.

Quando `steps` é fornecido, o servidor normaliza valores de `sequence` ausentes para `index + 1` e limita `retryDelayBaseSeconds` (`>= 1`) e `timeoutSeconds` (`>= 5`). Atualizar `notification` sincroniza automaticamente o Webhook Verifik associado, e alterar `executor` propaga o novo executor para lotes filhos não terminais. Atualizar uma configuração não executa consultas e não consome créditos.

### Notas

- Enviar `steps` substitui todo o array `steps` na configuração; não aplica patch em etapas individuais no local.
- Valores `sequence` ausentes dentro de `steps` são normalizados para `index + 1`, `retryDelayBaseSeconds` é limitado a `>= 1` e `timeoutSeconds` é limitado a `>= 5`.
- Alterar `executor` sincroniza quaisquer lotes filhos não terminais pertencentes a esta configuração.
- IDs ausentes ou de outro cliente retornam `404` (`not_found`), enquanto erros de validação de schema do Mongoose retornam `422` (`UnprocessableEntity`).

### Relacionado

- [Obter uma configuração de lote](/verifik-pt/smart-reports/retrieve-a-batch-configuration)
- [Obter schema de entrada da configuração](/verifik-pt/smart-reports/retrieve-configuration-input-schema)
- [Excluir uma configuração de lote](/verifik-pt/smart-reports/delete-a-batch-configuration)
- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/batch-configurations/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `name`, `description`, `country`, `steps`, `inputFormat`, `outputFormat`, `mergeStrategy`, `notification`, `scheduleExpression`, `preferredReportTemplate`, `visitaFlow`, `isActive`, `executor`
