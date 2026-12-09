# Create an Email Validation

> Create a new email validation request
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations`

An Email Validation is an instance within Verifik's system that allows you to process and validate email addresses during authentication and registration processes. This process ensures the authenticity of user email addresses and provides secure verification through email delivery methods.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | The unique identifier for the project where this email validation will be used. Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | The validation method, set to verificationCode or oneTimeLink. |
| `email` | `String` | Yes | — | The email address that will be validated (spaces will be automatically removed and converted to lowercase). Example: `user@example.com`. |
| `type` | `String` | Yes | — | Type of validation: validation, login, onboarding, or oneTimeLink. |
| `expiresAt` | `String` | No | — | Optional expiration date for the validation code. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | Optional URL for redirect after validation. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | Optional webhook URL for validation notifications. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | Optional identity verification URL. |
| `requires2FA` | `Boolean` | No | — | Optional flag indicating if two-factor authentication is required. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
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
    "status": "sent",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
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
  "error": "Invalid email address",
  "code": "INVALID_EMAIL"
}
```

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

### `validationMethod` Values

| Value              | Description                                                            |
| ------------------ | ---------------------------------------------------------------------- |
| `verificationCode` | Sends a 6-digit OTP code to the email address                        |
| `oneTimeLink`      | Sends a single-use link to the email address                          |

### Characteristics

- **Validation Creation**: Creates new email validations with complete configuration
- **Multiple Methods**: Support for verification codes and single-use links
- **Validation Types**: Standard validation, login, onboarding and unique links
- **Advanced Configuration**: Redirect URLs, webhooks and two-factor authentication
- **Security**: Attempt control, expiration and abuse prevention
- **Multiple Languages**: Support for JavaScript, Python, PHP and Swift
- **Error Handling**: Detailed error responses for different scenarios

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/email-validations
```

- Body params: `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
