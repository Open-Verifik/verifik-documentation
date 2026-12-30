# Eliminar una Colección

> Elimina de forma permanente una colección de reconocimiento facial por su id único. Borra el registro de la colección y la desvincula de los proyectos y personas relacionados.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/eliminar-una-coleccion/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/collections/{id}`

Elimina de forma permanente una colección de reconocimiento facial de tu cliente por su _id único. Borra el documento de la colección y la desvincula de los proyectos y personas relacionados.

- Eliminación física permanente
- Desvincula proyectos y personas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único de la colección que se va a eliminar (`_id` en las respuestas). Example: `65b9592267cc4f096dbe743d`. |

### Example Path Parameters

```json
{
  "id": "65b9592267cc4f096dbe743d"
}
```

### Sample Responses

#### 200 OK

Copia del documento de la colección eliminada.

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

- **Irreversible**: la eliminación borra el registro de la colección y la desvincula de proyectos y personas.
- **Sin cuerpo**: solo se requiere el `id` en la ruta; no envíes un cuerpo JSON.
- **Respuesta**: `data` contiene una copia del objeto de la colección eliminada para auditoría o para confirmar en la interfaz.

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/collections/{id}
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parámetros de ruta: `id` (requerido).
