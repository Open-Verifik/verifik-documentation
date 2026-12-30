# Excluir uma configuração de lote

> Exclua uma Configuração de Lote pertencente à sua conta de cliente e receba o documento removido
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/delete-a-batch-configuration/

### Endpoint

**DELETE** `https://api.verifik.co/v2/batch-configurations/{id}`

Também acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/batch-configurations/{id} usando seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId da BatchConfiguration a excluir. |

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
        "appFeature": "65f0a1b2c3d4e5f607182901",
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

Exclua uma `BatchConfiguration` pertencente à sua conta de cliente. O endpoint remove o documento de configuração e retorna o documento excluído em `data`.

Se `{id}` não existir ou pertencer a outra conta de cliente, o endpoint retorna `404` (`not_found`). Excluir uma configuração não executa consultas e não consome créditos.

### Notas

- Excluir uma configuração retorna o documento excluído dentro de `data`. Requisições `GET`, `PUT` ou `DELETE` subsequentes usando o mesmo `{id}` não encontrarão mais o registro (`GET` retorna `data: null`; `GET /input-schema`, `PUT` e `DELETE` retornam `404` `not_found`).
- Excluir uma configuração não consome créditos.

### Relacionado

- [Listar configurações de lote](/verifik-pt/smart-reports/list-batch-configurations)
- [Criar uma configuração de lote](/verifik-pt/smart-reports/create-a-batch-configuration)
- [Obter uma configuração de lote](/verifik-pt/smart-reports/retrieve-a-batch-configuration)
- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/batch-configurations/{id}
```

- Parâmetros de caminho: `id`
