# Obter uma coleção

> Obtenha uma coleção gerada usando seu _id específico, que não deve ser confundido com o parâmetro code.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-a-collection/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Obtenha uma única coleção de reconhecimento facial pelo seu _id único do MongoDB (e não pelo parâmetro code, que é um UUID).

- Consulta gratuita (0 créditos)
- Usa _id (não o código UUID)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único da coleção (`_id` nas respostas, não `code`). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

Um único objeto de coleção dentro de data.

```json
{
  "data": {
    "_id": "65b9592267cc4f096dbe743d",
    "deleted": false,
    "name": "Ejemplo Ene 30",
    "project": "65b955fe0577440932c77481",
    "description": "default collection for project 65b955fe0577440932c77481",
    "client": "6158e492dd0767a2b8b3f829",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "updatedAt": "2024-01-30T20:16:34.841Z",
    "createdAt": "2024-01-30T20:16:34.841Z",
    "__v": 0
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

#### 404 Not Found

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

## Notas

- **`id` x `code`**: esta rota usa o `_id` do documento da coleção, não o campo `code`.
- **Objeto único**: a resposta traz uma única coleção em `data`.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de caminho: `id` (`_id` obrigatório).
