# Colombia — Fictitious or insolvent suppliers (DIAN)

> Screen a NIT or name against the DIAN list of fictitious or insolvent suppliers under article 671 of the Tax Statute.
> Canonical docs: https://docs.verifik.co/business-validation/colombia-fictitious-suppliers/

The **fictitious or insolvent suppliers** lookup screens DIAN article 671. Send `documentNumber` (or the alias `nit`) or `businessName` (aliases `companyName` and `fullName`). A listed supplier sets `isFictitiousSupplier` to true and includes the resolution. A clean miss is still HTTP 200 with `isFictitiousSupplier` false and a status that says the number is not on that list. This route does not return 404 for a clean miss.

## What the call returns

- `isFictitiousSupplier` — true only when DIAN lists the subject
- `resolutionNumber`, `resolutionDate`, and `publicationDate` on a hit
- `matches` — empty when nothing is listed
- `status` — list label or the not-listed sentence

## Use cases

- Block a vendor that DIAN marked fictitious or insolvent.
- Record a clean miss as 200 with the flag false.
- Search by NIT or by legal name.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/co/dian/proveedores-ficticios
```

On a hit, `isFictitiousSupplier` is true and `matches` holds the resolution number, dates, and sectional office. On a clean miss, `isFictitiousSupplier` is false and `status` explains that the subject is not on the fictitious-supplier list. Both outcomes are HTTP 200.

### Headers

| Name | Value | Description |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Request payload format |
| Accept | `application/json` | Response format |
| Authorization | `Bearer <your_token>` | Client JWT |

### Parameters

| Name | Type | Required | Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Conditional** | `900123456` | NIT or person number, 4 to 25 characters. Alias: `nit`. Required when no name is sent. |
| `businessName` | string | **Conditional** | `INDUSTRIAS EJEMPLO SAS` | Legal or trade name, 2 to 200 characters. Aliases: `companyName` and `fullName`. Required when no number is sent. |
| `documentType` | string | No | `NIT` | Optional. Accepted values: `NIT`, `CC`, `CE`, `PAS`, `TI`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/dian/proveedores-ficticios",
  params: {
    documentNumber: "900123456",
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

url = "https://api.verifik.co/v2/co/dian/proveedores-ficticios"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/dian/proveedores-ficticios?documentNumber=900123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Record found)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "businessName": "PROVEEDORA EJEMPLO SAS",
    "isFictitiousSupplier": true,
    "status": "PROVEEDOR FICTICIO",
    "resolutionNumber": "RES-001",
    "article": "Art. 671 Estatuto Tributario"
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
  "message": "At least one search parameter must be provided."
}
```

#### 200 (No match)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "800000111",
    "isFictitiousSupplier": false,
    "status": "SIN REGISTRO EN LISTA DE PROVEEDORES FICTICIOS O INSOLVENTES",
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

- Send a number or a name. At least one is required.
- A subject who is not on the list is HTTP 200 with `isFictitiousSupplier` false.
- Do not treat that 200 as a 404.
- Send a Bearer JWT in the `Authorization` header.
- The JSON sample illustrates the fields. A live call returns the record for the values you send.
- Do not send a cache-bypass flag. This page documents only the client parameters.

---

## Sandbox

| Scenario | Parameters | Result |
| :--- | :--- | :--- |
| Record on file | `documentNumber: "900123456"` | 200 with isFictitiousSupplier true when the source lists the subject. |
| Missing required value | Omit every search value | 409 MissingParameter when no search value is sent. |
| Unknown value | `documentNumber: "00000000"` | 200 with isFictitiousSupplier false. A clean miss stays HTTP 200 and is not 404. |

401 when the bearer token is missing or rejected.
