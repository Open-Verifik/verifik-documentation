# Peru — SUNEDU degrees and CONCYTEC RENACYT

> Verify Peruvian university degrees and CONCYTEC RENACYT researcher registration.
> Canonical docs: https://docs.verifik.co/identity/peru-renacyt/

The **RENACYT** lookup reads SUNEDU degrees and the CONCYTEC researcher registry. Send at least one of `documentNumber` (alias `dni`), `codigoRegistro`, `orcid`, or `fullName`. When you send a document number, `documentType` defaults to `DNI`.

## What the call returns

- Degree and researcher fields
- `codigoRegistro` and `orcid` when present
- `fullName` and `documentNumber`

## Use cases

- Confirm a researcher before a grant.
- Match an ORCID to a DNI.
- Read the RENACYT code for a hiring file.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/pe/education/renacyt
```

A hit can include the degree, the RENACYT code, and the ORCID. No row is 404 `NotFound`.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditional** | `12345678` | DNI or other number. Alias: `dni`. Default `documentType` is `DNI`. Also accepted: `CE`, `PASAPORTE`, `PTP`. |
| `codigoRegistro` | string | **Conditional** | `REN-100` | RENACYT registry code. Enough on its own. |
| `orcid` | string | **Conditional** | `0000-0002-1825-0097` | ORCID, 10 to 30 characters. Enough on its own. |
| `fullName` | string | **Conditional** | `LUCIA QUISPE` | Researcher name. Enough on its own. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pe/education/renacyt",
  params: {
    documentType: "DNI",
    documentNumber: "12345678",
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

url = "https://api.verifik.co/v2/pe/education/renacyt"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "DNI",
    "documentNumber": "12345678",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pe/education/renacyt?documentType=DNI&documentNumber=12345678" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12345678",
    "fullName": "LUCIA QUISPE",
    "codigoRegistro": "REN-100",
    "orcid": "0000-0002-1825-0097"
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
  "message": "At least one of documentNumber (or dni), codigoRegistro, orcid, or fullName must be provided."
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

- Send a document, a RENACYT code, an ORCID, or a name.
- Document numbers default to type `DNI`.
- No registry row is 404 `NotFound`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentType: "DNI"`, `documentNumber: "12345678"` | 200 with degree or researcher fields. |
| Missing required value | Omit every search value | 409 MissingParameter. |
| Unknown value | `documentNumber: "00000000"` | 404 NotFound when neither SUNEDU nor RENACYT has a row. |

401 when the bearer token is missing or rejected.
