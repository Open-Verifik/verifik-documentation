# Preview HumanID

> Examine a HumanID to view its metadata and configuration without performing biometric verification
> Canonical docs: https://docs.verifik.co/biometrics/humanID-preview/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/preview`

Inspect a HumanID token's publicData, passwordLayer, and requireLiveness settings without performing biometric verification or consuming credits.

- Free inspection (0 credits)
- No biometric verification performed

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `humanID` | `string` | Yes | — | The encrypted HumanID token to examine. Example: `AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFF...`. |
| `os` | `string` | No | — | Optional OS hint (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `verifierKey` | `string` | No | — | Optional verifier key for additional validation. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "humanID": "AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFFheQfYTmKQCUAJ99y4MWI..."
}
```

### Sample Responses

#### 200 OK

Public metadata and security configuration of the HumanID.

```json
{
  "data": {
    "passwordLayer": "WithPassword",
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "requireLiveness": true
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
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

- `passwordLayer` indicates whether a password is required (`WithPassword` or `WithoutPassword`).
- Private `metadata` remains encrypted and is never returned by `preview`.
- No credits are charged for preview calls.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/human-id/preview
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `humanID`. Optional: `os`, `verifierKey`.
