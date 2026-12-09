# Watchlist — Brazil BCB disqualified persons

> Screen the Central Bank of Brazil register of persons disqualified from senior roles.
> Canonical docs: https://docs.verifik.co/background-check/international/brazil-bcb-disqualified/

Screen the Central Bank of Brazil register of persons disqualified from senior roles.

## What the call returns

- `foundInBrBcbDisqualified`
- `details` on a match
- `fullName`

## Use cases

- Screen before you pay or onboard.
- Treat a false flag as a clean 200.
- Send a name, or a document type plus number.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/br/bcb-disqualified
```

A match sets `foundInBrBcbDisqualified` to true and fills `details`. A subject who is not on the list is HTTP 200 with `foundInBrBcbDisqualified` false and empty `details`.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | string | **Conditional** | `SAMPLE NAME` | Name or, for a wallet list, the address. Enough on its own. |
| `documentType` | string | **Conditional** | `CPF` | Required with `documentNumber` when `fullName` is omitted. CPF without a name also needs `dateOfBirth`. |
| `documentNumber` | string | **Conditional** | `12345678901` | Identifier of at least 5 characters, sent with `documentType` when `fullName` is omitted. |
| `dateOfBirth` | string | **Conditional** | `1990-01-15` | Required for CPF, CI, CCPA, DUI, or CCUY when `fullName` is omitted. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/br/bcb-disqualified",
  params: {
    fullName: "SAMPLE NAME",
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

url = "https://api.verifik.co/v2/br/bcb-disqualified"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "fullName": "SAMPLE NAME",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/br/bcb-disqualified?fullName=SAMPLE%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "fullName": "SAMPLE NAME",
    "foundInBrBcbDisqualified": true,
    "details": {
      "listName": "Watchlist — Brazil BCB disqualified persons"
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
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (No match)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInBrBcbDisqualified": false,
    "details": {}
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

---

### Notes

- Send `fullName`, or both `documentType` and `documentNumber`.
- A person or address that is not listed is HTTP 200 with `foundInBrBcbDisqualified` false.
- CPF without a name also needs `dateOfBirth`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `fullName: "SAMPLE NAME"` | 200 with foundInBrBcbDisqualified true when the list matches. |
| Missing required value | Omit fullName and the document pair | 409 when fullName and the document pair are both absent. |
| Unknown value | `fullName: "CLEAN SAMPLE"` | 200 with foundInBrBcbDisqualified false when the subject is simply not listed. |

401 when the bearer token is missing or rejected.
