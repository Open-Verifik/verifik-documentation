# Colombia — Occupational safety license (SST)

> Read Colombian occupational-safety licenses and technical carnés by identity number.
> Canonical docs: https://docs.verifik.co/identity/colombia-sst-license/

The **SST license** lookup reads open occupational-safety licenses and technical applicator carnés for a Colombian identity number. `documentNumber` is required. A hit lists each license with its type, resolution or carné number, and issue date.

## What the call returns

- `licenses[]` with `licenseType`, resolution or carné number, and `issueDate`
- `totalLicenses`
- `status` and `isRegistered`

## Use cases

- Check an SST license before a contractor enters a site.
- See both the natural-person license and the technical carné.
- Keep the resolution number on the vendor file.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/co/sst/licencia
```

The payload includes `fullName`, `profession`, `totalLicenses`, and `licenses`. No license and no carné is 404 `NotFound`.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Yes** | `52111222` | Colombian identity number, 5 to 15 characters, used to read SST licenses and technical carnés. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/sst/licencia",
  params: {
    documentNumber: "52111222",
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

url = "https://api.verifik.co/v2/co/sst/licencia"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "52111222",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/sst/licencia?documentNumber=52111222" \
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
    "documentNumber": "52111222",
    "fullName": "PEDRO DIAZ",
    "profession": "SEGURIDAD Y SALUD EN EL TRABAJO (SST)",
    "status": "VIGENTE",
    "isRegistered": true,
    "totalLicenses": 1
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
  "message": "\"documentNumber\" is required"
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

- `documentNumber` is required.
- An identity with neither an SST license nor a technical carné is HTTP 404.
- Optional `documentType` accepts `CC`, `CE`, `TI`, `PEP`, or `PPT`.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "52111222"` | 200 with one or more licenses. |
| Missing required value | Omit `documentNumber` | 409 MissingParameter. |
| Unknown value | `documentNumber: "000000000"` | 404 NotFound when neither source has a row. |

401 when the bearer token is missing or rejected.
