# European Union — VIES VAT Validation

> Validate European Union VAT identification numbers in real time against the official European VAT Information Exchange System (VIES).
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/european-union-vies-vat/

### Endpoint

**GET** `https://api.verifik.co/v2/eu/vat`

Query the official European tax authority registry to confirm the validity and active registration status of an EU VAT identification number.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | Two-letter ISO member state country code (e.g., IE, FR, ES, DE, IT, NL, XI). |
| `vatNumber` | `string` | Yes | — | VAT identification number excluding the country code prefix (e.g., 6388047V). |

### Example Query

```json
{
  "countryCode": "IE",
  "vatNumber": "6388047V"
}
```

### Sample Responses

#### 200 (Active VAT Number)

```json
{
  "data": {
    "valid": true,
    "countryCode": "IE",
    "vatNumber": "6388047V",
    "fullVatNumber": "IE6388047V",
    "businessName": "GOOGLE IRELAND LIMITED",
    "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
    "status": "ACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid / Inactive VAT Number)

```json
{
  "data": {
    "valid": false,
    "countryCode": "IE",
    "vatNumber": "0000000X",
    "fullVatNumber": "IE0000000X",
    "businessName": null,
    "address": null,
    "status": "INACTIVE"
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
  "code": "InvalidParameter",
  "message": "countryCode must be a valid 2-letter ISO EU country code (e.g., IE, FR, ES, DE, IT)."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official European authority service is temporarily unavailable. Please retry shortly."
}
```

The **European Union VIES VAT Validation API** provides real-time verification of value-added tax (VAT) identification numbers for businesses registered across all 27 European Union member states and Northern Ireland (`XI`).

By querying the official European VAT Information Exchange System, this endpoint confirms whether a VAT number is legally active, verifies registered trade names, and retrieves standardized corporate addresses to support intra-Community B2B invoicing, Know Your Business (KYB) compliance, and tax fraud prevention.

---

## API Reference

### Notes

- **Intra-Community Tax Exemption:** Validating VAT registration through the official European authority is mandatory to apply 0% VAT reverse charges on cross-border transactions between EU member states.
- **Country Prefix Handling:** Provide `countryCode` as the ISO code (e.g., `IE`) and `vatNumber` without the country prefix (e.g., `6388047V`). The API automatically constructs `fullVatNumber`.
- **Northern Ireland Protocol:** Businesses in Northern Ireland trading goods under the EU Single Market framework use the special territory code `XI`.
- **National Data Protections:** In certain member states (such as Germany or Spain), business names and addresses may not be publicly disclosed by the authority unless specific bilateral consent is registered.

---

## Sandbox Probes

Use the following test parameters in Sandbox mode to simulate each response scenario without consuming production credits:

| Scenario | Parameters to Pass | Expected HTTP Status & Result |
| :--- | :--- | :--- |
| **Active EU VAT (Ireland)** | `countryCode: "IE"`, `vatNumber: "6388047V"` | `200 OK` — `valid: true`, `businessName: "GOOGLE IRELAND LIMITED"`, `fullVatNumber: "IE6388047V"` |
| **Active EU VAT (France)** | `countryCode: "FR"`, `vatNumber: "81775670417"` | `200 OK` — `valid: true`, `businessName: "SE LVMH MOET HENNESSY LOUIS VUITTON"`, `fullVatNumber: "FR81775670417"` |
| **Not Found / Invalid VAT** | `countryCode: "IE"`, `vatNumber: "999999999"` | `404 Not Found` — `code: "NotFound"`, VAT record not found |
| **Missing / Invalid Parameters** | Omit `countryCode` or `vatNumber` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/eu/vat
```

- Query params: `countryCode`, `vatNumber`
