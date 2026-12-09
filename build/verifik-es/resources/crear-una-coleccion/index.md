# Crear una Colección

> Crea una nueva colección para almacenar rostros generados utilizando los servicios de Detección de Vida de Verifik. Las colecciones son necesarias para la mayoría de los servicios biométricos.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-coleccion/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/collections`

Crea una nueva colección para almacenar rostros generados utilizando los servicios de Detección de Vida de Verifik. Las colecciones son necesarias para la mayoría de los servicios biométricos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nombre visible de la colección Example: `Ejemplo de prueba`. |
| `description` | `string` | No | — | Descripción opcional Example: `Ejemplo de cómo crear una colección`. |

### Example Request Body

```json
{
  "name": "Ejemplo de prueba",
  "description": "Ejemplo de cómo crear una colección"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "__v": 0,
    "_id": "65175da13e81e4fabc12345",
    "code": "dac2c81b-96a6-4f19-ab54-d1a72d55b64b",
    "name": "Ejemplo de prueba",
    "client": "65175da13e81e4fabc12345",
    "deleted": false,
    "createdAt": "2023-09-29T23:28:33.894Z",
    "updatedAt": "2023-09-29T23:28:33.894Z",
    "description": "Ejemplo de cómo crear una colección"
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

#### 409

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

#### 400

```json
{
  "error": "Invalid request"
}
```

### Notas

- **Autenticación**: envía un token válido; la colección queda asociada a tu cliente.
- **Nombre**: `name` es obligatorio; `description` es opcional pero recomendable.
- **Errores**: `409` / `MissingParameter` suele indicar cuerpo incompleto o inválido según la validación de la API.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/collections
```

- Body params: `name`, `description`
