# Crear una Validación Biométrica de Inicio de Sesión de Aplicación

> Crea una validación biométrica específicamente para el flujo de inicio de sesión de aplicación
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-validacion-biometrica-inicio-sesion-aplicacion/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-login`

Crea una validación biométrica específicamente para el flujo de inicio de sesión de aplicación

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | El identificador único del proyecto donde se utilizará esta validación biométrica. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | El identificador único para la configuración del flujo del proyecto. Example: `507f1f77bcf86cd799439015`. |
| `identifier` | `string` | Yes | — | Un identificador único para el usuario o sesión (por ejemplo, correo electrónico, teléfono o ID personalizado). Example: `user@example.com`. |
| `type` | `string` | Yes | — | Debe establecerse en login para este endpoint. |
| `expiresAt` | `string` | No | — | Fecha de expiración opcional para la sesión de validación. Example: `2024-12-31T23:59:59.000Z`. |
| `redirectUrl` | `string` | No | — | URL opcional para redirección después de la validación. Example: `https://yourapp.com/success`. |
| `webhookUrl` | `string` | No | — | URL de webhook opcional para notificaciones de validación. Example: `https://yourapp.com/webhook`. |
| `requires2FA` | `boolean` | No | — | Bandera opcional que indica si se requiere autenticación de dos factores. Example: `false`. |
| `ipAddress` | `string` | No | — | Dirección IP opcional del usuario. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | — | Bandera opcional para enviar enlace de validación por correo electrónico. Example: `true`. |
| `email` | `string` | No | — | Dirección de correo electrónico para enviar el enlace de validación (requerido si sendViaEmail es true). Example: `user@example.com`. |
| `language` | `string` | No | `es` | Idioma para plantillas de correo electrónico (en/es). Por defecto es "en". |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "identifier": "user@example.com",
  "type": "login",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "redirectUrl": "https://yourapp.com/success",
  "webhookUrl": "https://yourapp.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1",
  "sendViaEmail": true,
  "email": "user@example.com",
  "language": "en"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "livenessSession": {
      "_id": "674de8df21c72be3cc42b8a7",
      "identifier": "user@example.com",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "active",
      "expiresAt": "2024-12-02T17:15:35.000Z",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "biometricValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "new",
      "livenessSession": "674de8df21c72be3cc42b8a7",
      "type": "login",
      "url": "https://access.verifik.co/sign-in/507f1f77bcf86cd799439011?type=liveness",
      "assignedCollection": "507f1f77bcf86cd799439016",
      "collectionCode": "col_12345",
      "redirectUrl": null,
      "webhook": null,
      "requires2FA": false,
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 403

```json
{
  "code": "token_not_right",
  "message": "403:token_not_right"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "falta proyecto"
}
```

#### 404

```json
{
  "code": "Project_not_found_or_featured_disabled",
  "message": "404:Project_not_found_or_featured_disabled"
}
```

### Descripción General

Una Validación Biométrica es una instancia dentro del sistema de Verifik que te permite procesar y validar identidades de usuarios mediante reconocimiento facial y detección de vida durante el proceso de inicio de sesión. Este endpoint está diseñado específicamente para usuarios que están en medio de un flujo de inicio de sesión de aplicación.

### Características

- **Validación Específica para Inicio de Sesión**: Diseñada específicamente para flujos de validación biométrica de inicio de sesión de aplicación
- **Detección de Vida**: Reconocimiento facial avanzado con tecnología anti-suplantación
- **Sesiones Seguras**: Creación automática de sesiones de vida seguras con expiración
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Integración de Correo Electrónico**: Notificaciones por correo electrónico opcionales con enlaces de validación
- **Soporte de Webhook**: Notificaciones en tiempo real para eventos de validación
- **Plantillas Multi-idioma**: Soporte para plantillas de correo electrónico en inglés y español
- **Características de Seguridad**: Seguimiento de dirección IP y soporte para 2FA

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/app-login
```

- Body params: `project`, `projectFlow`, `identifier`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `sendViaEmail`, `email`, `language`
