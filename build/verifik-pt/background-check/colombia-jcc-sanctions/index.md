# Colombia — Junta Central de Contadores (JCC) Disciplinary Sanctions

> Verify disciplinary sanctions, suspensions, and license cancellations of Colombian public accountants and auditing firms via the official JCC registry.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-jcc-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/jcc`

*Alias route:* GET https://api.verifik.co/v2/co/jcc/sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Document number to consult (5 to 15 digits, without dots or hyphens). E.g. 14322443 or 900123456. |
| `documentType` | `string` | No | — | Document type: CC (default), CE, or NIT. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "14322443"
}
```

### Sample Responses

#### 200 (Sanctions Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "14322443",
    "fullName": "CARLOS ARTURO VALENCIA",
    "hasSanctions": true,
    "totalSanctions": 1,
    "sanctions": [
      {
        "sanctionType": "SUSPENSIÓN",
        "accountantName": "CARLOS ARTURO VALENCIA",
        "documentNumber": "14322443",
        "legalProcess": "2023-511",
        "resolution": "T-018-2026",
        "resolutionDate": "2026-03-26",
        "effectiveDate": "2026-09-30",
        "startDate": "2026-10-01",
        "months": 3,
        "endDate": "2027-01-01",
        "registrationDate": "2026-10-01"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Sanctions)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "fullName": null,
    "hasSanctions": false,
    "totalSanctions": 0,
    "sanctions": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:15:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Validation Error)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

The **Junta Central de Contadores (JCC)** is the official disciplinary tribunal and regulatory authority for the accounting profession in Colombia under Law 43 of 1990 and Decree 1955 of 2010.

Verifik provides direct integration with the official registry to verify whether an individual public accountant (*Contador Público*) or accounting firm (*Sociedad de Contadores Públicos*) has active or historical disciplinary sanctions, suspensions, or cancellations of their professional registration card (*Tarjeta Profesional*).

---

## API Reference

### Use Cases

- **Vendor & Auditor Onboarding:** Ensure external audit teams, statutory auditors (*Revisores Fiscales*), and accounting advisors maintain unblemished professional standing.
- **Corporate Compliance & SOX:** Mitigate financial reporting risk by validating that signing accountants are legally authorized to certify financial statements under Colombian law.
- **Procurement & Tenders:** Comply with statutory requirements when contracting consulting or accounting firms for public and private tenders.

---

## Sandbox Probes

Use these deterministic test identifiers in sandbox environments:

| Document Number | Type | Expected Result |
| :--- | :--- | :--- |
| `14322443` | `CC` | Sanctioned accountant profile (`hasSanctions: true`, active suspension resolution `T-018-2026`). |
| `75086330` | `CC` | Sanctioned accountant profile (`hasSanctions: true`, 3-month suspension). |
| `12345678` | `CC` | Clean record (`hasSanctions: false`, `totalSanctions: 0`). |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/jcc
```

- Query params: `documentNumber`, `documentType`
