# Recuperar una Persona

> Recupera un registro de persona específico utilizando su identificador único
> Canonical docs: https://docs.verifik.co/verifik-es/resources/recuperar-una-persona/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Este endpoint te permite consultar una persona almacenada por la clave primaria.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "person_123456789",
    "name": "John Doe",
    "gender": "M",
    "date_of_birth": {
      "year": 1990,
      "month": 1,
      "day": 15
    },
    "nationality": "US",
    "images": [
      "base64_encoded_image_1",
      "base64_encoded_image_2"
    ],
    "collections": [
      "collection_123456789"
    ],
    "notes": "Cliente VIP",
    "client": "client_123456789",
    "status": "active",
    "faceEncodings": [
      "face_encoding_1",
      "face_encoding_2"
    ],
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 404

```json
{
  "error": "Persona no encontrada",
  "message": "PERSON_NOT_FOUND"
}
```

#### 401

```json
{
  "error": "No autorizado",
  "message": "UNAUTHORIZED"
}
```

#### `Content-Type`

**Tipo:** String
**Requerido:** Requerido
**Valor:** `application/json`

#### `Authorization`

**Tipo:** String
**Requerido:** Requerido
**Valor:** `Bearer <token>`

## Características

-   **Recuperación de Persona**: Recupera registros específicos de personas por identificador único
-   **Información Completa**: Detalles completos de la persona incluyendo imágenes y codificaciones
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de Errores**: Respuestas de error completas para varios escenarios

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Path params: `id`
