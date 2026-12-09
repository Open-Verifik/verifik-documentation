# Crear una Validación de Email de Registro de Aplicación

> Crea una validación de email para un registro de aplicación para verificar direcciones de email de usuarios
> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/crear-una-validacion-email-registro-aplicacion/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/app-registration`

Este endpoint crea un proceso de validación de email específicamente para usuarios que están en medio de un flujo de registro de aplicación. Vincula automáticamente la validación de email al registro de aplicación del usuario y maneja la carga de créditos para tu plan SmartEnroll. Una respuesta exitosa (200) indica que Verifik ha envia…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | El ID del proyecto donde se realizará esta validación de email. Este es el _id generado al crear un proyecto Example: `6266193db77ccc8111730c90`. |
| `validationMethod` | `string` | Yes | — | Define cómo se validará el email. Debe ser manual o verificationCode |
| `email` | `string` | Yes | — | La dirección de email que será validada. Este campo es requerido y se convertirá automáticamente a minúsculas y se eliminarán los espacios en blanco Example: `user@example.com`. |
| `type` | `string` | Yes | — | El tipo de proceso para el cual es esta validación de email. Debe ser uno de: validation, login, onboarding, o oneTimeLink Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `.` | Marca de tiempo opcional cuando expira el código OTP. Si no se proporciona, se establecerá un tiempo de expiración por defecto. Formato: ISO 8601 (ej: 2024-12-31T23:59:59.000Z) |
| `redirectUrl` | `string` | No | — | URL opcional donde los usuarios serán redirigidos después de completar el proceso de validación de email |
| `webhookUrl` | `string` | No | — | URL de webhook externa opcional para recibir notificaciones en tiempo real sobre cambios de estado de validación |
| `requires2FA` | `boolean` | No | `false` | Booleano opcional que indica si se requiere autenticación de dos factores. Por defecto: false |
| `ipAddress` | `string` | No | — | Dirección IP opcional del usuario que solicita la validación de email |

### Example Request Body

```json
{
  "project": "6266193db77ccc8111730c90",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "sent",
    "validationMethod": "verificationCode",
    "extraParams": [],
    "type": "onboarding",
    "requires2FA": false,
    "deleted": false,
    "_id": "65c28d66c3abd708cc9b12e2",
    "email": "user@example.com",
    "project": "6266193db77ccc8322530c90",
    "projectFlow": "658ed28b02589f325134d7b78",
    "ipAddress": "4.246.194.90",
    "emailData": {
      "firstName": "John",
      "title": "Verifik Client App",
      "projectName": "Verifik Client App",
      "contactEmail": "support@verifik.co",
      "logo": "https://cdn.verifik.co/access/verifikprojectlogo.png",
      "authLink": "https://access.verifik.co/sign-up/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...&otp="
    },
    "otp": "$2a$10$MCdw130G.RbW4je9Uj2MvuSTzm7.raG23f0Zaasda0FKC1Gl98r0s4D1m",
    "expiresAt": "2024-02-06T19:59:58.000Z",
    "client": "613375a1eab2fe01237f81e2",
    "updatedAt": "2024-02-06T19:49:59.397Z",
    "createdAt": "2024-02-06T19:49:59.397Z",
    "__v": 0,
    "existing": false,
    "sent": true
  }
}
```

#### 409

```json
{
  "message": "missing project\n. missing validationMethod\n. missing email\n. missing type",
  "code": "MissingParameter"
}
```

#### 409 (Formato de Email Inválido)

```json
{
  "message": "Invalid email format",
  "code": "MissingParameter"
}
```

#### 404 (Proyecto No Encontrado)

```json
{
  "code": "project_not_found",
  "message": "404:project_not_found"
}
```

#### 404 (Flujo de Proyecto No Encontrado)

```json
{
  "code": "projectFlow_not_found",
  "message": "404:projectFlow_not_found"
}
```

> **WARNING**
El Token JWT que debes usar al crear `Validaciones de Email de Registro de Aplicación` se proporciona desde el `Registro de Aplicación` en creación. Debes usar el token devuelto al crear un [Registro de Aplicación](/verifik-es/resources/registros-aplicacion/crear-un-registro-aplicacion) para autenticar esta solicitud.

#### Validation Method Values

| Value              | Description                                              |
| ------------------ | -------------------------------------------------------- |
| `verificationCode` | Envía código OTP por email para verificación del usuario |
| `manual`           | Proceso de verificación manual sin OTP                   |

#### Type Values

| Value         | Description                                                               |
| ------------- | ------------------------------------------------------------------------- |
| `onboarding`  | Proceso de registro de usuario (recomendado para registros de aplicación) |
| `validation`  | Proceso general de validación de email                                    |
| `login`       | Proceso de autenticación de usuario                                       |
| `oneTimeLink` | Validación de enlace de un solo uso                                       |

### Notes

-   **Vinculación de Registro de Aplicación**: Este endpoint vincula automáticamente la validación de email al registro de aplicación del usuario usando el `appRegistrationId` del token de autenticación.
-   **Carga de Créditos**: Cada solicitud de validación de email consume créditos de tu plan SmartEnroll (manejado automáticamente).
-   **Datos de Email Mejorados**: El sistema pobla automáticamente datos de email adicionales incluyendo el nombre de pila del usuario de su validación de información si está disponible.
-   **Generación de Enlace de Autenticación**: Para flujos de incorporación, el sistema genera un token JWT seguro y un enlace de autenticación para una experiencia de usuario fluida.
-   **Prevención de Duplicados**: Si ya existe una validación de email activa para el mismo email, flujo de proyecto y tipo, el sistema reenviará el OTP existente en lugar de crear uno nuevo.
-   **Características de Seguridad**: El sistema valida políticas de seguridad de email y requisitos de verificación de identidad basados en la configuración de tu flujo de proyecto.
-   **Formato de Email**: La dirección de email se convierte automáticamente a minúsculas y se eliminan los espacios en blanco.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/email-validations/app-registration
```

- Body params: `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`
