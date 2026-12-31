# Actualizar una Colección

> Actualiza una colección de reconocimiento facial existente por su id único. Puedes cambiar el nombre, la descripción y el proyecto y, de forma opcional, sincronizar qué personas pertenecen a la colección.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/actualizar-una-coleccion/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Actualiza una colección de reconocimiento facial propia por su _id único. Permite cambiar el nombre, la descripción o el proyecto vinculado y conciliar los miembros de la colección con el arreglo opcional people.

- Se sincroniza con el motor facial
- Conciliación opcional de personas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único de la colección que se va a actualizar (`_id` en las respuestas). Example: `65b9592267cc4f096dbe743d`. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nombre visible de la colección (requerido en cada solicitud de actualización). Example: `Updated name`. |
| `description` | `string` | No | — | Descripción opcional. Example: `Updated description`. |
| `project` | `string` | No | — | ObjectId opcional del proyecto que se asocia a la colección. |
| `people` | `object[]` | No | — | Lista opcional de objetos de persona con `_id` o `id`; si se envía, se concilian los miembros de la colección. |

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
  "description": "Updated description"
}
```

### Sample Responses

#### 200 OK

Objeto de la colección actualizada.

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

- **`name`**: requerido en el cuerpo de cada solicitud de actualización.
- **`people`**: si se envía, la API concilia los miembros de la colección con los ID de personas de la lista.
- **Sincronización del reconocimiento facial**: el servidor también sincroniza los metadatos de la colección con el servicio de reconocimiento facial de Verifik cuando cambian el nombre o la descripción.

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parámetros de ruta: `id` (requerido). Cuerpo: `name` (requerido), `description`, `project`, `people`.
