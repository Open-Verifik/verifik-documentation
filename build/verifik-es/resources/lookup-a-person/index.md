# Buscar una Persona por Nombre

> Encuentra registros de personas por nombre y fecha de nacimiento opcional (metadatos Mongo, no búsqueda facial 1:N)
> Canonical docs: https://docs.verifik.co/verifik-es/resources/lookup-a-person/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/lookup`

Encuentra personas ya guardadas para tu cliente por nombre (requerido) y fecha de nacimiento opcional. Úsalo cuando crear devuelve 412 person_already_set, o antes de enrolar, para obtener el _id de la persona y los code de colección sin una búsqueda facial 1:N.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nombre parcial o completo (mínimo 3 caracteres después de quitar dígitos). Contains, sin distinguir mayúsculas. Example: `Maria Perez`. |
| `dateofbirth` | `string` | No | — | YYYY-MM-DD. Si se envía, filtra ese día. |
| `page` | `number` | No | `1` | Página (por defecto: 1). |
| `limit` | `number` | No | `20` | Tamaño de página (por defecto: 20, máximo: 100). |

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

### Notas

- Prefiere este helper (o el objeto `data` de `412 person_already_set`) sobre una búsqueda 1:N cuando conoces parte del nombre y, opcionalmente, la fecha de nacimiento. Ambos incluyen `thumbnails` para mostrar la cara enrolada junto a la captura nueva.
- Un solo nombre de pila basta (`name=Maria`). Agrega `date_of_birth` si muchas personas comparten ese nombre.
- La unicidad de `POST /v2/face-recognition/persons` también es **nombre + fecha de nacimiento** en una colección, no similitud facial.
- `collections[].code` es el valor que la búsqueda facial espera como `collection_id`.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/lookup
```

- Query params: `name`, `dateofbirth`, `page`, `limit`
