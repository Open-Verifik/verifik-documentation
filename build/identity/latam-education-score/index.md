# LATAM — Unified education and license score

> Score degrees and professional licenses for Colombia, Peru, Panama, Mexico, or Chile. country is required plus one identity.
> Canonical docs: https://docs.verifik.co/identity/latam-education-score/

### Endpoint

**GET** `https://api.verifik.co/v2/score/education`

The payload includes educationScore from 0 to 100, educationTier, highestLevel, hasActiveLicense, hasSanctions, and credentials.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <yourtoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | Yes | — | Required. CO, PE, PA, MX, CL, or the English name COLOMBIA, PERU, PANAMA, MEXICO, CHILE. |
| `documentNumber` | `string` | Conditional | — | One identity is required: this number, licenseNumber, fullName, or both firstName and lastName. Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | Professional license. Counts as the required identity. Example: `AN205-27910`. |
| `fullName` | `string` | Conditional | — | Full name. Counts as the required identity. Example: `ANA PEREZ`. |

### Example Query

```json
{
  "country": "CO",
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (Record found)

```json
{
  "data": {
    "country": "CO",
    "documentNumber": "80123456",
    "educationScore": 70,
    "educationTier": "LICENSED_PROFESSIONAL",
    "highestLevel": "UNIVERSITY",
    "hasActiveLicense": true,
    "totalCredentials": 1,
    "credentials": []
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
  "validationError": "At least one of documentNumber, licenseNumber, fullName, or (firstName + lastName) is required"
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

The **education score** rolls university degrees and professional licenses into one score for `CO`, `PE`, `PA`, `MX`, or `CL` (English country names are accepted). `country` is required. You must also send one identity: `documentNumber`, `licenseNumber`, `fullName`, or both `firstName` and `lastName`. A 409 body is `{ "validationError": "..." }`, not `MissingParameter`. An unsupported country is also 409.

## What the call returns

- `educationScore` and `educationTier`
- `highestLevel` and `hasActiveLicense`
- `credentials` and `checkedSources`

## Use cases

- Rank a hire across degree and license sources.
- Require a country before you score.
- Read sanctions as a score reduction.

---

## API Reference

### Notes

- `country` is required.
- 409 uses `validationError`, not `MissingParameter`.
- Supported countries are CO, PE, PA, MX, and CL.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `country: "CO"`, `documentNumber: "80123456"` | 200 with educationScore and tier. |
| Missing required value | Omit `country` | 409 `{ validationError }` when country or the identity is missing. |
| Unknown value | `country: "US"`, `documentNumber: "1"` | 409 when the country code is not supported. |

401 when the bearer token is missing or rejected.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/score/education
```

- Query params: `country`, `documentNumber`, `licenseNumber`, `fullName`
