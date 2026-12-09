# Create a Phone Validation

> Create a new phone validation request
> Canonical docs: https://docs.verifik.co/resources/create-a-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations`

A Phone Validation is an instance within Verifik's system that allows you to process and validate phone numbers during authentication and registration processes. This process ensures the authenticity of user phone numbers and provides secure verification through SMS or WhatsApp delivery methods.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | The unique identifier for the project where this phone validation will be used. Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | The validation method, set to verificationCode or manual. |
| `phone` | `String` | Yes | — | The phone number that will be validated (spaces will be automatically removed). Example: `1234567890`. |
| `countryCode` | `String` | Yes | — | The country code of the phone number in format +XXX (e.g., +507 for Panama). Example: `+1`. |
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
  "phone": "1234567890",
  "countryCode": "+1",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "phone_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "countryCode": "+1",
    "phone": "1234567890",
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

#### Error

```json
{
  "success": false,
  "error": "Invalid phone number",
  "code": "INVALID_PHONE"
}
```

> **CAUTION: Prefer the dedicated create endpoints**
For **Smart Tools / standalone OTPs** (no project), use
[`POST /v2/phone-validations/manual`](/resources/create-a-manual-phone-validation).

For **Smart Enroll / App Registration** flows, use
[`POST /v2/phone-validations/app-registration`](/resources/phone-validations/create-an-app-registration-phone-validation).

Start from the [Phone Validations overview](/resources/phone-validations) if you are unsure which path to use.

#### `Content-Type`

**Type:** String
**Required:** Required
**Value:** `application/json`

#### `Authorization`

**Type:** String
**Required:** Required
**Value:** `Bearer {YOUR_ACCESS_TOKEN}`

### `validationMethod` Values

| Value              | Description                                                           |
| ------------------ | --------------------------------------------------------------------- |
| `verificationCode` | Sends a one-time password (OTP) to the phone number for verification. |
| `manual`           | Manual verification process without OTP.                              |

### `type` Values

| Value        | Description                                                                                                                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validation` | General phone number validation.                                                                                                                                                                                             |
| `login`      | Phone verification during user login.                                                                                                                                                                                        |
| `onboarding` | Phone verification during user registration. For onboarding - you must use create-an-app-registration-phone-validation |

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/phone-validations
```

- Body params: `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
