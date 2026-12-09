# Chile — Taxpayer (RUT) lookup

> Query Chilean taxpayer records by RUT: structured name fields from tax-oriented sources for KYB, invoicing, and vendor checks.
> Canonical docs: https://docs.verifik.co/identity/chile-taxpayer/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/taxpayer`

Returns name fields and identifiers aligned with tax registry usage—ideal for KYB, supplier onboarding, and invoice validation where the RUT must match registered taxpayer data.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be RUT. |
| `documentNumber` | `string` | Yes | — | Tax identifier (digits; formatting normalized by the service). Example: `263007905`. |

### Example Query

```json
{
  "documentType": "RUT",
  "documentNumber": "263007905"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "RICHARD",
      "DANIEL",
      "BARBERA",
      "MARICHAL"
    ],
    "documentNumber": "263007905",
    "documentType": "RUT",
    "firstName": "RICHARD DANIEL",
    "fullName": "RICHARD DANIEL BARBERA MARICHAL",
    "lastName": "BARBERA MARICHAL"
  },
  "signature": {
    "dateTime": "April 9, 2026 3:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "S40CG"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentNumber maximum length exceeded.\n"
}
```

Use this endpoint when you need **taxpayer-oriented** identity data for a Chilean **RUT** (not the civil-registry cedula flow). It complements **[Identity verification in Chile](/identity/chile)** (`v2/cl/cedula`), which is tuned to **RUN/civil** lookup.

## API reference

### Notes

- Prefer **`v2/cl/cedula`** for civil-registry **RUN** identity matching; use **`v2/cl/taxpayer`** when the **RUT taxpayer** record is the source of truth.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/cl/taxpayer
```

- Query params: `documentType`, `documentNumber`
