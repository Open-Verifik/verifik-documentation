# Create a Biometric Validation

> Create a new biometric validation request
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

A Biometric Validation is an instance within Verifik's system that allows you to process and validate user identities through facial recognition and liveness detection. This process ensures the authenticity of users by verifying their unique biometric characteristics through advanced security technology.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | The unique identifier for the project where this biometric validation will be used. Example: `project_123456789`. |
| `projectFlow` | `String` | Yes | — | The unique identifier for the project flow configuration. Example: `flow_123456789`. |
| `identifier` | `String` | Yes | — | A unique identifier for the user or session (e.g., email, phone, or custom ID). Example: `user@example.com`. |
| `type` | `String` | Yes | — | Type of validation: validation, login, onboarding, or oneTimeLink. |
| `expiresAt` | `String` | No | — | Optional expiration date for the validation session. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | Optional URL for redirect after validation. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | Optional webhook URL for validation notifications. Example: `https://example.com/webhook`. |
| `requires2FA` | `Boolean` | No | — | Optional flag indicating if two-factor authentication is required. Example: `false`. |
| `ipAddress` | `String` | No | — | Optional IP address of the user. Example: `192.168.1.1`. |
| `sendViaEmail` | `Boolean` | No | — | Optional flag to send validation link via email. Example: `true`. |
| `email` | `String` | No | — | Email address to send validation link to (required if sendViaEmail is true). Example: `user@example.com`. |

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
  "error": "Invalid project flow",
  "code": "INVALID_PROJECT_FLOW"
}
```

### `type` Values

- `validation` - General biometric identity validation.
- `login` - Biometric verification during user authentication.
- `onboarding` - Biometric verification during user registration.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations
```

- Body params: `project`, `projectFlow`, `identifier`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `sendViaEmail`, `email`
