# Email OTP

> POST an email one-time code. The live route is POST /v2/communication/email.
> Canonical docs: https://docs.verifik.co/communication/email-otp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/email`

A successful send returns the email validation with status sent. Confirm the code with the email validation endpoint your project already uses.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | Project id that owns the email OTP. Example: `project_id`. |
| `validationMethod` | `string` | Yes | — | manual or verificationCode. |
| `email` | `string` | Yes | — | Mailbox that receives the code. An invalid address is 409. Example: `person@example.com`. |
| `type` | `string` | Yes | — | validation, login, onboarding, or oneTimeLink. |

### Example Request Body

```json
{
  "project": "project_id",
  "validationMethod": "verificationCode",
  "email": "person@example.com",
  "type": "validation"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "email": "person@example.com",
    "status": "sent",
    "type": "validation",
    "validationMethod": "verificationCode"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing parameter)

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

#### 404 (Not found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Unauthorized)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Source unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**Email OTP** sends a one-time code. The live method is **POST** `https://api.verifik.co/v2/communication/email`, not GET. The body requires `project`, `validationMethod` (`manual` or `verificationCode`), `email`, and `type` (`validation`, `login`, `onboarding`, or `oneTimeLink`). Optional fields include `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress`, and `language`.

## What the call returns

- `email` and `status`
- `type` and `validationMethod`

## Use cases

- Send a login code to a mailbox.
- Start onboarding that continues by email.
- Attach a webhook for delivery status.

---

## API Reference

### Notes

- This route is POST, not GET.
- `project`, `validationMethod`, `email`, and `type` are required.
- An address that is not an email is 409.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | the example body | 200 when the code is sent. |
| Missing required value | Omit `project` | 409 MissingParameter. |
| Unknown value | `email: "not-an-email"` | 409 when the email format is invalid. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/communication/email
```

- Body params: `project`, `validationMethod`, `email`, `type`
