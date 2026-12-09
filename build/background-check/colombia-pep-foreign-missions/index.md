# Colombia — PEP foreign missions

> Screen officials of Colombian missions and consulates abroad.
> Canonical docs: https://docs.verifik.co/background-check/colombia-pep-foreign-missions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/pep/misiones-exterior`

A hit sets isPEP true and isForeignMissionOfficial true. A person who is simply not in this directory is HTTP 200 with isPEP false and an empty matches array. That clean miss is not 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Person name. Enough on its own. Alias searches also accept partyName, entityName, or country where that directory has them. Example: `MARIA LOPEZ`. |
| `documentNumber` | `string` | Conditional | — | Identifier, 4 to 30 characters. Enough on its own. Example: `80123456`. |
| `documentType` | `string` | No | — | Optional: CC, NIT, CE, PAS, TI, CD. |

### Example Query

```json
{
  "fullName": "MARIA LOPEZ",
  "documentNumber": "80123456",
  "documentType": "CC"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "fullName": "MARIA LOPEZ",
    "documentNumber": "80123456",
    "isPEP": true,
    "isForeignMissionOfficial": true,
    "matches": [
      {
        "fullName": "MARIA LOPEZ"
      }
    ]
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
  "message": "At least one search parameter (documentNumber, fullName, partyName, entityName, or country) must be provided."
}
```

#### 200 (No match)

```json
{
  "data": {
    "fullName": "CLEAN NAME",
    "isPEP": false,
    "isForeignMissionOfficial": false,
    "matches": []
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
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

Screen officials of Colombian missions and consulates abroad.

## What the call returns

- `isPEP`
- `isForeignMissionOfficial`
- `fullName` and `documentNumber`
- `matches` — empty on a clean miss

## Use cases

- Screen a Colombian PEP directory before you onboard.
- Keep a not-listed person as HTTP 200.
- Search by name or by document number.

---

## API Reference

### Notes

- A clean miss is HTTP 200 with `isPEP` false.
- Send at least one search value.
- Do not map that 200 to 404.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `fullName: "MARIA LOPEZ"` | 200 with isPEP true on a hit. |
| Missing required value | Omit every search value | 409 when no search value is sent. |
| Unknown value | `fullName: "CLEAN NAME"` | 200 with isPEP false. A clean miss is not 404. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/pep/misiones-exterior
```

- Query params: `fullName`, `documentNumber`, `documentType`
