# Colombia — PPT (Temporary Protection Permit)

> Verify Permiso de Protección Temporal (PPT) status with Migración Colombia via GET /v2/co/foreigner-id/ppt.
> Canonical docs: https://docs.verifik.co/identity/colombia-ppt/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/ppt`

The same integration is available as POST with a JSON body containing the same fields. GET uses query parameters as shown below.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | PPT number, digits only. Typically up to 7 digits (some systems pad to 15). Example: 2081381. Example: `123456789`. |
| `expeditionDate` | `string` | Yes | — | Issue date in DD/MM/YYYY format (e.g. 07/03/2022). Must match the document. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "expeditionDate": "07/03/2022"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "JUAN",
      "MIGUEL",
      "CAMERO",
      "MORALES"
    ],
    "documentNumber": "2081381",
    "documentType": "PPT",
    "expeditionDate": "07/03/2022",
    "expirationDate": "30/05/2031",
    "firstName": "JUAN MIGUEL",
    "fullName": "JUAN MIGUEL CAMERO MORALES",
    "lastName": "CAMERO MORALES",
    "status": "VIGENTE"
  },
  "signature": {
    "dateTime": "May 13, 2025 11:52 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "JD24J"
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
  "message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

Verifik validates **PPT** (*Permiso de Protección Temporal*) records published by **Migración Colombia** for KYC, eligibility, and compliance workflows.

## What this API returns

- **Status** (e.g. **VIGENTE**) and key dates, including **expedition** and **expiration**
- **Structured name** fields and **PPT** document metadata
- Responses are **signed** and may be **cached**

## API reference

### Document requirements

**Who is this for?** **Venezuelan nationals** in Colombia who hold a *Permiso de Protección Temporal* (**PPT**) when you need **immigration status** from **Migración Colombia** (e.g. VIGENTE, expiration dates).

| Field | Guidance |
| --- | --- |
| **`documentNumber`** | PPT number, **digits only**. In Colombia the permit number is usually **up to 7 digits**. Some systems (SENA, payroll) display it zero-padded to **15 characters** — send the numeric value your records use. Example from Migración: `2081381`. |
| **`expeditionDate`** | Issue date on the PPT, format **`DD/MM/YYYY`** (e.g. `07/03/2022`). Required. |

**Also available:** name-style lookup via [`/v2/co/cedula`](/identity-validation/colombia/colombian-citizen) with `documentType=PPT` (5–10 digit validation, no expedition date).

Full comparison: [Colombia identity documents guide](/identity-validation/colombia/colombia-identity-documents-guide).

## Features

- **Official PPT lookup** against Migración Colombia’s public consultation flow
- **Validity and lifecycle fields** when returned by the source

## Use cases

- **Humanitarian and social programs** that require proof of temporary protection status
- **Employer and financial onboarding** where Colombian immigration checks apply

### Notes

- **`expeditionDate`** must match **`DD/MM/YYYY`**; wrong formats typically return **409**.
- **`GET`** and **`POST`** are both routed to the same handler; use **`POST`** if you prefer a JSON body.
- For **name / identity data** without expedition date, try [`/v2/co/cedula`](/identity-validation/colombia/colombian-citizen) with `documentType=PPT`. See the [documents guide](/identity-validation/colombia/colombia-identity-documents-guide).
- Upstream portal or parsing changes may surface **404** / **500** when no row is found or the source is unavailable.

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ppt
```

- Query params: `documentNumber`, `expeditionDate`
