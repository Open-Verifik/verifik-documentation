# Criar uma pessoa com prova de vida

> Cadastre uma pessoa com prova de vida, busca facial de duplicados e união opcional com uma correspondência existente.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-person-with-liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons/search-live-face`

Cadastre uma pessoa em uma única chamada atômica que combina prova de vida facial passiva, deduplicação por similaridade 1:N em uma coleção e a criação da pessoa.

- Prova de vida + deduplicação 1:N + cadastro
- Proteção contra duplicados (409)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome completo (os dígitos são removidos no servidor). Example: `Jane Doe`. |
| `images` | `string[]` | Yes | — | Imagens do rosto em base64 puro (sem o prefixo de URL `data:`). |
| `gender` | `string` | Yes | — | Código de gênero (`M` ou `F`). Values: `M`, `F`. |
| `date_of_birth` | `string` | Yes | — | Data de nascimento (`YYYY-MM-DD`). Example: `1990-01-15`. |
| `collection_id` | `string` | Yes | — | `_id` único da coleção em que a pessoa será cadastrada e os duplicados serão buscados. Example: `65b9592267cc4f096dbe743d`. |
| `liveness_min_score` | `number` | Yes | — | Pontuação mínima da prova de vida (`0.5`–`1.0`). Example: `0.65`. |
| `min_score` | `number` | Yes | — | Pontuação mínima de correspondência facial para a busca interna de duplicados (`0.5`–`1.0`). Example: `0.8`. |
| `search_mode` | `string` | Yes | — | Modo do motor de busca (`FAST` ou `ACCURATE`). Values: `FAST`, `ACCURATE`. |
| `nationality` | `string` | No | — | Nacionalidade opcional. Example: `CO`. |

### Example Request Body

```json
{
  "name": "Jane Doe",
  "gender": "F",
  "date_of_birth": "1990-01-15",
  "nationality": "CO",
  "collection_id": "65b9592267cc4f096dbe743d",
  "liveness_min_score": 0.65,
  "min_score": 0.8,
  "search_mode": "FAST",
  "images": [
    "<base64>",
    "<base64>"
  ]
}
```

### Sample Responses

#### 200 OK

Prova de vida aprovada, nenhum duplicado encontrado, pessoa cadastrada.

```json
{
  "id": "PL8A2",
  "data": {
    "_id": "65175da13e81e4fabc12345",
    "name": "Jane Doe",
    "gender": "F",
    "date_of_birth": "1990-01-15T00:00:00.000Z",
    "collections": [
      "65b9592267cc4f096dbe743d"
    ],
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T20:16:34.841Z"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Duplicate / Liveness

```json
{
  "message": "409:duplicated_person",
  "code": "ERROR"
}
```

#### 412 Base64 Required

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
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

- A rota é `POST /v2/face-recognition/persons/search-live-face` (não `/persons/liveness`).
- `collection_id` é um único `_id` de coleção (não um array `collections`).
- `liveness_min_score` e `min_score` devem estar entre `0.5` e `1`; `search_mode` deve ser `FAST` ou `ACCURATE`.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons/search-live-face
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `name`, `images`, `gender`, `date_of_birth`, `collection_id`, `liveness_min_score`, `min_score`, `search_mode`.
