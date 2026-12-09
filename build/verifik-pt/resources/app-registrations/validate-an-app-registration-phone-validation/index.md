# Validate an App Registration Phone Validation

> Validate an OTP sent to a user's phone number during the app registration process
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/validate-an-app-registration-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

This endpoint validates a one-time password (OTP) sent to a user's phone number during the app registration (onboarding) process. It ensures the user-provided OTP is correct and updates the verification status accordingly. This route is specifically designed for users who are in the middle of an app registration flow.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | The phone number that was used to create the phone validation. Spaces will be automatically removed during processing Example: `62647737`. |
| `countryCode` | `string` | Yes | — | The country code of the phone number in format +XXX (e.g., +507 for Panama, +1 for United States). Must match the format + followed by 1 to 3 digits |
| `otp` | `number` | Yes | — | The one-time password (OTP) that was sent to the user's phone number Example: `123456`. |
| `project` | `string` | No | — | The unique identifier for the project. Optional, helps narrow down the validation |
| `projectFlow` | `string` | No | — | The unique identifier for the project flow. Optional, helps narrow down the validation |
| `phoneGateway` | `string` | No | — | The delivery method used: sms, whatsapp, or none |

### Example Request Body

```json
{
  "phone": "62647737",
  "countryCode": "+507",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "countryCode": "+507",
    "phone": "62647737",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "phone_validation_not_found",
  "message": "404:phone_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing phone\n. missing countryCode\n. missing otp"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

> **WARNING**
The JWT Token you should use when validating `App Registration Phone Validations` is provided from the `App Registration` in creation. You must use the token returned when creating an [App Registration](/resources/app-registrations/create-an-app-registration) to authenticate this request.

### Notes

- **Onboarding Flow**: This endpoint is specifically designed for users in the app registration process, where phone validation is part of the onboarding journey.
- **OTP Expiration**: OTPs have a limited lifespan (typically 10 minutes) and will expire after the predefined time. Expired OTPs cannot be validated.
- **Status Updates**: Successful validation automatically updates the phone validation status to "validated" and may trigger additional onboarding steps.
- **Webhook Events**: Validation events trigger webhook notifications for tracking and integration purposes.
- **Face Liveness**: Some project flows may recommend face liveness verification after phone validation as part of the onboarding process.
- **App Registration Linking**: When validated through this endpoint, the phone validation is automatically linked to the user's app registration record.
- **Phone Number Formatting**: Phone numbers have spaces automatically removed during processing.
- **Country Code Format**: The country code must be in the format `+XXX` where X are digits (1-3 digits maximum).

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/phone-validations
```

- Body params: `phone`, `countryCode`, `otp`, `project`, `projectFlow`, `phoneGateway`
