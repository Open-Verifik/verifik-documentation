# Colombia — National ID status (CC)

> Read the Registraduría vigencia of a Colombian cédula: whether the number exists and whether the holder is recorded as alive.
> Canonical docs: https://docs.verifik.co/identity/colombia-cedula-vigencia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/vigencia`

A successful payload includes documentType (CC), documentNumber, exists, isAlive, and documentStatus. exists is false when the registry says the number is not on file. isAlive is true, false, or null when the source does not settle that question. Run it in a KYC file that needs the current vigencia.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Colombian cédula de ciudadanía, 5 to 10 digits, without spaces or punctuation. Example: `1121329661`. |

### Example Query

```json
{
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1121329661",
    "exists": true,
    "isAlive": true,
    "documentStatus": "VIGENTE"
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

#### 500 (Source unavailable)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

The **Colombia national ID status** lookup reads the Registraduría vigencia for a cédula de ciudadanía. Send `documentNumber`. The payload says whether that number exists and whether the holder is recorded as alive, together with the status text published by the registry. Use it when onboarding needs a current CC status before a fuller identity lookup.

## What the call returns

- `documentType` — CC
- `documentNumber` — the cédula you sent
- `exists` — whether the registry has the number
- `isAlive` — true, false, or null
- `documentStatus` — the vigencia text from the registry

## Use cases

- Confirm a CC is on file before you open an account.
- Separate a deceased record from a vigente cédula during KYC.
- Store the registry status text next to the document number.

---

## API Reference

### Notes

- `documentNumber` is required and must be 5 to 10 characters.
- `isAlive` can be null when the registry returns a status that does not settle life or death.
- This route is the vigencia lookup. It does not replace a full citizen profile.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "1121329661"` | 200 with the fields listed above. |
| Missing required value | Omit `documentNumber` | 409 MissingParameter. |
| Unknown value | `documentNumber: "0000000000"` | 404 NotFound when the source has no record. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/vigencia
```

- Query params: `documentNumber`
