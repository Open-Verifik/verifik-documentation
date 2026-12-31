# Atualizar um modelo Scan Prompt

> Atualize um modelo Scan Prompt existente
> Canonical docs: https://docs.verifik.co/verifik-pt/ocr-engines/scan-prompt/update-a-scan-prompt-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Atualize um modelo Scan Prompt existente. Os clientes podem atualizar seus próprios modelos personalizados; os modelos do sistema são protegidos.

- Apenas modelos do cliente
- Modelos do sistema protegidos

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId único do modelo a atualizar. Example: `template_id_123`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome do modelo. Example: `Updated CC Template`. |
| `description` | `string` | No | — | Descrição do modelo. Example: `Updated description`. |
| `prompt` | `string` | No | — | Texto do prompt (mínimo de `50` caracteres). |
| `documentTypes` | `string[]` | No | — | Array de tipos de documento aos quais o modelo se aplica. |
| `fields` | `string[]` | No | — | Array de campos a extrair. |
| `format` | `string` | No | — | Formato de saída (por exemplo, `json`). |
| `requiresBackSide` | `boolean` | No | — | Indica se o modelo exige uma imagem do verso. |
| `active` | `boolean` | No | — | Indica se o modelo está ativo. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Example Request Body

```json
{
  "name": "Updated CC Template",
  "description": "Descrição atualizada",
  "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
  "documentTypes": [
    "CC"
  ],
  "fields": [
    "firstName",
    "lastName",
    "documentNumber"
  ],
  "format": "json",
  "requiresBackSide": false,
  "active": true
}
```

### Sample Responses

#### 200 OK

Modelo Scan Prompt atualizado.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Updated CC Template",
    "description": "Updated description",
    "documentTypes": [
      "CC"
    ],
    "fields": [
      "firstName",
      "lastName",
      "documentNumber"
    ],
    "prompt": "From the provided image, extract the following fields: {{fields}} in {{format}} format.",
    "format": "json",
    "requiresBackSide": false,
    "system": false,
    "client": "client_id_789",
    "active": true,
    "version": 1,
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 403 Forbidden

Tentativa de modificar um modelo do sistema.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot update system templates"
}
```

#### 404 Not Found

ID do modelo não encontrado.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Recursos

- **Atualização de modelos**: atualize as propriedades de um modelo existente
- **Controle de acesso**: os clientes só podem atualizar os próprios modelos
- **Proteção de modelos do sistema**: os clientes não podem atualizar os modelos do sistema
- **Atualizações flexíveis**: atualize qualquer propriedade do modelo conforme necessário

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório). Parâmetros do corpo: `name`, `description`, `prompt`, `documentTypes`, `fields`, `format`, `requiresBackSide`, `active`.
