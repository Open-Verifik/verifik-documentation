# Colombia — Business administration license (CPAE)

> Look up a Colombian business-administration professional card at the CPAE by identity number.
> Canonical docs: https://docs.verifik.co/identity/colombia-cpae-license/

The **CPAE license** lookup reads the Consejo Profesional de Administración de Empresas. `documentNumber` is required. Optional `documentType` accepts `CC`, `CE`, `TI`, `PEP`, or `PPT`. A hit returns the professional name, the profession, and whether the card is registered and active.

## What the call returns

- `fullName` and `profession`
- `entity` — CPAE
- `status`, `isRegistered`, and `isActive`

## Use cases

- Check a business-administration card during hiring.
- Confirm the card is still active.
- Store the CPAE profession text on the KYC file.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/co/cpae
```

The payload includes `fullName`, `profession`, `entity`, `status`, `isRegistered`, and `isActive`. An unknown number is 404 `NotFound`.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Yes** | `80123456` | Colombian identity number, 5 to 15 characters. `documentType` may be `CC`, `CE`, `TI`, `PEP`, or `PPT`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/cpae",
  params: {
    documentType: "CC",
    documentNumber: "52987654",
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

url = "https://api.verifik.co/v2/co/cpae"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "CC",
    "documentNumber": "52987654",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/cpae?documentType=CC&documentNumber=52987654" \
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
    "documentNumber": "52987654",
    "fullName": "CARLOS RUIZ",
    "profession": "ADMINISTRACION DE EMPRESAS",
    "entity": "CONSEJO PROFESIONAL DE ADMINISTRACION DE EMPRESAS (CPAE)",
    "status": "VIGENTE",
    "isRegistered": true,
    "isActive": true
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
- The CPAE returns 404 when the number has no professional card.
- Do not send a name in place of the document number.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "52987654"` | 200 with profession and active flag. |
| Missing required value | Omit `documentNumber` | 409 MissingParameter. |
| Unknown value | `documentNumber: "000000000"` | 404 NotFound when CPAE has no card. |

401 when the bearer token is missing or rejected.
