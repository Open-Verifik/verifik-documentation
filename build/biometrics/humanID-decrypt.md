# Decrypt HumanID

> Verify a HumanID by comparing it against a new facial image
> Canonical docs: https://docs.verifik.co/biometrics/humanID-decrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/decrypt`

Verify a Zero-Knowledge HumanID proof against a fresh live facial capture and decrypt its private metadata — without ever storing or exposing raw biometric templates.

- Zero-Knowledge Biometric Verification
- Monthly Active User Billing

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `faceBase64` | `string` | Yes | — | Base64-encoded facial image of the HumanID owner. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Capture operating system (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `humanID` | `string` | Yes | — | Encrypted HumanID token returned by `POST /v2/human-id/encrypt`. Example: `A39T6XGv2ld+/lwCeB11tcXKFUE2+4Lk...`. |
| `password` | `string` | No | — | Password if one was set at encrypt time. Example: `StrongPass#2026`. |
| `verifierKey` | `string` | No | — | Optional verifier key. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8..."
}
```

### Sample Responses

#### 200 OK

Verified owner and decrypted private metadata.

```json
{
  "data": {
    "identifier": "613375a1eab2fe08527f81e2_zk_usr88421_93558",
    "metadata": {
      "documentNumber": "1020304050",
      "recoveryPhrase": "example-encrypted-payload"
    },
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "faceCropBase64": "/9j/4AAQSkZJRgABAgAAAQABAAD...",
    "difficulty": "EASY"
  },
  "credits": null,
  "charged": false,
  "requiredLiveness": false
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

```json
{
  "message": "Access Forbidden",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"humanID\" is required",
  "code": "MissingParameter"
}
```

## Notes

- `metadata` contains the decrypted private fields only accessible to the verified face owner.
- `difficulty` reports the verification difficulty level (`EASY`, `MEDIUM`, `HARD`).
- Credits are charged monthly per active user rather than per individual decryption.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/human-id/decrypt
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `faceBase64`, `os`, `humanID`. Optional: `password`, `verifierKey`.
