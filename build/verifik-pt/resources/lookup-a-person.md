# Buscar uma pessoa por nome

> Encontre registros de pessoas por nome e data de nascimento opcional (metadados Mongo, não busca facial 1:N)
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/lookup-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/lookup`

Encontra pessoas já armazenadas para o seu cliente por nome (obrigatório) e data de nascimento opcional. Use quando a criação retornar 412 person_already_set, ou antes do enroll, para obter o _id da pessoa e os code da coleção sem uma busca facial 1:N.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome parcial ou completo (mínimo 3 caracteres após remover dígitos). Contains, sem diferenciar maiúsculas. Example: `Maria Perez`. |
| `dateofbirth` | `string` | No | — | YYYY-MM-DD. Se enviado, restringe àquele dia. |
| `page` | `number` | No | `1` | Número da página (padrão: 1). |
| `limit` | `number` | No | `20` | Tamanho da página (padrão: 20, máximo: 100). |

### Example Query

```json
{
  "name": "Maria Perez",
  "date_of_birth": "1994-02-07",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "693c646dfd68b59e4e8d1d58",
      "name": "Maria Perez",
      "date_of_birth": "1994-02-07",
      "gender": "F",
      "thumbnails": [
        {
          "id": "thumb-1",
          "thumbnail": "<base64>"
        }
      ],
      "collections": [
        {
          "_id": "6612a020a55c329bfb3f62e6",
          "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
          "name": "CholloApp"
        }
      ]
    }
  ],
  "total": 1
}
```

#### 409

```json
{
  "message": "name is required",
  "code": "MissingParameter"
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

### Observações

- Prefira este helper (ou o objeto `data` de `412 person_already_set`) a uma busca 1:N quando você conhece parte do nome e, opcionalmente, a data de nascimento. Ambos incluem `thumbnails` para mostrar o rosto enrolado ao lado de uma nova captura.
- Só o primeiro nome já basta (`name=Maria`). Adicione `date_of_birth` quando muitas pessoas compartilham esse nome.
- A unicidade de `POST /v2/face-recognition/persons` também é **nome + data de nascimento** em uma coleção, não similaridade facial.
- `collections[].code` é o valor que a busca facial espera como `collection_id`.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

- Query params: `name`, `dateofbirth`, `page`, `limit`
