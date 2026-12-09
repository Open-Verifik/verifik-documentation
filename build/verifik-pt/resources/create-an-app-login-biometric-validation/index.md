# Create an App Login Biometric Validation

> Create a biometric validation specifically for app login flow
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-an-app-login-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-login`

Create a biometric validation specifically for app login flow

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | The unique identifier for the project where this biometric validation will be used. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | The unique identifier for the project flow configuration. Example: `507f1f77bcf86cd799439015`. |
| `identifier` | `string` | Yes | — | A unique identifier for the user or session (e.g., email, phone, or custom ID). Example: `user@example.com`. |
| `type` | `string` | Yes | — | Must be set to login for this endpoint. |
| `expiresAt` | `string` | No | — | Optional expiration date for the validation session. Example: `2024-12-31T23:59:59.000Z`. |
| `redirectUrl` | `string` | No | — | Optional URL for redirect after validation. Example: `https://yourapp.com/success`. |
| `webhookUrl` | `string` | No | — | Optional webhook URL for validation notifications. Example: `https://yourapp.com/webhook`. |
| `requires2FA` | `boolean` | No | — | Optional flag indicating if two-factor authentication is required. Example: `false`. |
| `ipAddress` | `string` | No | — | Optional IP address of the user. Example: `192.168.1.1`. |
| `sendViaEmail` | `boolean` | No | — | Optional flag to send validation link via email. Example: `true`. |
| `email` | `string` | No | — | Email address to send validation link to (required if sendViaEmail is true). Example: `user@example.com`. |
| `language` | `string` | No | `s` | Language for email templates (en/es). Defaults to "en". |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "identifier": "user@example.com",
  "type": "login",
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "redirectUrl": "https://yourapp.com/success",
  "webhookUrl": "https://yourapp.com/webhook",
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
  "data": {
    "livenessSession": {
      "_id": "674de8df21c72be3cc42b8a7",
      "identifier": "user@example.com",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "active",
      "expiresAt": "2024-12-02T17:15:35.000Z",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "biometricValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "new",
      "livenessSession": "674de8df21c72be3cc42b8a7",
      "type": "login",
      "url": "https://access.verifik.co/sign-in/507f1f77bcf86cd799439011?type=liveness",
      "assignedCollection": "507f1f77bcf86cd799439016",
      "collectionCode": "col_12345",
      "redirectUrl": null,
      "webhook": null,
      "requires2FA": false,
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 403

```json
{
  "code": "token_not_right",
  "message": "403:token_not_right"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project"
}
```

#### 404

```json
{
  "code": "Project_not_found_or_featured_disabled",
  "message": "404:Project_not_found_or_featured_disabled"
}
```

### Overview

A Biometric Validation is an instance within Verifik's system that allows you to process and validate user identities through facial recognition and liveness detection during the login process. This endpoint is specifically designed for users who are in the middle of an app login flow.

### Features

- **Login-Specific Validation**: Designed specifically for app login biometric validation flows
- **Liveness Detection**: Advanced facial recognition with anti-spoofing technology
- **Secure Sessions**: Automatic creation of secure liveness sessions with expiration
- **Multiple Programming Languages**: Support for JavaScript, Python, PHP, and Swift
- **Email Integration**: Optional email notifications with validation links
- **Webhook Support**: Real-time notifications for validation events
- **Multi-language Templates**: Support for English and Spanish email templates
- **Security Features**: IP address tracking and 2FA support

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/biometric-validations/app-login
```

- Body params: `project`, `projectFlow`, `identifier`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `sendViaEmail`, `email`, `language`
