# Crear un Webhook

> Crea un nuevo webhook para recibir notificaciones
> Canonical docs: https://docs.verifik.co/verifik-es/resources/webhooks/crear-un-webhook/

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
| `url` | `string` | Yes | — | URL HTTPS donde enviaremos las notificaciones vía POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | Yes | — | Nombre de tu webhook para identificarlo fácilmente. Example: `Eventos KYC SmartEnroll`. |
| `isActive` | `boolean` | Yes | — | Booleano que habilita o deshabilita el webhook. Example: `true`. |
| `description` | `string` | No | — | Descripción opcional del propósito de este webhook. Example: `Recibe eventos firmados de KYC y vivacidad de documentos`. |
| `link` | `array` | No | — | Arreglo de IDs de ProjectFlow para vincular inmediatamente (sincroniza integrations.webhook y webhook). Example: `["66df24f4c80823e06a348019"]`. |
| `events` | `array` | No | — | Filtro opcional de suscripción de eventos. Arreglo vacío [] suscribe a todos. Soporta nombres exactos o comodines de prefijo (p. ej. onboarding_*, document_liveness_*). Example: `["onboarding_*", "document_liveness_*"]`. |
| `notification` | `object` | No | — | Configuración de alertas por correo ({ email, success, fail }). Por defecto { success: false, fail: true }. Example: `{"email":"alerts@example.com","success":false,"fail":true}`. |
| `timeoutMs` | `number` | No | — | Tiempo de espera de entrega en milisegundos (entre 2000 y 15000, predeterminado 10000). |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "Eventos KYC SmartEnroll",
  "isActive": true,
  "description": "Recibe eventos firmados de KYC y vivacidad de documentos",
  "link": [
    "66df24f4c80823e06a348019"
  ],
  "events": [
    "onboarding_*",
    "document_liveness_*"
  ],
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  },
  "timeoutMs": 10000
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
    "events": [
      "onboarding_*",
      "document_liveness_*"
    ],
    "isActive": true,
    "name": "Eventos KYC SmartEnroll",
    "url": "https://your-app.example.com/webhooks/verifik",
    "timeoutMs": 10000,
    "signingSecret": "whsec_4f8e2a1b9c3d7e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
    "signingSecretPreview": "whsec_••••4c5d",
    "notification": {
      "email": "alerts@example.com",
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2026-10-30T16:49:47.373Z",
    "createdAt": "2026-10-30T16:49:47.373Z",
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

:::important Guarda tu `signingSecret` (Se Muestra Una Sola Vez)
El secreto en texto plano `signingSecret` (`whsec_...`) se devuelve **una única vez** en la respuesta de `POST /v2/webhooks`. Guárdalo de inmediato en tu gestor de secretos o variables de entorno. Las consultas `GET` posteriores solo devuelven `signingSecretPreview`. Si lo pierdes, invoca [Rotar Secreto de Webhook](/verifik-es/resources/rotar-secreto-webhook).

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- Body params: `url`, `name`, `isActive`, `description`, `link`, `events`, `notification`, `timeoutMs`
