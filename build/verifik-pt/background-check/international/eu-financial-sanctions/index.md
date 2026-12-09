# EU Consolidated Financial Sanctions (FSF)

> Screen individuals and entities against the European Union Consolidated Financial Sanctions Files (FSF) maintained by the EEAS and DG FISMA.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/eu-financial-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-financial-sanctions`

Screen individuals and entities against the European Union Consolidated Financial Sanctions Files (FSF) maintained by the EEAS and DG FISMA.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Full name or company name to search. Required if document parameters are not provided. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Document number. Required if fullName is not provided. |
| `documentType` | `string` | No | `CC` | Document type (e.g., PAS, CC, DNI, NIT). Default: CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanctions Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUFinancialSanctions": true,
    "details": {
      "id": "NK-EU-FSF-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "EU SANCTIONS ALIAS",
      "birthDate": "1980-05-12",
      "countries": "eu",
      "addresses": "Rue de la Loi 175, 1048 Brussels, Belgium",
      "identifiers": "FSF-12345",
      "programs": "EU-GLOBAL",
      "sanctions": "Council Regulation (EU) 2020/1998",
      "firstSeen": "2020-12-07T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInEUFinancialSanctions": false,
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

The **European Union Consolidated Financial Sanctions Database (FSF)** is the official database maintained by the **European External Action Service (EEAS)** and Directorate-General for Financial Stability, Financial Services and Capital Markets Union (**DG FISMA**).

It contains all individuals, groups, and entities subject to EU financial sanctions under Council Regulations, including asset freezes, prohibitions on providing funds or economic resources, and sector-specific restrictions.

---

## API Reference

### Use Cases

- **Mandatory EU Sanctions Screening:** Comply with European Union asset freezing orders and trade restrictions across financial institutions.
- **Trade & Export Due Diligence:** Screen trading partners, consignees, and buyers to avoid prohibited transactions with EU-sanctioned actors.
- **Vendor & Corporate KYC:** Screen beneficial owners and corporate entities against European restrictive measures.

---

## Sandbox Probes

| Subject Query | Endpoint | Expected Result |
| :--- | :--- | :--- |
| Odd Document `10000001` | `/v2/eu-financial-sanctions` | Sanction record found (`foundInEUFinancialSanctions: true`). |
| Even Document `10000002` | `/v2/eu-financial-sanctions` | Clean record (`foundInEUFinancialSanctions: false`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/eu-financial-sanctions
```

- Query params: `fullName`, `documentNumber`, `documentType`
