# Atualizar uma coleção

> Atualize uma coleção de reconhecimento facial existente pelo id único. Você pode alterar o nome, a descrição e o projeto e, opcionalmente, sincronizar quais pessoas pertencem à coleção.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/update-a-collection/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Atualize uma coleção de reconhecimento facial sua pelo _id único. Permite alterar o nome, a descrição ou o projeto vinculado e conciliar os membros da coleção com o array opcional people.

- Sincroniza com o motor facial
- Conciliação opcional de pessoas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único da coleção a atualizar (`_id` nas respostas). Example: `65b9592267cc4f096dbe743d`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome de exibição da coleção (obrigatório em toda requisição de atualização). Example: `Updated name`. |
| `description` | `string` | No | — | Descrição opcional. Example: `Updated description`. |
| `project` | `string` | No | — | ObjectId opcional do projeto a associar à coleção. |
| `people` | `object[]` | No | — | Lista opcional de objetos de pessoa com `_id` ou `id`; quando enviada, os membros da coleção são conciliados. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Example Request Body

```json
{
  "name": "Updated name",
  "description": "Descrição atualizada"
}
```

### Sample Responses

#### 200 OK

Objeto da coleção atualizada.

```json
{
  "data": {
    "__v": 0,
    "_id": "65b9592267cc4f096dbe743d",
    "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
    "name": "Updated name",
    "client": "6158e492dd0767a2b8b3f829",
    "deleted": false,
    "createdAt": "2024-01-30T20:16:34.841Z",
    "updatedAt": "2024-01-30T21:00:00.000Z",
    "description": "Updated description"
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

#### 409 MissingParameter

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

## Notas

- **`name`**: obrigatório no corpo de toda requisição de atualização.
- **`people`**: quando enviado, a API concilia os membros da coleção com os IDs de pessoas da lista.
- **Sincronização do reconhecimento facial**: o servidor também sincroniza os metadados da coleção com o serviço de reconhecimento facial da Verifik quando o nome ou a descrição mudam.

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros de rota: `id` (obrigatório). Corpo: `name` (obrigatório), `description`, `project`, `people`.
