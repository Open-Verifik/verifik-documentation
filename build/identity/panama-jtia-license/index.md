# Panama — Engineering and architecture license (JTIA)

> Verify a Panamanian engineering, architecture, or technician license at the JTIA by cédula, license, or name.
> Canonical docs: https://docs.verifik.co/identity/panama-jtia-license/

The **JTIA license** lookup reads idoneidad for engineers, architects, and technicians. Send one of `documentNumber` (or `cedula`), `licenseNumber` (or `idoneidad`), or `fullName`. A cédula that cannot be normalized returns 409. A missing board row is 404 `NotFound`.

## What the call returns

- Normalized cédula
- `licenseNumber` and `fullName`
- `status`

## Use cases

- Verify an engineer before a building permit.
- Search by cédula when the license number is unknown.
- Search by name when you only have the contract.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/pa/professional/jtia
```

A hit includes the normalized cédula, name, license, and status.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditional** | `8-224-2444` | Panamanian cédula, also accepted as `cedula`. The API normalizes it (for example `8-224-2444`). |
| `licenseNumber` | string | **Conditional** | `JTIA-100` | Idoneidad or license. Alias: `idoneidad`. |
| `fullName` | string | **Conditional** | `ANA RUIZ` | Name, 3 to 160 characters. Enough on its own. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pa/professional/jtia",
  params: {
    documentNumber: "8-224-2444",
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

url = "https://api.verifik.co/v2/pa/professional/jtia"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "8-224-2444",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pa/professional/jtia?documentNumber=8-224-2444" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "documentNumber": "8-0224-02444",
    "fullName": "ANA RUIZ",
    "licenseNumber": "JTIA-100",
    "status": "IDONEO"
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
  "message": "One of cedula/documentNumber, idoneidad/licenseNumber, or fullName must be provided."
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

- Send a cédula, a license, or a name.
- An invalid cédula shape is 409.
- No JTIA row is 404 `NotFound`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "8-224-2444"` | 200 with the normalized cédula and license. |
| Missing required value | Omit cédula, license, and name | 409 MissingParameter. |
| Unknown value | `documentNumber: "1-1-1"` | 409 when the cédula cannot be normalized, or 404 when JTIA has no row. |

401 when the bearer token is missing or rejected.
