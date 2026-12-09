# Actualizar una Persona

> Actualiza la información de una persona existente en el sistema de reconocimiento facial
> Canonical docs: https://docs.verifik.co/verifik-es/resources/persons/update-a-person/

### Endpoint

**PUT** `https://api.verifik.co/v2/face-recognition/persons/{id}`

Este endpoint te permite actualizar la información de una persona existente en el sistema de reconocimiento facial.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ID de la persona a actualizar |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Nombre completo de la persona Example: `John Doe Updated`. |
| `images` | `array` | No | — | 1–3 imágenes en Base64. Reemplazan todas las caras enroladas (no se agregan a las anteriores). |
| `gender` | `string` | No | — | Género de la persona (M o F) |
| `dateofbirth` | `string` | No | — | Fecha de nacimiento de la persona (ISO8601) |
| `nationality` | `string` | No | — | Nacionalidad de la persona Example: `US`. |
| `collections` | `array` | No | — | Array de IDs de colección relacionados con esta persona |
| `notes` | `string` | No | — | Notas adicionales sobre la persona Example: `Cliente VIP - Actualizado`. |

### Example Path Parameters

```json
{
  "id": "person_123456789"
}
```

### Example Request Body

```json
{
  "name": "John Doe Updated",
  "gender": "M",
  "date_of_birth": "1990-01-15",
  "nationality": "US",
  "notes": "Cliente VIP - Actualizado"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "person_123456789",
    "name": "John Doe Updated",
    "gender": "M",
    "date_of_birth": {
      "year": 1990,
      "month": 1,
      "day": 15
    },
    "nationality": "US",
    "collections": [
      "collection_123456789"
    ],
    "notes": "Cliente VIP - Actualizado",
    "client": "client_123456789",
    "status": "active",
    "updatedAt": "2024-01-15T11:30:00Z"
  }
}
```

### Notas

- Si envías **`images`**, usa 1–3 strings en Base64. Ese conjunto **reemplaza** las caras enroladas; no se suma al recorte anterior. Payloads muy cortos pueden devolver **412** `only_images_in_base64`. Para conservar una pose antigua y agregar una nueva, envía ambas imágenes en la misma solicitud.

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/face-recognition/persons/{id}
```

- Path params: `id`
- Body params: `name`, `images`, `gender`, `dateofbirth`, `nationality`, `collections`, `notes`
