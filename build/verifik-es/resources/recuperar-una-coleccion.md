# Recuperar una Colección

> Obtén una colección generada utilizando su _id específico, no debe confundirse con el parámetro code.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/recuperar-una-coleccion/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Obtén una colección usando su _id único. No lo confundas con el code (UUID) de la colección usado en otros flujos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string (ruta)` | Yes | — | Identificador único de la colección (_id en las respuestas) |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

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

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "invalid_collection",
  "code": "ERROR"
}
```

#### 400

```json
{
  "error": "Invalid request"
}
```

### Notas

- **`id` vs `code`**: esta ruta usa el `_id` del documento de colección, no el campo `code`.
- **Objeto único**: la respuesta envuelve una colección en `data`.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Path params: `id`
