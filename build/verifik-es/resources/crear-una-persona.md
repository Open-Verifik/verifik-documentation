# Crear una Persona

> Crea una nueva persona en el sistema de reconocimiento facial
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-persona/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/persons`

La API de Crear Persona te permite crear una nueva persona dentro del sistema de reconocimiento facial. Puedes asociar una persona con su nombre, imágenes, género, fecha de nacimiento, nacionalidad, colecciones y notas adicionales.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `String` | No | — | Requerido: Sí Nombre completo de la persona. Example: `John Doe`. |
| `images` | `Array de String` | No | — | Requerido: Sí 1–3 imágenes en Base64 (sin prefijo data:). Enviar más de una pose (frente + un poco de perfil + otra luz) hace el enrolamiento más robusto. |
| `gender` | `String` | No | — | Requerido: No Género de la persona (M o F). |
| `dateofbirth` | `String (ISO8601)` | No | — | Requerido: No Fecha de nacimiento de la persona. |
| `nationality` | `String` | No | — | Requerido: No Nacionalidad de la persona. Example: `US`. |
| `collections` | `Array de String` | No | — | Requerido: No Array de IDs de colección relacionados con esta persona. |

### Example Request Body

```json
{
  "name": "John Doe",
  "images": [
    "base64_encoded_image_1",
    "base64_encoded_image_2"
  ],
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "collections": [
    "collection_123456789"
  ],
  "notes": "Cliente VIP"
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

#### 412

```json
{
  "message": "person_already_set",
  "code": "PreconditionFailed",
  "data": {
    "_id": "693c646dfd68b59e4e8d1d58",
    "name": "Maria Perez",
    "date_of_birth": "1994-02-07",
    "gender": "F",
    "collections": [
      {
        "_id": "6612a020a55c329bfb3f62e6",
        "code": "ed27d231-b437-42c5-94c5-a2130c447d1e",
        "name": "CholloApp"
      }
    ],
    "thumbnails": [
      {
        "id": "thumb-1",
        "thumbnail": "<base64>"
      }
    ]
  }
}
```

#### 400

```json
{
  "error": "Formato de imagen inválido",
  "message": "INVALID_IMAGE_FORMAT"
}
```

#### 400 (Falta Nombre)

```json
{
  "error": "El nombre de la persona es requerido",
  "message": "NAME_REQUIRED"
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

-   **Creación de Persona**: Crea nuevos individuos en el sistema de reconocimiento facial
-   **Carga de Imágenes**: Soporte para múltiples imágenes codificadas en Base64
-   **Asignación de Colección**: Asigna personas a colecciones específicas
-   **Procesamiento Automático**: Las codificaciones faciales se generan automáticamente
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de Errores**: Respuestas de error completas para varios escenarios

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/persons
```

- Body params: `name`, `images`, `gender`, `dateofbirth`, `nationality`, `collections`
