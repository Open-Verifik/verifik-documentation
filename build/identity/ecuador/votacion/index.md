# Ecuador — Voting location

> Read the CNE polling place for a 10-digit Ecuadorian cédula with documentType CCEC.
> Canonical docs: https://docs.verifik.co/identity/ecuador/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/votacion`

Fields include fullName, province, canton, parish, and pollingTable. An unknown cédula is 404 NotFound. A bad check digit is 409 InvalidDocumentNumber.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be CCEC. |
| `documentNumber` | `string` | Yes | — | 10-digit Ecuadorian cédula, including the check digit. Province digits must be 01–24 or 30. A bad number returns 409 InvalidDocumentNumber. Example: `1700000019`. |

### Example Query

```json
{
  "documentType": "CCEC",
  "documentNumber": "1700000019"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "1700000019",
    "fullName": "MARIA ELENA LOPEZ",
    "province": "PICHINCHA",
    "canton": "QUITO",
    "parish": "INAQUITO",
    "pollingTable": "1"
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
  "message": "\"documentType\" is required"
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

The **Ecuador voting location** lookup reads the CNE padrón. `documentType` must be `CCEC` and `documentNumber` must be a 10-digit cédula whose province code is 01–24 or 30 and whose check digit is valid. The payload includes the name plus province, canton, parish, and junta (`pollingTable`).

## What the call returns

- `province`, `canton`, and `parish`
- `pollingTable` — the junta
- `fullName`

## Use cases

- Show a voter their polling place.
- Reject a cédula whose check digit fails.
- Store the junta with the identity file.

---

## API Reference

### Notes

- `documentType` must be `CCEC`.
- The cédula is 10 digits with a valid province and check digit.
- Unknown numbers are 404 `NotFound`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentType: "CCEC"`, `documentNumber: "1700000019"` | 200 with province, canton, parish, and junta. |
| Missing required value | Omit `documentType` | 409 MissingParameter. |
| Unknown value | `documentNumber: "1700000092"` | 404 NotFound when the padrón has no row. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/ec/votacion
```

- Query params: `documentType`, `documentNumber`
