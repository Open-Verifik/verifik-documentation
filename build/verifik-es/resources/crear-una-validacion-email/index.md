# Crear una Validación de Email

> Crea una nueva solicitud de validación de email
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-validacion-email/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations`

Una Validación de Email es una instancia dentro del sistema de Verifik que permite procesar y validar direcciones de correo electrónico durante los procesos de autenticación y registro. Este proceso garantiza la autenticidad de las direcciones de email de los usuarios y brinda verificación segura mediante métodos de entrega por correo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | No | — | Requerido: Sí El identificador único del proyecto donde se utilizará esta validación de email. Example: `project_123456789`. |
| `validationMethod` | `String` | No | — | Requerido: Sí El método de validación, establecido en verificationCode o oneTimeLink. |
| `email` | `String` | No | — | Requerido: Sí La dirección de email que será validada (los espacios se eliminarán automáticamente y se convertirá a minúsculas). Example: `user@example.com`. |
| `type` | `String` | No | — | Requerido: Sí Tipo de validación: validation, login, onboarding o oneTimeLink. |
| `expiresAt` | `String` | No | — | Requerido: No Fecha de expiración opcional para el código de validación. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | Requerido: No URL opcional para redirigir después de la validación. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | Requerido: No URL opcional de webhook para notificaciones de validación. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | Requerido: No URL opcional de verificación de identidad. |
| `requires2FA` | `Boolean` | No | — | Requerido: No Indicador opcional que indica si se requiere autenticación de dos factores. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid email address",
  "code": "INVALID_EMAIL"
}
```

### Valores de `validationMethod`

| Valor              | Descripción                                              |
| ------------------ | -------------------------------------------------------- |
| `verificationCode` | Envía un código OTP de 6 dígitos a la dirección de email |
| `oneTimeLink`      | Envía un enlace de un solo uso a la dirección de email   |

### Características

-   **Creación de validaciones**: Crea nuevas validaciones de email con configuración completa
-   **Múltiples métodos**: Soporte para códigos de verificación y enlaces de un solo uso
-   **Tipos de validación**: Validación estándar, login, onboarding y enlaces únicos
-   **Configuración avanzada**: URLs de redirección, webhooks y autenticación de dos factores
-   **Seguridad**: Control de intentos, expiración y prevención de abuso
-   **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de errores**: Respuestas de error detalladas para distintos escenarios

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/email-validations
```

- Body params: `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
