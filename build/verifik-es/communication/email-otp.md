# OTP por correo

> Envíe por POST un código de un solo uso por correo. La ruta real es POST /v2/communication/email.
> Canonical docs: https://docs.verifik.co/verifik-es/communication/email-otp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/email`

Un envío correcto devuelve la validación de correo con estado sent. Confirme el código con el endpoint de validación de correo que ya usa su proyecto.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | Id del proyecto dueño del OTP de correo. Example: `project_id`. |
| `validationMethod` | `string` | Yes | — | manual o verificationCode. |
| `email` | `string` | Yes | — | Buzón que recibe el código. Una dirección inválida es 409. Example: `person@example.com`. |
| `type` | `string` | Yes | — | validation, login, onboarding o oneTimeLink. |

### Example Request Body

```json
{
  "project": "project_id",
  "validationMethod": "verificationCode",
  "email": "person@example.com",
  "type": "validation"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "email": "person@example.com",
    "status": "sent",
    "type": "validation",
    "validationMethod": "verificationCode"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**OTP por correo** envía un código de un solo uso. El método real es **POST** `https://api.verifik.co/v2/communication/email`, no GET. El cuerpo exige `project`, `validationMethod` (`manual` o `verificationCode`), `email` y `type` (`validation`, `login`, `onboarding` o `oneTimeLink`). Campos opcionales: `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress` y `language`.

## Qué devuelve la llamada

- `email` y `status`
- `type` y `validationMethod`

## Casos de uso

- Envíe un código de acceso a un buzón.
- Inicie un alta que sigue por correo.
- Adjunte un webhook del estado de entrega.

---

## Referencia de la API

### Notas

- Esta ruta es POST, no GET.
- `project`, `validationMethod`, `email` y `type` son obligatorios.
- Una dirección que no es correo es 409.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | the example body | 200 cuando se envía el código. |
| Falta un valor obligatorio | Omit `project` | 409 MissingParameter. |
| Valor desconocido | `email: "not-an-email"` | 409 si el formato del correo es inválido. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/communication/email
```

- Body params: `project`, `validationMethod`, `email`, `type`
