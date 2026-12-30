# Atualizar uma validação de documento

> Atualize um registro existente de validação de documento via PUT /v2/document-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/update-a-document-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

Atualize um registro existente de validação de documento pelo seu _id. Observação: no momento, atualizações genéricas retornam method_not_set; use endpoints de ação dedicados, como PUT /v2/document-validations/{id}/validate (validação de nome), para as transições de estado compatíveis.

- Consulte PUT .../validate para validação de nome
- Restrito ao tenant

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId único da validação de documento. Example: `document_validation_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Status de validação desejado. |
| `documentData` | `object` | No | — | Payload de dados do documento. |
| `riskScore` | `number` | No | — | Pontuação da avaliação de risco. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Example Request Body

```json
{
  "status": "ACTIVE"
}
```

### Sample Responses

#### 405 Not Implemented

A atualização genérica de validação de documento retorna method_not_set.

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING: Comportamento atual da atualização**
Atualizações genéricas em `PUT /v2/document-validations/{id}` retornam atualmente `method_not_set`. Em vez disso, use os endpoints de ação dedicados:
- [Criar uma validação de nome](/verifik-pt/resources/create-a-name-validation) (`PUT /v2/document-validations/{id}/validate`)
- [Criar uma validação de documento](/verifik-pt/resources/create-a-document-validation) (`POST /v2/document-validations`)

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de caminho: `id` (obrigatório). Observação: retorna `method_not_set`; use `PUT /v2/document-validations/{id}/validate` para validação de nome.
