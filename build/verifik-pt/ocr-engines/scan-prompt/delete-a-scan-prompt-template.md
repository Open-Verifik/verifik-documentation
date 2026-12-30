# Excluir um modelo Scan Prompt

> Exclua um modelo Scan Prompt
> Canonical docs: https://docs.verifik.co/verifik-pt/ocr-engines/scan-prompt/delete-a-scan-prompt-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Exclua permanentemente um modelo Scan Prompt do cliente. Os modelos do sistema não podem ser excluídos com tokens de cliente.

- Exclusão permanente
- Modelos do sistema protegidos

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId único do modelo a excluir. Example: `template_id_123`. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Sample Responses

#### 200 OK

Confirmação do modelo excluído.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Custom CC Template",
    "deleted": true
  }
}
```

#### 403 Forbidden

Tentativa de excluir um modelo do sistema.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot delete system templates"
}
```

#### 404 Not Found

Modelo não encontrado.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Recursos

- **Exclusão de modelos**: exclua modelos permanentemente
- **Controle de acesso**: os clientes só podem excluir os próprios modelos
- **Proteção de modelos do sistema**: os clientes não podem excluir os modelos do sistema
- **Exclusão segura**: verifica o proprietário do modelo antes da exclusão

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- Cabeçalhos: `Accept: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório).
