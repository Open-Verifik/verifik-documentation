# Validar una Validación de Email de Registro de Aplicación

> Valida un OTP enviado a la dirección de email de un usuario durante el proceso de registro de aplicación
> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/validar-una-validacion-email-registro-aplicacion/

### Endpoint

**PUT** `https://api.verifik.co/v2/email-validations/{id}`

Este endpoint valida una contraseña de un solo uso (OTP) enviada a la dirección de email de un usuario durante el proceso de incorporación (registro de aplicación). Asegura que el OTP proporcionado por el usuario sea correcto y actualiza el estado de verificación en consecuencia. Esta ruta está específicamente diseñada para usuarios qu…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | El identificador único de la Validación de Email que deseas validar. Este es el _id devuelto al crear la validación de email |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | — | La dirección de email que se usó para crear la validación de email. Los espacios se eliminarán automáticamente y se convertirá a minúsculas Example: `user@example.com`. |
| `otp` | `number` | Yes | — | La contraseña de un solo uso (OTP) que se envió a la dirección de email del usuario Example: `123456`. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "email": "user@example.com",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "email": "user@example.com",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "email_validation_not_found",
  "message": "404:email_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing_email_and_otp"
}
```

#### 412

```json
{
  "code": "emailValidation_has_expired",
  "message": "412:emailValidation_has_expired"
}
```

> **WARNING**
El Token JWT que debes usar al validar `Validaciones de Email de Incorporación` se proporciona desde el `Registro de Aplicación` en creación. Debes usar el token devuelto al crear un [Registro de Aplicación](/verifik-es/resources/registros-aplicacion/crear-un-registro-aplicacion) para autenticar esta solicitud.

### Notes

-   **Flujo de Incorporación**: Este endpoint está específicamente diseñado para usuarios en el proceso de registro de aplicación, donde la validación de email es parte del viaje de incorporación.
-   **Expiración de OTP**: Los OTPs tienen una vida útil limitada (típicamente 10 minutos) y expirarán después del tiempo predefinido. Los OTPs expirados no pueden ser validados.
-   **Actualizaciones de Estado**: La validación exitosa actualiza automáticamente el estado de la validación de email a "validated" y puede activar pasos adicionales de incorporación.
-   **Eventos de Webhook**: Los eventos de validación activan notificaciones de webhook para seguimiento y propósitos de integración.
-   **Vinculación de Registro de Aplicación**: Cuando se valida a través de este endpoint, la validación de email se vincula automáticamente al registro de registro de aplicación del usuario.
-   **Formato de Email**: Las direcciones de email se convierten automáticamente a minúsculas y se eliminan los espacios durante el procesamiento.
-   **Modo Demo**: Si el proyecto está en modo demo, se pueden aceptar OTPs de demo especiales para propósitos de prueba.

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/email-validations/{id}
```

- Path params: `id`
- Body params: `email`, `otp`
