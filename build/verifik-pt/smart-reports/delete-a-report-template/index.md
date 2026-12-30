# Excluir um template de relatório

> Exclua um template de Smart Report personalizado pertencente à sua conta de cliente
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/delete-a-report-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/smart-report-templates/{id}`

O proxy do Smart-Agent (https://ai.verifik.co) expõe os mesmos caminhos /v2/... e exige o seu próprio cabeçalho Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do template de Smart Report. |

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
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "country": "CO",
    "category": "citizen",
    "isActive": true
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
  "message": "system_template_readonly",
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

Exclua um template de Smart Report personalizado pertencente ao cliente autenticado. O documento do template excluído é retornado em `{ "data": ... }`.

Em fluxos de trabalho headless e pipelines de testes automatizados, use este endpoint para limpar templates temporários ou desativar designs de relatório obsoletos. Templates `"System"` integrados não podem ser excluídos e retornam `403` (`system_template_readonly`). Excluir um template não consome créditos e não remove relatórios de `SmartBatch` gerados anteriormente.

### Notas

- Templates `"System"` integrados não podem ser excluídos (`403` `system_template_readonly`).
- Após a exclusão, requisições subsequentes de `GET`, `PUT` ou `DELETE` para o mesmo `{id}` retornam `{ "data": null }` (em `GET`) ou `404` `not_found` (em `PUT`/`DELETE`).

### Relacionados

- [Visão geral do SmartReports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e Agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do SmartReports](/verifik-pt/resources/smart-reports-webhooks)
- [Listar templates de relatório](/verifik-pt/smart-reports/list-report-templates)
- [Criar um template de relatório](/verifik-pt/smart-reports/create-a-report-template)
- [Consultar um template de relatório](/verifik-pt/smart-reports/retrieve-a-report-template)

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/smart-report-templates/{id}
```

- Parâmetros de caminho: `id`
