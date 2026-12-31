# Criar uma coleção

> Crie uma nova coleção para armazenar os rostos gerados com os serviços de prova de vida da Verifik. As coleções são obrigatórias para a maioria dos serviços biométricos.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-collection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/collections`

Crie uma nova coleção de reconhecimento facial para organizar as pessoas cadastradas em buscas biométricas 1:N, deduplicação e fluxos de prova de vida.

- Namespace de reconhecimento facial
- Restrito ao cliente

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome de exibição da coleção. Example: `Test Example`. |
| `description` | `string` | No | — | Descrição legível opcional. Example: `Example on how to create a collection`. |

### Example Request Body

```json
{
  "name": "Test Example",
  "description": "Exemplo de como criar uma coleção"
}
```

### Sample Responses

#### 200 OK

Coleção de reconhecimento facial recém-criada.

```json
{
  "data": {
    "__v": 0,
    "_id": "65175da13e81e4fabc12345",
    "code": "dac2c81b-96a6-4f19-ab54-d1a72d55b64b",
    "name": "Test Example",
    "client": "65175da13e81e4fabc12345",
    "deleted": false,
    "createdAt": "2023-09-29T23:28:33.894Z",
    "updatedAt": "2023-09-29T23:28:33.894Z",
    "description": "Example on how to create a collection"
  }
}
```

#### 401 / 403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

#### 400 Bad Request

```json
{
  "error": "Invalid request"
}
```

## Notas

- **Autenticação**: envie um token Bearer válido; a nova coleção é associada ao seu cliente.
- **Nome**: `name` é obrigatório; `description` é opcional, mas recomendado para organização.
- **Erros**: `409` / `MissingParameter` normalmente indica campos do corpo ausentes ou inválidos segundo a validação da API.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/collections
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Body: `name` (required), `description` (optional).
