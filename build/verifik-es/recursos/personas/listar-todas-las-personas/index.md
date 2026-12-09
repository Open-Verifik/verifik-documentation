# Listar Todas las Personas

> Recupera una lista de todas las personas en el sistema de reconocimiento facial
> Canonical docs: https://docs.verifik.co/verifik-es/recursos/personas/listar-todas-las-personas/

### Endpoint

**GET** `https://api.verifik.co/v2/face-recognition/persons`

Este endpoint te permite traer todas las personas almacenadas en Verifik para todas las colecciones.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | Requerido: No Número de página para paginación (predeterminado: 1). |
| `limit` | `Number` | No | — | Requerido: No Número de registros por página (predeterminado: 10, máximo: 100). |
| `collection` | `String` | No | — | Requerido: No Filtrar por ID de colección específico. |
| `status` | `String` | No | — | Requerido: No Filtrar por estado: active, inactive, pending. |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "status": "active",
  "populates[]": [
    "collections"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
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
        {
          "_id": "collection_123456789",
          "name": "Clientes VIP",
          "description": "Clientes de alto valor"
        }
      ],
      "notes": "Cliente VIP",
      "client": "client_123456789",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Parámetros de consulta inválidos",
  "code": "INVALID_PARAMETERS"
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

-   **Recuperación de Lista de Personas**: Recupera todas las personas con información detallada
-   **Soporte de Paginación**: Navega a través de grandes conjuntos de datos con paginación basada en páginas
-   **Opciones de Filtrado**: Filtra por colección, estado y otros criterios
-   **Soporte de Población**: Incluye información de colección y cliente relacionada
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de Errores**: Respuestas de error completas para varios escenarios

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/face-recognition/persons
```

- Query params: `page`, `limit`, `collection`, `status`
