# Crear un Webhook

> Crea un nuevo webhook para recibir notificaciones
> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/create-a-webhook-crear-un-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks`

Esta API te permite crear un nuevo webhook dentro de tu cuenta. Puedes asociar un webhook con flujos de proyecto en este paso o cuando actualices el webhook.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | No | — | Requerido: Sí La URL donde enviaremos la información vía POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | No | — | Requerido: Sí El nombre de tu webhook para identificarlo fácilmente. Example: `Postman sample`. |
| `isActive` | `boolean` | No | — | Requerido: Sí Este booleano habilitará/deshabilitará el webhook cuando lo requieras. Example: `true`. |
| `description` | `string` | No | — | Requerido: No Descripción para saber qué información estarás enviando allí. Example: `This is an example`. |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Postman sample",
  "isActive": true,
  "description": "This is an example",
  "link": [
    "66df24f4c80823e06a348019"
  ]
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [
      "66df24f4c80823e06a348019"
    ],
    "isActive": true,
    "name": "Postman sample",
    "url": "https://your-app.example.com/webhooks/verifik",
    "notification": {
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2024-09-09T16:49:47.373Z",
    "createdAt": "2024-09-09T16:49:47.373Z",
    "__v": 0
  }
}
```

#### Error

```json
{
  "code": "MissingParameter",
  "message": "missing url\n"
}
```

### Características

- **Integración con flujos de proyecto**: Vincula webhooks a flujos de proyecto específicos
- **Configuración flexible**: Establece URLs, nombres y descripciones personalizadas
- **Múltiples lenguajes de programación**: Soporte para JavaScript, Python, PHP y Go
- **Manejo de errores**: Respuestas de error completas para diversos escenarios

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- Body params: `url`, `name`, `isActive`, `description`
