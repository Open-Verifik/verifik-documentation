# Crear una Validación de Teléfono

> Crea una nueva solicitud de validación de teléfono
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-validacion-telefono/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations`

Una Validación de Teléfono es una instancia dentro del sistema de Verifik que permite procesar y validar números telefónicos durante los procesos de autenticación y registro. Este proceso asegura la autenticidad de los números de teléfono de los usuarios y proporciona verificación segura mediante métodos de entrega por SMS o WhatsApp.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | No | — | Requerido: Sí El identificador único del proyecto donde se utilizará esta validación de teléfono. Example: `project_123456789`. |
| `validationMethod` | `String` | No | — | Requerido: Sí El método de validación, establecido en verificationCode o manual. |
| `phone` | `String` | No | — | Requerido: Sí El número de teléfono que será validado (los espacios se eliminarán automáticamente). Example: `1234567890`. |
| `countryCode` | `String` | No | — | Requerido: Sí El código de país del número telefónico en formato +XXX (por ejemplo, +507 para Panamá). |
| `type` | `String` | No | — | Requerido: Sí Tipo de validación: validation, login, onboarding o oneTimeLink. |
| `expiresAt` | `String` | No | — | Requerido: No Fecha de expiración opcional para el código de validación. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | Requerido: No URL opcional para redirigir después de la validación. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | Requerido: No URL opcional de webhook para notificaciones de validación. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | Requerido: No URL opcional de verificación de identidad. |
| `requires2FA` | `Boolean` | No | — | Requerido: No Indicador opcional que señala si se requiere autenticación de dos factores. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "phone": "1234567890",
  "countryCode": "+1",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "phone_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "countryCode": "+1",
    "phone": "1234567890",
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

#### Error

```json
{
  "success": false,
  "error": "Invalid phone number",
  "code": "INVALID_PHONE"
}
```

> **CAUTION: Usa los endpoints de creación dedicados**
Para **Smart Tools / OTPs independientes** (sin proyecto), usa
[`POST /v2/phone-validations/manual`](./crear-una-validacion-telefono-manual.mdx).

Para flujos de **Smart Enroll / App Registration**, usa
[`POST /v2/phone-validations/app-registration`](/resources/phone-validations/create-an-app-registration-phone-validation).

Si no estás seguro, empieza por la [visión general de Validaciones de Teléfono](./validaciones-telefono.mdx).

### Valores de `validationMethod`

| Valor              | Descripción                                                                        |
| ------------------ | ---------------------------------------------------------------------------------- |
| `verificationCode` | Envía una contraseña de un solo uso (OTP) al número de teléfono para verificación. |
| `manual`           | Proceso de verificación manual sin OTP.                                            |

### Valores de `type`

| Valor        | Descripción                                                                                                                      |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `validation` | Validación general de número telefónico.                                                                                         |
| `login`      | Verificación de teléfono durante el inicio de sesión.                                                                            |
| `onboarding` | Verificación de teléfono durante el registro de usuario. Para onboarding, debes usar create-an-app-registration-phone-validation |

### Características

-   **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de errores**: Respuestas de error detalladas para distintos escenarios

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/phone-validations
```

- Body params: `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
