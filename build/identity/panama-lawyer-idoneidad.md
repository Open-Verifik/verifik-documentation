# Panama — Lawyer idoneidad

> Verify a Panamanian lawyer idoneidad number.
> Canonical docs: https://docs.verifik.co/identity/panama-lawyer-idoneidad/

The **lawyer idoneidad** lookup reads the Panamanian bar certificate by number. Send `idoneidad` or the alias `licenseNumber` as 1 to 10 digits. Optional `issueDate` uses `DD-MM-YYYY`. A missing number is 409 `MissingParameter`.

## What the call returns

- Idoneidad number and name
- `status`

## Use cases

- Confirm a lawyer before a filing.
- Match the issue date when you have it.
- Reject a non-numeric idoneidad.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/pa/lawyer/idoneidad
```

A hit includes the lawyer name, idoneidad number, and status. An unknown number is 404 `NotFound`.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `idoneidad` | string | **Conditional** | `12345` | Lawyer idoneidad number, 1 to 10 digits. Alias: `licenseNumber`. One of the two is required. |
| `issueDate` | string | No | `01-02-2010` | Optional issue date in `DD-MM-YYYY`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pa/lawyer/idoneidad",
  params: {
    idoneidad: "12345",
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

url = "https://api.verifik.co/v2/pa/lawyer/idoneidad"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "idoneidad": "12345",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pa/lawyer/idoneidad?idoneidad=12345" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "idoneidad": "12345",
    "fullName": "JUAN PEREZ",
    "status": "IDONEO",
    "issueDate": "01-02-2010"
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
  "message": "idoneidad or licenseNumber is required."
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

- Send `idoneidad` or `licenseNumber`.
- Digits only, 1 to 10.
- Unknown numbers are 404 `NotFound`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `idoneidad: "12345"` | 200 with the lawyer record. |
| Missing required value | Omit `idoneidad` and `licenseNumber` | 409 MissingParameter. |
| Unknown value | `idoneidad: "999999"` | 404 NotFound when the number is unknown. |

401 when the bearer token is missing or rejected.
