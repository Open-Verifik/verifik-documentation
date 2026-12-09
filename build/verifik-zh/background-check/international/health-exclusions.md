# U.S. Health Exclusions (HHS OIG LEIE)

> Screen healthcare providers and entities against the U.S. HHS Office of Inspector General List of Excluded Individuals and Entities (LEIE).
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/health-exclusions/

The **List of Excluded Individuals and Entities (LEIE)** is administered by the **U.S. Department of Health and Human Services Office of Inspector General (HHS OIG)** pursuant to Sections 1128 and 1156 of the Social Security Act.

Healthcare practitioners, clinics, pharmacies, and billing agencies on the LEIE are prohibited from participating in and receiving payments from federal healthcare programs—including Medicare, Medicaid, and TRICARE. Employing or contracting with an excluded party exposes healthcare organizations to mandatory Civil Monetary Penalties (CMP).

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/health-exclusions
```

### Headers

| Name          | Value              | Description |
| ------------- | ------------------ | ----------- |
| Content-Type  | `application/json` | Request format |
| Accept        | `application/json` | Response format |
| Authorization | `Bearer <token>`   | Client JWT authentication token |

### Parameters

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fullName` | string | **Conditional** | Healthcare provider full name or company name to search. Required if document parameters are not provided. |
| `documentNumber` | string | **Conditional** | National Provider Identifier (NPI), Tax ID, or identity document number. Required if fullName is not provided. |
| `documentType` | string | No | Document type (e.g., `NPI`, `EIN`, `PAS`, `CC`). Default: `CC`. |

### Use Cases

- **Healthcare Provider Credentialing:** Screen doctors, nurses, specialists, and administrative staff prior to onboarding and periodically during employment.
- **Vendor & Supplier Screening:** Ensure medical equipment suppliers, pharmacies, and billing agencies are eligible to bill federal health programs.
- **Regulatory CMP Penalty Prevention:** Prevent statutory penalties resulting from contracting with federally excluded healthcare entities.

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/health-exclusions",
  params: {
    fullName: "MARIA ELENA LOPEZ GARCIA",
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

url = "https://api.verifik.co/v2/health-exclusions"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>"
}
params = {
    "fullName": "MARIA ELENA LOPEZ GARCIA"
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/health-exclusions?fullName=MARIA%20ELENA%20LOPEZ%20GARCIA" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Exclusion Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInHealthExclusions": true,
    "details": {
      "id": "us-hhs-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "LOPEZ GARCIA, MARIA ELENA",
      "birthDate": "1980-05-15",
      "addresses": "123 Federal Way, Miami, FL 33101",
      "identifiers": "NPI:10000001",
      "sanctions": "1128(a)(1) - Conviction of program-related crimes",
      "firstSeen": "2016-07-20",
      "lastSeen": "2024-01-01"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInHealthExclusions": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

---

## Sandbox Probes

| Subject Query | Endpoint | Expected Result |
| :--- | :--- | :--- |
| Odd Document `10000001` | `/v2/health-exclusions` | Exclusion found (`foundInHealthExclusions: true`). |
| Even Document `10000002` | `/v2/health-exclusions` | Clean record (`foundInHealthExclusions: false`). |
