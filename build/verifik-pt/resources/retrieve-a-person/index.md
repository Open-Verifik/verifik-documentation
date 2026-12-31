# Obter uma pessoa

> Obtenha um registro de pessoa específico pelo seu identificador único
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Obtenha um único registro de pessoa cadastrada pelo _id do MongoDB, incluindo coleções, notas, status e metadados do cadastro.

- Consulta gratuita (0 créditos)
- Restrito ao tenant

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` do MongoDB da pessoa. Example: `person_123456789`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

Objeto da pessoa cadastrada.

```json
{
  "id": "PR2K9",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": {
      "year": 1990,
      "month": 1,
      "day": 15
    },
    "nationality": "US",
    "collections": [
      "collection_123456789"
    ],
    "notes": "VIP customer",
    "client": "client_123456789",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Person not found",
  "message": "PERSON_NOT_FOUND"
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## Notas

- `{id}` é o `_id` da pessoa retornado pelos endpoints de criação, busca ou listagem.
- Consulte [O objeto Person](/verifik-pt/resources/the-person-object) para ver todos os campos.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório).
