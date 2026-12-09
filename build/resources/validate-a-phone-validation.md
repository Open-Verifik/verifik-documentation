# Validate a Phone Validation

> Verify a phone OTP with phone, countryCode, and otp
> Canonical docs: https://docs.verifik.co/resources/validate-a-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

Confirms the OTP the user received. Verifik looks up the latest sent (and not expired) Phone Validation for that phone — including manual / Smart Tools records and project-flow records.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer {YOURACCESSTOKEN}` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | Same national number used when sending the OTP. Example: `3001234567`. |
| `countryCode` | `string` | Yes | — | Dial code starting with +. Example: `+57`. |
| `otp` | `number` | Yes | — | Numeric code the user received. Example: `123456`. |
| `phoneGateway` | `string` | No | — | sms or whatsapp — narrows the lookup when both channels were used. |
| `project` | `string` | No | — | Optional project filter for flow-based records. |
| `projectFlow` | `string` | No | — | Optional project-flow filter (preferred when available). |

### Example Request Body

```json
{
  "phone": "3001234567",
  "countryCode": "+57",
  "otp": 123456,
  "phoneGateway": "whatsapp"
}
```

> **TIP: Pair with send**
Standalone OTPs are created with [`POST /v2/phone-validations/manual`](/resources/create-a-manual-phone-validation). App registration OTPs use [`POST /v2/phone-validations/app-registration`](/resources/phone-validations/create-an-app-registration-phone-validation).

### Success response

```json
{
  "data": {
    "_id": "66f0a1b2c3d4e5f678901234",
    "status": "validated",
    "countryCode": "+57",
    "phone": "3001234567",
    "phoneGateway": "whatsapp",
    "source": "manual",
    "validatedAt": "2026-07-29T22:40:00.000Z"
  }
}
```

### OTP lifetime

Pending OTPs are valid for **10 minutes** from the last successful send/resend (`expiresAt` on the create response). After that, this endpoint returns `412` `phoneValidation_has_expired`. Send a new OTP (respecting the ~2-minute resend cooldown, or use `force: true` on manual create) before asking the user to try again.

### OTP attempts

There is **no server-side attempt limit** today. Wrong codes return `403` `otp_does_not_match` until the record expires or a new OTP is sent. Enforce lockout or attempt caps in your client if needed.

### Common errors

| Status | Message | When |
| --- | --- | --- |
| 403 | `otp_does_not_match` | Code does not match the pending OTP. |
| 412 | `phoneValidation_has_expired` | The pending OTP TTL (~10 minutes) has elapsed. |
| 409 | `otp_send_failed` | Latest record for this phone failed to send (not the same as expiry). |
| 409 | `phone_validation_already_validated` | OTP was already validated. |
| 404 | `phone_validation_not_found` | No matching Phone Validation for this phone. |
| 409 | `MissingParameter` | Required body fields missing. |

### Related

- [Create a Manual Phone Validation](/resources/create-a-manual-phone-validation)
- [Phone Validations overview](/resources/phone-validations)

Plaintext Markdown Reference

### Endpoint

```
PUT https://api.verifik.co/v2/phone-validations
```

- Body params: `phone`, `countryCode`, `otp`, `phoneGateway`, `project`, `projectFlow`
