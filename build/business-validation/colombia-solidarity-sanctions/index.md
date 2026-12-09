# Colombia — Solidarity-sector sanctions

> Read Supersolidaria sanctions for a cooperative or person. A clean miss is HTTP 200 with isSanctioned false.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-solidarity-sanctions/

The **solidarity sanctions** lookup reads the Supersolidaria bulletin of sanctioned entities and persons. Send a number or a name. `isSanctioned` is true only when a sanction is on file. A clean miss is HTTP 200 with `isSanctioned` false, `sanctionsCount` 0, and status `SIN SANCIONES REGISTRADAS`. This route does not return 404 for that miss.

## What the call returns

- `isSanctioned` and `sanctionsCount`
- `status`
- `matches`

## Use cases

- Screen a cooperative before you fund it.
- Record a clean solidarity check as 200.
- Search by NIT or by the sanctioned name.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

A hit includes `sanctionsCount` and `matches`. A clean miss is HTTP 200 with `isSanctioned` false.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditional** | `900123456` | NIT or person number. Alias `nit`. |
| `businessName` | string | **Conditional** | `EJEMPLO SAS` | Name. Aliases `companyName` and `fullName`. |
| `documentType` | string | No | `NIT` | Optional: `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/supersolidaria/sanciones",
  params: {
    documentNumber: "900555111",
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

url = "https://api.verifik.co/v2/co/supersolidaria/sanciones"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900555111",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/supersolidaria/sanciones?documentNumber=900555111" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "documentNumber": "900555111",
    "businessName": "COOPERATIVA EJEMPLO",
    "isSanctioned": true,
    "status": "SANCIONADO",
    "sanctionsCount": 1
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
  "message": "Either documentNumber/nit or businessName/fullName must be provided."
}
```

#### 200 (No match)

```json
{
  "data": {
    "documentNumber": "800000111",
    "isSanctioned": false,
    "status": "SIN SANCIONES REGISTRADAS",
    "sanctionsCount": 0,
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

---

### Notes

- A clean miss is HTTP 200 with `isSanctioned` false.
- Send at least one search value.
- Do not map that 200 to 404.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "900555111"` | 200 with isSanctioned true on a hit. |
| Missing required value | Omit number and name | 409 when no search value is sent. |
| Unknown value | `documentNumber: "800000111"` | 200 with isSanctioned false. A clean miss is not 404. |

401 when the bearer token is missing or rejected.
