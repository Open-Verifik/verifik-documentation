# U.S. State Department Terrorist Designations

> Screen against U.S. State Department Foreign Terrorist Organizations (FTO), Terrorist Exclusion List (TEL), and Executive Order 13224 designations.
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/international/us-state-terrorists/

The **U.S. Department of State**, in coordination with the Department of Justice and the Department of the Treasury, designates individuals, groups, and charities involved in global terrorism under statutory authorities:

1. **Foreign Terrorist Organizations (FTO)**: Designated pursuant to **Section 219 of the Immigration and Nationality Act (INA)**. It is unlawful under federal law (18 U.S.C. § 2339B) for anyone to knowingly provide material support or resources to an FTO.
2. **Specially Designated Global Terrorists (SDGT)**: Designated pursuant to **Executive Order 13224**, blocking all property and interests in property subject to U.S. jurisdiction.
3. **Terrorist Exclusion List (TEL)**: Created under Section 411 of the **USA PATRIOT Act**, barring affiliated individuals from entering the United States.

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/us-terrorists
```

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fullName` | string | **Conditional** | Complete entity name, group title, or individual operative name (e.g. `AL-QA'IDA`). |
| `documentNumber` | string | **Conditional** | Passport or national registration number. |
| `documentType` | string | No | Document type (e.g., `PAS`, `CC`). |

### Use Cases

- **Statutory CFT Compliance:** Satisfy federal counter-terrorism financing mandates and avoid severe criminal liabilities under 18 U.S.C. § 2339B.
- **Cross-Border Payments & Remittances:** Block illicit money flows to designated terrorist networks, front organizations, and illicit charities.
- **Defense, Aerospace & Shipping:** Ensure logistics and shipping charters do not lease cargo capacity to designated organizations.

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/us-terrorists",
  params: {
    fullName: "AL-QAIDA",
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
import http.client
import urllib.parse
import json

conn = http.client.HTTPSConnection("api.verifik.co")
params = urllib.parse.urlencode({"fullName": "AL-QAIDA"})
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>"
}

conn.request("GET", f"/v2/us-terrorists?{params}", headers=headers)
res = conn.getresponse()
data = res.read()

print(json.loads(data.decode("utf-8")))
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/us-terrorists?fullName=AL-QAIDA" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Designation Detected)

```json
{
  "data": {
    "fullName": "AL-QA'IDA",
    "foundInUSTerrorists": true,
    "totalMatches": 1,
    "details": {
      "name": "Al-Qa'ida",
      "type": "Organization",
      "designationTypes": [
        "Foreign Terrorist Organization (FTO)",
        "Specially Designated Global Terrorist (SDGT)",
        "Terrorist Exclusion List (TEL)"
      ],
      "aliases": [
        "The Base",
        "Islamic Army",
        "Qa'idat al-Jihad",
        "AQ"
      ],
      "legalBasis": "INA Section 219 / E.O. 13224",
      "designationDate": "1999-10-08",
      "remarks": "Designated for transnational terrorist acts and extremist militancy."
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Designated)

```json
{
  "data": {
    "fullName": "GLOBAL TRADING LLC",
    "foundInUSTerrorists": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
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

| Subject Query | Expected Result |
| :--- | :--- |
| `AL-QAIDA` | Terrorist organization match (`foundInUSTerrorists: true`, FTO / SDGT). |
| `GLOBAL TRADING LLC` | Clean record (`foundInUSTerrorists: false`). |
