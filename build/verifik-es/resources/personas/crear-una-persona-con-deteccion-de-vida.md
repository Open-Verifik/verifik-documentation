# Crear una Persona con Detección de Vida

> Inscribe una persona con verificación de vida, búsqueda facial de duplicados y alta o actualización según coincidencias.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/personas/crear-una-persona-con-deteccion-de-vida/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons/search-live-face`

Crea o actualiza una persona después de comprobar liveness en la(s) imagen(es) enviadas, ejecutar una búsqueda por similitud (min_score, search_mode) y la deduplicación asociada al collection_id. En producción, si ya existe un duplicado en esa colección, la API puede responder 409:duplicated_person.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

```json
{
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
  "signature": "…"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "409:duplicated_person",
  "code": "ERROR"
}
```

#### 400

```json
{
  "error": "Invalid request"
}
```

### Parámetros (cuerpo JSON)

| Nombre | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| `name` | string | Sí | Nombre completo (el servidor elimina dígitos del nombre) |
| `images` | string[] | Sí | Imágenes faciales en Base64 (sin prefijo `data:`) |
| `gender` | string | Sí | `M` o `F` |
| `date_of_birth` | string | Sí | Fecha de nacimiento según validación de Verifik (típicamente `YYYY-MM-DD`) |
| `nationality` | string | No | Nacionalidad opcional |
| `collection_id` | string | Sí | `_id` único de la colección de destino (y ámbito de duplicados) |
| `liveness_min_score` | number | Sí | Puntuación mínima de liveness entre **0.5** y **1** |
| `min_score` | number | Sí | Puntuación mínima para la búsqueda interna, entre **0.5** y **1** |
| `search_mode` | string | Sí | `FAST` o `ACCURATE` |

### Notas

- **No** uses `POST .../persons/liveness`: la ruta correcta es **`search-live-face`** bajo **`persons`**.
- **`collection_id`**: un solo `_id` de colección (este flujo **no** acepta un arreglo `collections` en el cuerpo).
- **Fallo de liveness**: puede devolverse `409` con mensaje que contiene `liveness_failed`.
- **Firma**: las respuestas correctas pueden incluir `signature` según la configuración del middleware.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons/search-live-face
```
