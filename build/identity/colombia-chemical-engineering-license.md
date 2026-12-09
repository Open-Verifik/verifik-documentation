# Colombia — Chemical engineering license (CPIQ)

> Look up a chemical-engineering license at the Colombian CPIQ by document number or license number. A name alone is rejected.
> Canonical docs: https://docs.verifik.co/identity/colombia-chemical-engineering-license/

The **CPIQ license** lookup reads the Consejo Profesional de Ingeniería Química. Send `documentNumber` or `licenseNumber`. The module does not search by name: `fullName` alone returns HTTP 409 with `MissingParameter` and the message `Either documentNumber or licenseNumber must be provided`. A hit includes the license, resolution, status, and sanction fields.

## What the call returns

- `licenseNumber` and `resolutionNumber`
- `status` and `isActive`
- `sanctionType` and `hasSanctions`

## Use cases

- Verify a chemical engineer by cédula or CPIQ license.
- Reject name-only searches before they reach the council.
- Read sanction dates when the council publishes them.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/co/cpiq
```

A match includes `fullName`, `licenseNumber`, `resolutionNumber`, `status`, `sanctionType`, `isRegistered`, and `hasSanctions`. No CPIQ row is 404 `NotFound`.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditional** | `79876543` | Identity number. Required when `licenseNumber` is omitted. A request with only `fullName` returns 409. |
| `licenseNumber` | string | **Conditional** | `PQ-10293` | CPIQ professional-license number. Required when `documentNumber` is omitted. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/cpiq",
  params: {
    documentNumber: "79876543",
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

url = "https://api.verifik.co/v2/co/cpiq"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "79876543",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/cpiq?documentNumber=79876543" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "79876543",
    "fullName": "LUIS GOMEZ",
    "licenseNumber": "PQ-10293",
    "profession": "INGENIERIA QUIMICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "Either documentNumber or licenseNumber must be provided"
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

- `fullName` is not a search key on this route. Name-only calls return 409.
- Send `documentNumber` or `licenseNumber`.
- A missing CPIQ row is HTTP 404.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "79876543"` | 200 with license and sanction fields. |
| Missing required value | `fullName: "LUIS GOMEZ"` only | 409 because a name alone is not accepted. |
| Unknown value | `documentNumber: "000000000"` | 404 NotFound when CPIQ has no row. |

401 when the bearer token is missing or rejected.
