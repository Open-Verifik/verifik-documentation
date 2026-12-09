# U.S. Consolidated Screening List (CSL)

> Screen individuals and companies against 12 U.S. federal export control and restricted party lists maintained by Commerce, State, and Treasury.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/us-consolidated-screening-list/

The **Consolidated Screening List (CSL)** is maintained by the **U.S. International Trade Administration (ITA)** in collaboration with the Departments of Commerce, State, and the Treasury. It consolidates **12 distinct export screening and trade restriction lists** into a single federal clearinghouse.

Conducting business with parties listed on the CSL may violate U.S. Export Administration Regulations (EAR), International Traffic in Arms Regulations (ITAR), or trade sanction regimes, resulting in severe civil and criminal penalties, seizure of shipments, and forfeiture of U.S. export privileges.

---

## The 12 Consolidated Federal Lists

Verifik's CSL API screens all 12 official lists concurrently:

| Agency | List Name | Acronym | Regulatory Purpose |
| :--- | :--- | :--- | :--- |
| **DOC (BIS)** | **Entity List** | `EL` | Parties posing risks of diverting items to weapons of mass destruction or military end-use. |
| **DOC (BIS)** | **Denied Persons List** | `DPL` | Individuals and entities denied U.S. export privileges. |
| **DOC (BIS)** | **Unverified List** | `UVL` | Parties where BIS could not complete end-use check authentications. |
| **DOC (BIS)** | **Military End User List** | `MEU` | Military end-users subject to specialized export license requirements. |
| **DOS (DDTC)** | **ITAR Debarred** | `DTC` | Entities disqualified from participating in defense article and services exports. |
| **DOS (ISN)** | **Nonproliferation Sanctions** | `ISN` | Sanctioned for chemical, biological, or missile nonproliferation violations. |
| **Treasury (OFAC)** | **Sectoral Sanctions Identifications** | `SSI` | Targets operating in specific Russian economy sectors (energy, defense, finance). |
| **Treasury (OFAC)** | **Foreign Sanctions Evaders** | `FSE` | Non-U.S. persons facilitating sanctions evasion on Syria and Iran. |
| **Treasury (OFAC)** | **Non-SDN CMIC** | `CMIC` | Chinese Military-Industrial Complex defense and surveillance technology firms. |
| **Treasury (OFAC)** | **Non-SDN Palestinian Legislative Council** | `PLC` | Banned Palestinian Legislative Council members elected on the Hamas slate. |
| **Treasury (OFAC)** | **CAPTA List** | `CAPTA` | Foreign financial institutions subject to correspondent account restrictions. |
| **Treasury (OFAC)** | **Non-SDN Menu-Based Sanctions** | `NS-MBS` | Specific sanctions prohibitions governed by Executive Orders. |

---

## API Reference

### Endpoint

```http
GET https://api.verifik.co/v2/csl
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
| `fullName` | string | **Conditional** | Complete corporate entity name or individual name (e.g. `HUAWEI TECHNOLOGIES`). |
| `documentNumber` | string | **Conditional** | Tax ID, national registry number, or passport number. |
| `documentType` | string | No | Document type (e.g., `NIT`, `PAS`, `EIN`). |

### Use Cases

- **Global Trade & Supply Chain Compliance:** Prevent prohibited exports, transfers, and transshipments of hardware, software, and technology.
- **Contractor & Vendor Screening:** Ensure international suppliers and distributors are clear of BIS or ITAR debarment orders.
- **Cross-Border M&A:** Verify target acquisition entities have not committed EAR export control violations.

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/csl",
  params: {
    fullName: "HUAWEI TECHNOLOGIES",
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
params = urllib.parse.urlencode({"fullName": "HUAWEI TECHNOLOGIES"})
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>"
}

conn.request("GET", f"/v2/csl?{params}", headers=headers)
res = conn.getresponse()
data = res.read()

print(json.loads(data.decode("utf-8")))
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/csl?fullName=HUAWEI%20TECHNOLOGIES" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Target Found on CSL)

```json
{
  "data": {
    "fullName": "HUAWEI TECHNOLOGIES CO., LTD.",
    "foundInCSL": true,
    "totalMatches": 1,
    "details": {
      "sourceList": "BIS Entity List (EL)",
      "entityId": "CSL-83921",
      "name": "Huawei Technologies Co., Ltd.",
      "type": "Entity",
      "programs": ["EAR Part 744 Supp. 4"],
      "federalRegisterNotice": "84 FR 22961",
      "standardOrder": "For all items subject to the EAR, see license requirement specifics in 744.11.",
      "addresses": [
        {
          "address": "Bantian, Longgang District",
          "city": "Shenzhen",
          "country": "China"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not on CSL)

```json
{
  "data": {
    "fullName": "ACME LOGISTICS CORP",
    "foundInCSL": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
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
| `HUAWEI TECHNOLOGIES` | Listed Entity (`foundInCSL: true`, list: `BIS Entity List`). |
| `ACME LOGISTICS CORP` | Clean trade record (`foundInCSL: false`). |
