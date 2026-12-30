# Eliminar una Persona

> Elimina el registro de una persona del sistema de reconocimiento facial
> Canonical docs: https://docs.verifik.co/verifik-es/resources/personas/eliminar-una-persona/

### Endpoint

**DELETE** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Elimina de forma permanente a una persona y sus codificaciones faciales del índice de reconocimiento facial, o envía el parámetro de consulta opcional collection para quitarla solo de una colección.

- Eliminación biométrica permanente
- MCP: face_recognition_persons_delete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | `_id` de MongoDB de la persona. Example: `person_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `collection` | `string` | No | — | ID opcional de una colección para quitar a la persona solo de esa colección, en lugar de eliminar el registro completo, cuando aún pertenece a otras colecciones. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200 OK

Confirmación de la persona eliminada.

```json
{
  "id": "PD5M1",
  "data": {
    "_id": "person_123456789"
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

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

## Notas

- **Eliminación permanente**: cuando se elimina a la persona por completo, sus codificaciones faciales y los datos de registro relacionados se borran de forma permanente.
- **Parámetro `collection`**: úsalo cuando solo necesites quitar a la persona de una colección.

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parámetros de ruta: `id` (requerido). Consulta opcional: `collection`.
