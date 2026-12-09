# Create a Biometric Validation

> Create a new biometric validation request via POST /v2/biometric-validations.
> Canonical docs: https://docs.verifik.co/resources/create-a-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations`

Create a Biometric Validation session to verify a user's identity via facial recognition and passive liveness detection across validation, login, onboarding, or one-time link flows.

- SmartAccess & SmartEnroll Ready
- Optional Email Link & Webhook

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | The unique ObjectId of the project where this biometric validation will run. Example: `project_123456789`. |
| `projectFlow` | `string` | Yes | — | The unique ObjectId of the project flow configuration. Example: `flow_123456789`. |
| `identifier` | `string` | Yes | — | Unique identifier for the user or session (email, phone, or custom user ID). Example: `user@example.com`. |
| `type` | `string` | Yes | — | Validation flow type (`validation`, `login`, `onboarding`, or `oneTimeLink`). Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | — | Optional ISO-8601 expiration timestamp for the validation session. Example: `2026-12-15T11:30:00Z`. |
| `redirectUrl` | `string` | No | — | Optional redirect URL after completion. Example: `https://example.com/success`. |
| `webhookUrl` | `string` | No | — | Optional webhook URL for completion notifications. Example: `https://example.com/webhook`. |
| `requires2FA` | `boolean` | No | `false` | Whether two-factor authentication is required. |
| `ipAddress` | `string` | No | — | Optional client IP address of the end user. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | `false` | Optional flag to send the validation link via email. |
| `email` | `string` | Conditional | — | Recipient email address (required if `sendViaEmail` is `true`). Example: `user@example.com`. |
| `language` | `string` | No | `en` | Language for email templates (`en` or `es`). Values: `en`, `es`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "projectFlow": "flow_123456789",
  "identifier": "user@example.com",
  "type": "validation",
  "expiresAt": "2026-12-15T11:30:00Z",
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

#### 200 OK

Biometric validation session created.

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
    "expiresAt": "2026-12-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "sendViaEmail": true,
    "email": "user@example.com",
    "language": "en",
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:30:00Z"
  }
}
```

#### 409 MissingParameter

Missing or invalid required parameter.

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

## `type` Values

- `validation` — General biometric identity validation.
- `login` — Biometric verification during user authentication.
- `onboarding` — Biometric verification during user registration.
- `oneTimeLink` — One-time hosted biometric verification link.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `project`, `projectFlow`, `identifier`, `type` (`validation` | `login` | `onboarding` | `oneTimeLink`).
