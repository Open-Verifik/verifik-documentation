# Actualizar un Webhook

> Actualiza una configuración de webhook existente
> Canonical docs: https://docs.verifik.co/verifik-es/resources/actualizar-un-webhook/

### Endpoint

**PUT** `https://api.verifik.co/v2/webhooks/{id}`

Método para actualizar un webhook existente. Para que el servicio funcione, se requiere el parámetro _id, que se genera cuando un webhook se crea correctamente.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | Requerido: No El nuevo nombre que quieres que tenga este webhook. Example: `Updated webhook name`. |
| `url` | `string` | No | — | Requerido: No Puedes actualizar la URL a donde quieres recibir las llamadas POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `description` | `string` | No | — | Requerido: No La nueva descripción que quieres que tenga este webhook. Example: `Updated description`. |
| `link` | `array` | No | — | Requerido: No Arreglo de projectFlows que quieres vincular a este webhook. |

### Example Path Parameters

```json
{
  "id": "66de320d6a5c6ef0e02d4223"
}
```

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Updated webhook name",
  "description": "Updated description"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66de320d6a5c6ef0e02d4223",
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [],
    "isActive": true,
    "name": "Updated webhook name",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66de320d6a5c6ef0e02d4222"
    },
    "updatedAt": "2024-09-08T23:23:57.678Z",
    "createdAt": "2024-09-08T23:23:57.678Z",
    "__v": 0
  }
}
```

#### Error

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

### Características

- **Actualizaciones flexibles**: Actualiza cualquier campo del webhook de forma independiente
- **Gestión de flujos de proyecto**: Vincula o desvincula flujos de proyecto de los webhooks
- **Actualizaciones parciales**: Solo envía los campos que quieres cambiar
- **Múltiples lenguajes de programación**: Soporte para JavaScript, Python, PHP y Go
- **Manejo de errores**: Respuestas 404 apropiadas para webhooks no existentes

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/webhooks/{id}
```

- Path params: `id`
- Body params: `name`, `url`, `description`, `link`
