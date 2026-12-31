# Atualizar uma pessoa

> Atualize o registro de uma pessoa no sistema de reconhecimento facial
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/persons/update-a-person/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Atualize parcialmente uma pessoa cadastrada pelo _id do MongoDB. Envie só os campos que quer alterar; enviar images substitui todo o conjunto de rostos cadastrados.

- Permite atualizações parciais
- images[] substitui as poses cadastradas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` do MongoDB da pessoa. Example: `person_123456789`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nome completo (os dígitos podem ser removidos no servidor). Example: `John Doe Updated`. |
| `images` | `string[]` | No | — | 1 a 3 imagens do rosto em base64 puro. **Substitui** todos os rostos cadastrados por este conjunto (não acrescenta). |
| `gender` | `string` | No | — | Código de gênero (`M` ou `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | Data ISO 8601 (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | Nacionalidade ou código do país. Example: `US`. |
| `collections` | `string[]` | No | — | IDs das coleções a associar à pessoa. |
| `notes` | `string` | No | — | Notas livres. Example: `Updated VIP customer`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Example Request Body

```json
{
  "name": "John Doe Updated",
  "gender": "M",
  "notes": "Updated VIP customer"
}
```

### Sample Responses

#### 200 OK

Objeto da pessoa atualizada.

```json
{
  "id": "PU4R2",
  "data": {
    "_id": "person_123456789",
    "name": "John Doe Updated",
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
    "notes": "Updated VIP customer",
    "status": "active",
    "updatedAt": "2024-01-16T14:20:00.000Z"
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

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
}
```

## Notas

- Atualizações parciais são permitidas: omita os campos que não devem mudar.
- Enviar `images` **substitui** todas as poses cadastradas; inclua as poses existentes junto com as novas se quiser manter ambas.

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório). Corpo opcional: `name`, `images`, `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
