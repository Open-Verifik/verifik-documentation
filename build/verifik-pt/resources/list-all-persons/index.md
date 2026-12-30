# Listar todas as pessoas

> Obtenha uma lista de todas as pessoas no sistema de reconhecimento facial
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/list-all-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

Retorna as pessoas cadastradas armazenadas para o seu cliente, com paginação, filtros de coleção/status e relacionamentos populados opcionalmente.

- Consulta gratuita (0 créditos)
- Paginado (máx. 100/página)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Número da página. Example: `1`. |
| `limit` | `number` | No | `10` | Tamanho da página (máx. `100`). |
| `collection` | `string` | No | — | Filtrar por ID da coleção. |
| `status` | `string` | No | — | Filtrar por status do cadastro. Values: `active`, `inactive`, `pending`. Example: `active`. |
| `populates[]` | `string[]` | No | — | Dados relacionados a incluir (`collections`, `client`). Values: `collections`, `client`. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": [
    "collections"
  ]
}
```

### Sample Responses

#### 200 OK

Array paginado de pessoas cadastradas.

```json
{
  "id": "PL7Q1",
  "data": [
    {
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
        {
          "_id": "collection_123456789",
          "name": "VIP Customers"
        }
      ],
      "notes": "VIP customer",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "December 9, 2026 3:00 PM"
  }
}
```

#### 409 Invalid Params

```json
{
  "message": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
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

- `limit` tem máximo de **100**; use `page` para percorrer grandes conjuntos de resultados.
- Use `populates[]` quando precisar dos objetos `collections` ou `client` incorporados em vez dos IDs.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de consulta: `page`, `limit`, `collection`, `status`, `populates[]`.
