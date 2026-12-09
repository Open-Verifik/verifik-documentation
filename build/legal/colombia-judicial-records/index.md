# Colombia — Judicial records (court files)

> Query Colombian judicial court files (expedientes) by CC, city, and document number via Rama Judicial.
> Canonical docs: https://docs.verifik.co/legal/colombia-judicial-records/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/juzgado/expedientes`

Send documentType, documentNumber, and city as query parameters.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be CC (cédula de ciudadanía). |
| `documentNumber` | `string` | Yes | — | ID number without formatting as required for lookup. Example: `1234567890`. |
| `city` | `string` | Yes | — | Judicial circuit city code, e.g. BOGOTA, MEDELLIN, CALI, BARRANQUILLA, and others supported by the integration. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "city": "BOGOTA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "appeal": "S",
    "city": "BOGOTA",
    "codeRoom": "001",
    "consOffice": "01",
    "corporation": "EJEMPLO",
    "court": "JUZGADO EJEMPLO",
    "courtOfepms": "EPMS EXAMPLE",
    "documentNumber": "1234567890",
    "documentType": "CC",
    "filingNumber": "2024-000123",
    "municipality": "BOGOTÁ D.C.",
    "name": "EXAMPLE USER",
    "receiptDate": "2024-01-15",
    "representative": "",
    "year": "2024"
  },
  "signature": {
    "dateTime": "April 20, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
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
  "message": "Validation error (e.g. missing query parameter or documentType not CC)."
}
```

Verifik’s **Judicial records** endpoint returns **court file (expediente)** details from Colombia’s judicial system for a **cédula de ciudadanía (CC)** holder in a given **city** (circuit). Typical fields include court office (**EPMS**), receipt date, municipality, filing number, and party names when returned by the source.

## Features

- **Court file metadata** from the Rama Judicial integration (fields vary by source)
- **City-scoped** lookup using supported circuit codes
- **Signed** responses; repeat calls may be **cached**

## Use Cases

- **KYC and risk** workflows that need judicial file context in Colombia
- **Legal and compliance** checks tied to a CC and jurisdiction (city)

### Notes

- **`documentType`** is restricted to **`CC`** at the API layer.
- **`city`** must match a value accepted by the upstream service (see **Parameters**).
- Availability and field completeness depend on the **underlying judicial registry**; empty or error outcomes are possible for valid inputs.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

- Query params: `documentType`, `documentNumber`, `city`
