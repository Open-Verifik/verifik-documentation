# Crear una Validación Biométrica

> Crea una nueva solicitud de validación biométrica
> Canonical docs: https://docs.verifik.co/verifik-es/recursos/validaciones-biometricas/crear-validacion-biometrica/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

Una Validación Biométrica es una instancia dentro del sistema de Verifik que te permite procesar y validar identidades de usuarios a través de reconocimiento facial y detección de vida. Este proceso asegura la autenticidad de los usuarios verificando sus características biométricas únicas mediante tecnología de seguridad avanzada.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | No | — | Requerido: Sí Identificador único del proyecto donde se utilizará esta validación biométrica. Example: `project_123456789`. |
| `projectFlow` | `String` | No | — | Requerido: Sí Identificador único de la configuración del flujo de proyecto. Example: `flow_123456789`. |
| `identifier` | `String` | No | — | Requerido: Sí Identificador único para el usuario o sesión (ej. email, teléfono, o ID personalizado). Example: `user@example.com`. |
| `type` | `String` | No | — | Requerido: Sí Tipo de validación: validation, login, onboarding, o oneTimeLink. |
| `expiresAt` | `String` | No | — | Requerido: No Fecha de expiración opcional para la sesión de validación. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | Requerido: No URL opcional para redirección después de la validación. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | Requerido: No URL de webhook opcional para notificaciones de validación. Example: `https://example.com/webhook`. |
| `requires2FA` | `Boolean` | No | — | Requerido: No Indicador opcional si se requiere autenticación de dos factores. Example: `false`. |
| `ipAddress` | `String` | No | — | Requerido: No Dirección IP opcional del usuario. Example: `192.168.1.1`. |
| `sendViaEmail` | `Boolean` | No | — | Requerido: No Indicador opcional para enviar enlace de validación por correo electrónico. Example: `true`. |
| `email` | `String` | No | — | Requerido: No Dirección de correo electrónico a la cual enviar el enlace de validación (requerido si sendViaEmail es true). Example: `user@example.com`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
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
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "new",
    "identifier": "user@example.com",
    "type": "validation",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Flujo de proyecto inválido",
  "code": "INVALID_PROJECT_FLOW"
}
```

### Valores de `type`

- `validation` - Validación de identidad biométrica general.
- `login` - Verificación biométrica durante autenticación de usuario.
- `onboarding` - Verificación biométrica durante registro de usuario.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations
```

- Body params: `project`, `projectFlow`, `identifier`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `sendViaEmail`, `email`
