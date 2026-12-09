# SMS messaging

> POST an SMS one-time code. The route sets phoneGateway to sms.
> Canonical docs: https://docs.verifik.co/communication/sms/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/sms`

A successful send returns phoneGateway sms and status sent. You are charged when the OTP is delivered.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | National number only. Do not include the dial code. Example: `3001234567`. |
| `countryCode` | `string` | Yes | — | Dial code starting with +. Example: `+57`. |
| `title` | `string` | No | — | Optional sender name, 1 to 15 characters. Example: `ACME`. |
| `language` | `string` | No | — | Optional template language. Example: `es`. |

### Example Request Body

```json
{
  "phone": "3001234567",
  "countryCode": "+57"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "sms",
    "status": "sent"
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
  "message": "\"phone\" is required"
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

**SMS messaging** is **POST** `https://api.verifik.co/v2/communication/sms`, not GET. The body requires `phone` and `countryCode` (a dial code that starts with `+`). The route sets `phoneGateway` to `sms`, so you do not send that field. Optional `title` is 1 to 15 characters and `language` selects the copy. Account-owner tokens can call it. A staff user needs Smart Tools execute permission.

## What the call returns

- `phone` and `countryCode`
- `phoneGateway` set to `sms`
- `status`

## Use cases

- Send a login code by SMS.
- Use a national number plus a dial code.
- Let the route choose the SMS gateway.

---

## API Reference

### Notes

- This route is POST, not GET.
- `phone` and `countryCode` are required. `countryCode` must start with `+`.
- Do not send `phoneGateway`; the route sets it to `sms`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `phone: "3001234567"`, `countryCode: "+57"` | 200 when the SMS OTP is sent. |
| Missing required value | Omit `phone` | 409 MissingParameter. |
| Unknown value | `countryCode: "57"` | 409 when countryCode does not start with +. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/communication/sms
```

- Body params: `phone`, `countryCode`, `title`, `language`
