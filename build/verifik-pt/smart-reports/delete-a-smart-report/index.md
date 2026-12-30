# Excluir um Smart Report

> Exclua um SmartReport pertencente ao cliente autenticado e receba o documento removido.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/delete-a-smart-report/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-reports/{id}`

Este endpoint também pode ser acessado pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-reports/{id} usando o seu próprio cabeçalho Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartReport a excluir. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d1",
    "template": "6801a2b3c4d5e6f7a8b9c0d2",
    "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
    "name": "Background Check - Applicant 42",
    "status": "generated",
    "externalRefId": "applicant-42",
    "rowIndex": 0,
    "createdByChannel": "api",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:04.000Z"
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
  "message": "Shared x402 execution is forbidden on this endpoint",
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

#### 409

```json
{
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

Exclua um registro `SmartReport` pertencente ao cliente autenticado. Em caso de sucesso, a API retorna o documento `SmartReport` removido dentro de `{ "data": ... }`.

Se o ID do relatório estiver ausente ou pertencer a um cliente diferente, o endpoint retorna `404 Not Found` (`{ "message": "not_found", "code": "NotFound" }`). Excluir um relatório remove o documento `SmartReport` sem excluir os dados de verificação do `SmartBatch` subjacente.

### Notas

- Chamadas subsequentes a `GET /v2/smart-reports/{id}` retornam `{ "data": null }`, enquanto `PUT`, `DELETE`, `/generate`, `/download`, `/html` e `/send-email` retornam `404` (`not_found`).
- Excluir um `SmartReport` não emite webhooks de entrega nem de geração de relatório; veja [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks) e [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents) para detalhes da automação do ciclo de vida.

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar Smart Reports](/verifik-pt/smart-reports/list-smart-reports)
- [Criar um Smart Report](/verifik-pt/smart-reports/create-a-smart-report)

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-reports/{id}
```

- Parâmetros de caminho: `id`
