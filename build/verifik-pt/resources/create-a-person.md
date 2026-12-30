# Criar uma pessoa

> Crie uma nova pessoa no sistema de reconhecimento facial
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-person/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

Cadastre uma nova pessoa no índice de reconhecimento facial da Verifik com 1 a 3 poses do rosto em base64 puro, metadados e, opcionalmente, coleções.

- Aceita de 1 a 3 poses do rosto
- 412 Returns Existing Match

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome completo da pessoa. Example: `John Doe`. |
| `images` | `string[]` | Yes | — | De 1 a 3 imagens faciais em base64 puro (sem prefixo de URL `data:`). Várias poses melhoram a precisão da correspondência. |
| `gender` | `string` | No | — | Código de gênero (`M` ou `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | No | — | Data ISO 8601 (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `nationality` | `string` | No | — | Nacionalidade ou código ISO do país. Example: `US`. |
| `collections` | `string[]` | No | — | Identificadores `_id` ou `code` das coleções em que esta pessoa será cadastrada. |
| `notes` | `string` | No | — | Observações livres opcionais. Example: `VIP customer`. |

### Example Request Body

```json
{
  "name": "John Doe",
  "images": [
    "<base64>",
    "<base64>"
  ],
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "collections": [
    "<collection_id_or_code>"
  ],
  "notes": "VIP customer"
}
```

### Sample Responses

#### 200 OK

Objeto da pessoa cadastrada dentro do envelope certificado da Verifik.

```json
{
  "id": "PR9K1",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": "1990-01-15",
    "nationality": "US",
    "thumbnails": [],
    "collections": [
      "6612a020a55c329bfb3f62e6"
    ],
    "notes": "VIP customer",
    "client": "6158e492dd0767a2b8b3f829",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 412 Already Enrolled

Nome + date_of_birth já cadastrados na coleção; retorna a pessoa existente + miniaturas.

```json
{
  "message": "person_already_set",
  "code": "PreconditionFailed",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "Maria Perez",
    "date_of_birth": "1994-02-07",
    "gender": "F",
    "collections": [
      {
        "_id": "6612a020a55c329bfb3f62e6",
        "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
        "name": "CholloApp"
      }
    ],
    "thumbnails": [
      {
        "id": "thumb-1",
        "thumbnail": "<base64>"
      }
    ]
  }
}
```

#### 409 MissingParameter

```json
{
  "message": "Validation message or missing field",
  "code": "MissingParameter"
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

- `images` deve conter strings base64 puras; payloads muito curtos podem retornar `412:only_images_in_base64`.
- Em caso de `412 person_already_set`, `data` retorna a pessoa existente e `thumbnails`, para que você possa atualizá-la ou verificá-la em 1:1 diretamente (ou usar [Buscar uma pessoa pelo nome](/verifik-pt/resources/lookup-a-person)).
- Consulte [O objeto Person](/verifik-pt/resources/the-person-object) para ver o schema completo.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `name`, `images` (1 a 3 strings base64 puras). Opcional: `gender`, `date_of_birth`, `nationality`, `collections`, `notes`.
