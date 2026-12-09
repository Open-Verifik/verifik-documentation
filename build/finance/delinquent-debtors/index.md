# Colombia — Delinquent debtors (BDME)

> Query Colombia’s BDME (Base de Datos de Morosos) delinquent debtors registry via GET /v2/co/deudoresmorosos.
> Canonical docs: https://docs.verifik.co/finance/delinquent-debtors/

### Endpoint

**GET** `https://api.verifik.co/v2/co/deudoresmorosos`

Query-only GET; pass documentType and documentNumber. There is no POST route for this path in the current backend.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Document category. Use CC, CE, PA, NIT, or PPT (maps to BDME identification types in the integration). |
| `documentNumber` | `string` | Yes | — | ID number without spaces or punctuation. Example: `800096561`. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "800096561"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "800096561",
    "reportingEntity": "…",
    "reportedName": "…",
    "phone": "…",
    "city": "…",
    "status": "…"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

Verifik queries **BDME** (*Base de Datos de Morosos*), the Colombian **delinquent debtors bulletin** published by **Contaduría General de la Nación** (via the official **BDME** web portal), using **`documentType`** and **`documentNumber`**. The integration returns a **status** line and **reporting** fields when the source responds with a match.

Use this for **credit risk**, **onboarding**, and **compliance** checks where BDME consultation is allowed.

## What this API returns

- **`documentType`** / **`documentNumber`** echoed from the request
- **`status`** — bulletin state text from the upstream response
- **`reportingEntity`**, **`reportedName`**, **`city`**, **`phone`** — fields parsed from the BDME payload when present
- A **signed** Verifik wrapper (`data` + `signature`)

## Features

- **Natural persons and companies** (e.g. **NIT**) supported via `documentType`
- **GET** query parameters only
- Captcha-backed upstream flow (failures may surface as **5xx** or service errors)

## Use cases

- **Lending** and **credit** decisioning
- **Vendor** and **KYB** risk checks

### Notes

- Both **`documentType`** and **`documentNumber`** are **required**; the API returns **409** if either is missing.
- BDME is an official **debtor bulletin**; interpret **`status`** and entity fields under your legal and policy rules.
- Upstream **captcha** or portal outages may cause failures (e.g. captcha resolution errors).
- **PPT** uses the integration’s **PPT** mapping; confirm behaviour in your environment if you rely on it.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/deudoresmorosos
```

- Query params: `documentType`, `documentNumber`
