# Norway — Citizen Identity & Sole Proprietor Verification (KYC)

> The Norway Citizen Identity & Sole Proprietor Verification checks a person or sole proprietor against the official source for this identifier (ORGNR). Send that number as `documentNumber`. Use it when onboarding needs the legal name, registration status, and the identity attributes the source publishes.
> Canonical docs: https://docs.verifik.co/identity/norway-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/no/citizen`

Query the official identity and sole-proprietor source of Norway with documentNumber. documentType selects the identifier family (ORGNR). A successful payload includes the legal name, registration status, the identifier you sent, and the official identity attributes the source publishes. Use it for KYC onboarding of a person or sole pr…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Official identity or taxpayer number for the person or sole proprietor (ORGNR). Example: `974760673`. |
| `documentType` | `string` | No | `s` | Document type identifier. Defaults to ORGNR. |

### Example Query

```json
{
  "documentType": "ORGNR",
  "documentNumber": "974760673"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "ORGNR",
    "documentNumber": "974760673",
    "fullName": "Alex Example",
    "registrationStatus": "ACTIVE",
    "attributes": {
      "locality": "Oslo",
      "postalCode": "0150",
      "country": "Norway"
    }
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
  "message": "missing documentNumber"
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

#### 500 (Registry unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

The **Norway Citizen Identity & Sole Proprietor Verification** checks a person or sole proprietor against the official source for this identifier (ORGNR). Send that number as `documentNumber`. Use it when onboarding needs the legal name, registration status, and the identity attributes the source publishes.

`documentNumber` is required. `documentType` defaults to `ORGNR`. Omit it to keep that default, or send `ORGNR` explicitly.

## What the registry returns

- Legal name of the person or sole proprietor
- Registration status
- Identifier that was queried
- Official identity attributes published by the source

## Use cases

- Confirm a sole proprietor or individual registrant in Norway during onboarding.
- Match the legal name on file to the official identifier.
- Store the registration status and the identity attributes the official source publishes.

---

## API Reference

### Notes

- **Identifier format.** The organisasjonsnummer is 9 digits. Send digits only, without spaces.
- Document type identifier. Defaults to `ORGNR`.
- The status label in the sample illustrates the field. The live registry returns its own label, which may be a local-language status.
- Send `documentNumber` and, when you need to name the identifier family, `documentType`. Those are the client parameters for this route.
- The JSON sample is an illustration of the fields above. A live call returns the registry record for the identifier you send.

---

## Sandbox

With the account in sandbox mode, the same parameters exercise this route. The table describes the response documented for each case.

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| **Identifier on file** | `documentType: "ORGNR"`, `documentNumber: "974760673"` | 200 with legal name, status, identifier, and address or identity attributes when the source holds the number. |
| **Missing documentNumber** | Omit `documentNumber` | 409 `MissingParameter` when `documentNumber` is omitted. |
| **Unknown number** | `documentNumber: "000000000"` | 404 `NotFound` when the registry has no record for that number. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/no/citizen
```

- Query params: `documentNumber`, `documentType`
