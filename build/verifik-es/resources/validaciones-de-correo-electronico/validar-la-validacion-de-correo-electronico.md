# Validar la Validación de Correo Electrónico

> Valida una validación de email proporcionando el código de verificación
> Canonical docs: https://docs.verifik.co/verifik-es/resources/validaciones-de-correo-electronico/validar-la-validacion-de-correo-electronico/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/{id}/validate`

Este servicio valida una validación de email proporcionando el código de verificación. El sistema verificará el código contra el código almacenado y actualizará el estado de la validación según corresponda.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
}
```

### Example Request Body

```json
{
  "verificationCode": "123456"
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
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "attempts": 1,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z",
    "validatedAt": "2024-01-15T10:32:00Z"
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
  "error": "Invalid verification code",
  "code": "INVALID_CODE"
}
```

#### 409

```json
{
  "success": false,
  "error": "Verification code expired",
  "code": "CODE_EXPIRED"
}
```

#### 410

```json
{
  "success": false,
  "error": "Maximum attempts exceeded",
  "code": "MAX_ATTEMPTS_EXCEEDED"
}
```

### Características

-   **Validación de código**: Valida códigos OTP de 6 dígitos enviados por email
-   **Control de intentos**: Registra intentos de validación y límites máximos
-   **Expiración**: Maneja códigos expirados con respuestas apropiadas
-   **Actualización de estado**: Actualiza el estado de la validación tras la verificación exitosa
-   **Marcas de tiempo**: Registra cuándo se completó la validación
-   **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de errores**: Respuestas de error detalladas para distintos escenarios

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/email-validations/{id}/validate
```

- Path params: `id`
