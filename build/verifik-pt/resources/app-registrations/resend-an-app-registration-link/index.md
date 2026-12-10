# Resend an App Registration Link

> Generate a fresh hosted SmartEnroll continuation URL for an incomplete App Registration
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/resend-an-app-registration-link/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations/{id}/resend-link`

Mint a new hosted SmartEnroll continuation URL for an existing, incomplete App Registration. Redirect the end user to data.link so they resume from the current step instead of starting a new sign-up.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | App Registration _id to resume. Path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sendEmail` | `boolean` | No | — | If true (or "true"), email the continuation link to the enrollee. If omitted or false, only return token and link. |
| `recipientEmail` | `string` | No | — | Override the email recipient. Super-admin only. Client tokens must omit this field; the enrollee email on the registration is used. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sendEmail": false
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "link": "https://access.verifik.co/sign-up/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "Robert",
    "lastName": "Sánchez",
    "fullName": "Robert Sánchez",
    "email": "alex.rivera@example.com",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "optional",
      "liveness": "optional",
      "form": "skip"
    },
    "appRegistrationId": "6a98727a47eb5690a7f0b68f",
    "status": "ONGOING",
    "expiresAt": "2026-09-09 22:14:14",
    "accessType": "app_registration_initiated",
    "issuedAt": 1788990254,
    "emailSent": null
  }
}
```

#### 200 (2)

```json
{
  "sent": true,
  "email": "alex.rivera@example.com",
  "mailgunId": "<message-id>"
}
```

#### 403

```json
{
  "code": "access_denied",
  "message": "403:access_denied"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
  "code": "cannot_resend_link_for_this_status",
  "message": "409:cannot_resend_link_for_this_status"
}
```

### Notes

- **Hosted URL**: `data.link` is `{accessAppUrl}/sign-up/{projectId}?token={token}`. Production host is `https://access.verifik.co`.
- **Resume, do not recreate**: Do not call `POST /v2/app-registrations` again with the same email or phone. That returns `409:email_is_registered_already` or `409:phone_is_registered_already`.
- **Create token window**: The JWT from create is valid for **120 minutes**. After it expires, mint a new link here instead of reusing the original URL.
- **Not a resume URL**: [`GET /v2/app-registrations/{id}`](/resources/app-registrations/retrieve-an-app-registration) and [`PUT /{id}/sync`](/resources/app-registrations/sync-app-registration-status) do not generate a hosted continuation URL. `smartLink` on the App Registration object is the OneTimeLink product (`link.verifik.co`), not this flow.
- **Authorization**: Enrollee session tokens cannot call this endpoint. Use the client API token that owns the project.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

- Path params: `id`
- Body params: `sendEmail`, `recipientEmail`
