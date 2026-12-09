# Validar una Validación de Teléfono de Registro de Aplicación

> Valida un OTP enviado al número de teléfono de un usuario durante el proceso de registro de aplicación
> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/validar-una-validacion-telefono-registro-aplicacion/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

Este endpoint valida una contraseña de un solo uso (OTP) enviada al número de teléfono de un usuario durante el proceso de registro de aplicación (incorporación). Asegura que el OTP proporcionado por el usuario sea correcto y actualiza el estado de verificación en consecuencia. Esta ruta está específicamente diseñada para usuarios que…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | El número de teléfono que se usó para crear la validación de teléfono. Los espacios se eliminarán automáticamente durante el procesamiento Example: `62647737`. |
| `countryCode` | `string` | Yes | — | El código de país del número telefónico en formato +XXX (ej: +507 para Panamá, +1 para Estados Unidos). Debe coincidir con el formato + seguido de 1 a 3 dígitos |
| `otp` | `number` | Yes | — | La contraseña de un solo uso (OTP) que se envió al número de teléfono del usuario Example: `123456`. |
| `project` | `string` | No | — | El identificador único del proyecto. Opcional, ayuda a reducir la validación |
| `projectFlow` | `string` | No | — | El identificador único del flujo de proyecto. Opcional, ayuda a reducir la validación |
| `phoneGateway` | `string` | No | — | El método de entrega usado: sms, whatsapp, o none |

### Example Request Body

```json
{
  "phone": "62647737",
  "countryCode": "+507",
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
    "countryCode": "+507",
    "phone": "62647737",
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
  "code": "phone_validation_not_found",
  "message": "404:phone_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing phone\n. missing countryCode\n. missing otp"
}
```

#### 409 (Formato de Código de País Inválido)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

> **WARNING**
El Token JWT que debes usar al validar `Validaciones de Teléfono de Registro de Aplicación` se proporciona desde el `Registro de Aplicación` en creación. Debes usar el token devuelto al crear un [Registro de Aplicación](/verifik-es/resources/registros-aplicacion/crear-un-registro-aplicacion) para autenticar esta solicitud.

### Notes

-   **Flujo de Incorporación**: Este endpoint está específicamente diseñado para usuarios en el proceso de registro de aplicación, donde la validación de teléfono es parte del viaje de incorporación.
-   **Expiración de OTP**: Los OTPs tienen una vida útil limitada (típicamente 10 minutos) y expirarán después del tiempo predefinido. Los OTPs expirados no pueden ser validados.
-   **Actualizaciones de Estado**: La validación exitosa actualiza automáticamente el estado de la validación de teléfono a "validated" y puede activar pasos adicionales de incorporación.
-   **Eventos de Webhook**: Los eventos de validación activan notificaciones de webhook para seguimiento y propósitos de integración.
-   **Vida Facial**: Algunos flujos de proyecto pueden recomendar verificación de vida facial después de la validación de teléfono como parte del proceso de incorporación.
-   **Vinculación de Registro de Aplicación**: Cuando se valida a través de este endpoint, la validación de teléfono se vincula automáticamente al registro de registro de aplicación del usuario.
-   **Formato de Número de Teléfono**: Los números de teléfono tienen espacios eliminados automáticamente durante el procesamiento.
-   **Formato de Código de País**: El código de país debe estar en formato `+XXX` donde X son dígitos (máximo 1-3 dígitos).

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/phone-validations
```

- Body params: `phone`, `countryCode`, `otp`, `project`, `projectFlow`, `phoneGateway`
