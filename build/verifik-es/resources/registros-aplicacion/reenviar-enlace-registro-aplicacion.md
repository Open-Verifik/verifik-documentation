# Reenviar enlace de registro de aplicación

> Genera una URL hospedada nueva para continuar un App Registration incompleto de SmartEnroll
> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/reenviar-enlace-registro-aplicacion/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations/{id}/resend-link`

Genera una URL de continuación de SmartEnroll hospedado para un App Registration existente e incompleto. Redirige al usuario final a data.link para que retome el paso actual en lugar de iniciar un registro nuevo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | _id del App Registration a reanudar. Parámetro de ruta. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sendEmail` | `boolean` | No | — | Si es true (o "true"), envía el enlace al correo del enrollee. Si se omite o es false, solo devuelve token y link. |
| `recipientEmail` | `string` | No | — | Sobrescribe el destinatario. Solo super-admin. Los tokens de cliente deben omitir este campo; se usa el email del registro. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sendEmail": false
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "link": "https://access.verifik.co/sign-up/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "Robert",
    "lastName": "Sánchez",
    "fullName": "Robert Sánchez",
    "email": "alex.rivera@example.com",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "optional",
      "liveness": "optional",
      "form": "skip"
    },
    "appRegistrationId": "6a98727a47eb5690a7f0b68f",
    "status": "ONGOING",
    "expiresAt": "2026-09-09 22:14:14",
    "accessType": "app_registration_initiated",
    "issuedAt": 1788990254,
    "emailSent": null
  }
}
```

#### 200 (2)

```json
{
  "sent": true,
  "email": "alex.rivera@example.com",
  "mailgunId": "<message-id>"
}
```

#### 403

```json
{
  "code": "access_denied",
  "message": "403:access_denied"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
  "code": "cannot_resend_link_for_this_status",
  "message": "409:cannot_resend_link_for_this_status"
}
```

### Notes

-   **URL hospedada**: `data.link` es `{accessAppUrl}/sign-up/{projectId}?token={token}`. En producción el host es `https://access.verifik.co`.
-   **Reanudar, no recrear**: No vuelvas a llamar `POST /v2/app-registrations` con el mismo email o teléfono. Eso responde `409:email_is_registered_already` o `409:phone_is_registered_already`.
-   **Ventana del token de creación**: El JWT de create es válido **120 minutos**. Cuando caduca, genera un enlace nuevo aquí en lugar de reutilizar la URL original.
-   **No es una URL de resume**: [`GET /v2/app-registrations/{id}`](/verifik-es/resources/registros-aplicacion/recuperar-un-registro-aplicacion) y [`PUT /{id}/sync`](/verifik-es/resources/registros-aplicacion/sincronizar-estado-registro-aplicacion) no generan una URL de continuación hospedada. `smartLink` en el objeto App Registration es el producto OneTimeLink (`link.verifik.co`), no este flujo.
-   **Autorización**: Los tokens de sesión del enrollee no pueden llamar este endpoint. Usa el token de API del cliente dueño del proyecto.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

- Path params: `id`
- Body params: `sendEmail`, `recipientEmail`
