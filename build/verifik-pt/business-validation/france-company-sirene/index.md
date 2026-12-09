# France — SIRENE Company Registry

> Verify French legal entities and establishments using official SIRENE registry data via SIREN, SIRET, or corporate legal name.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/france-company-sirene/

### Endpoint

**GET** `https://api.verifik.co/v2/fr/company`

Query the official French corporate registry using a SIREN identifier, SIRET branch number, or legal entity name.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 9-digit legal entity SIREN or 14-digit establishment SIRET (e.g., 775670417). Required if companyName is omitted. |
| `companyName` | `string` | Conditional | — | Official legal entity or registered trade name (e.g., LVMH). Required if documentNumber is omitted. |

### Example Query

```json
{
  "documentNumber": "775670417"
}
```

### Sample Responses

#### 200 (Company Found)

```json
{
  "data": {
    "siren": "775670417",
    "siret": "77567041700051",
    "vatNumber": "FR81775670417",
    "businessName": "LVMH MOET HENNESSY LOUIS VUITTON",
    "status": "ACTIVE",
    "headquarters": {
      "address": "22 AVENUE MONTAIGNE",
      "postalCode": "75008",
      "city": "PARIS",
      "country": "FRANCE"
    },
    "officers": [
      {
        "role": "Président du Conseil d'Administration",
        "name": "ARNAULT BERNARD"
      }
    ],
    "financials": [
      {
        "year": 2023,
        "revenue": 86153000000,
        "netIncome": 15174000000,
        "currency": "EUR"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or companyName must be provided."
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "No French corporate record found for the provided identifier."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official corporate registry service is temporarily unavailable. Please retry shortly."
}
```

The **France Company Verification API** connects to the official corporate registry of France (the SIRENE directory) to authenticate companies, subsidiaries, and physical establishments operating under French jurisdiction.

Verify legal entity status, 9-digit SIREN codes, 14-digit SIRET identifiers, European VAT numbers, corporate governance officers, and annual financial filings to power automated KYB and supplier due diligence workflows.

---

## API Reference

### Notes

- **SIREN vs SIRET:** A **SIREN** is a unique 9-digit identifier assigned to the overarching legal entity. A **SIRET** is 14 digits consisting of the 9-digit SIREN plus a 5-digit NIC (*Numéro Interne de Classement*) representing an individual branch or facility.
- **Intra-Community VAT Calculation:** In France, the European VAT identification number is derived directly from the SIREN code via modulo 97 arithmetic: `FR + [12 + 3 * (SIREN % 97)] % 97 + SIREN`.
- **Corporate Governance:** The `officers` array includes legal representatives, managing directors (*Directeurs Généraux*), and board members reported in the official corporate registry.

---

## Sandbox Probes

Use the following test parameters in Sandbox mode to simulate each response scenario without consuming production credits:

| Scenario | Parameters to Pass | Expected HTTP Status & Result |
| :--- | :--- | :--- |
| **Active French Corporation (by SIREN)** | `documentNumber: "775670417"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `siret: "77567041700051"`, `vatNumber: "FR81775670417"`, officers & financials |
| **Active French Corporation (by Name)** | `companyName: "LVMH"` | `200 OK` — `businessName: "LVMH MOET HENNESSY LOUIS VUITTON"`, `status: "ACTIVE"` |
| **Not Found** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **Missing Parameters** | Omit both `documentNumber` and `companyName` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/fr/company
```

- Query params: `documentNumber`, `companyName`
