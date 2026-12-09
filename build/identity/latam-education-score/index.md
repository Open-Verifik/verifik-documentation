# LATAM — Unified education and license score

> Score degrees and professional licenses for Colombia, Peru, Panama, Mexico, or Chile. country is required plus one identity.
> Canonical docs: https://docs.verifik.co/identity/latam-education-score/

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

### Endpoint

```http
GET https://api.verifik.co/v2/score/education
```

The payload includes `educationScore` from 0 to 100, `educationTier`, `highestLevel`, `hasActiveLicense`, `hasSanctions`, and `credentials`.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | string | **Yes** | `CO` | Required. `CO`, `PE`, `PA`, `MX`, `CL`, or the English name `COLOMBIA`, `PERU`, `PANAMA`, `MEXICO`, `CHILE`. |
| `documentNumber` | string | **Conditional** | `80123456` | One identity is required: this number, `licenseNumber`, `fullName`, or both `firstName` and `lastName`. |
| `licenseNumber` | string | **Conditional** | `AN205-27910` | Professional license. Counts as the required identity. |
| `fullName` | string | **Conditional** | `ANA PEREZ` | Full name. Counts as the required identity. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/score/education",
  params: {
    country: "CO",
    documentNumber: "80123456",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/score/education"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "country": "CO",
    "documentNumber": "80123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/score/education?country=CO&documentNumber=80123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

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

---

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
