# Teléfono de Autenticación

> Obtén tu API Key mediante autenticación por teléfono. Métodos usados para iniciar sesión con una cuenta ya generada en Verifik. Este procedimiento es importante porque todas las consultas requieren un Access Token, que solo se genera al iniciar sesión.
> Canonical docs: https://docs.verifik.co/verifik-es/cuentas/autenticacion/telefono-de-autenticacion/

### Endpoint

**POST** `https://api.verifik.co/v2/projects/phone-login`

Métodos usados para iniciar sesión con una cuenta ya generada en Verifik. Este procedimiento es importante porque todas las consultas requieren un Access Token, que solo se genera al iniciar sesión.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | Código de país para el número de teléfono Example: `+1`. |
| `phone` | `number` | Yes | — | Número de teléfono Example: `1234566663`. |
| `type` | `string` | Yes | — | Tipo de solicitud. Usar "login" para autenticación |

### Example Request Body

```json
{
  "countryCode": "+1",
  "phone": 1234566663,
  "type": "login"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "project": "6266193db77ccc8111730c90",
    "projectFlow": "658ed28b0990f300134d7b78",
    "status": "sent",
    "countryCode": "+1",
    "phone": "1234566663",
    "phoneGateway": "whatsapp",
    "otp": "$2a$10$fdoxDgtv6J7E4nnZoCORSOiUbpCGOOE5JWghrvAUNZIoX5h81zJLq",
    "expiresAt": "2024-05-29T03:51:26.000Z",
    "type": "login"
  },
  "signature": {
    "dateTime": "May 29, 2024 3:41 AM",
    "message": "Certified by Verifik.co"
  }
}
```

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/projects/phone-login
```

- Body params: `countryCode`, `phone`, `type`
