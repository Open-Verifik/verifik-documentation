# Colombia — Citizen lookup via Procuraduría

> Validate a Colombian document and extract names via GET/POST /v2/co/procuraduria (Procuraduría only, no disciplinary records).
> Canonical docs: https://docs.verifik.co/identity/colombia-procuraduria/

### Endpoint

**GET** `https://api.verifik.co/v2/co/procuraduria`

Use this endpoint when you need name extraction only from Procuraduría, including document types that other /cedula sources do not cover. The same integration is available as POST with a JSON body. GET uses query parameters as shown below.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | One of CC, CE, PPT, NIT, PEP |
| `documentNumber` | `string` | Yes | — | Document number, digits only Example: `688925`. |

### Example Query

```json
{
  "documentType": "CE",
  "documentNumber": "688925"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CE",
    "documentNumber": "688925",
    "firstName": "JUAN SEBASTIAN",
    "lastName": "RAIGOSA GALLEGO",
    "fullName": "JUAN SEBASTIAN RAIGOSA GALLEGO",
    "arrayName": [
      "JUAN",
      "SEBASTIAN",
      "RAIGOSA",
      "GALLEGO"
    ]
  },
  "signature": {
    "dateTime": "August 25, 2026 12:00 PM",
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
  "message": "documentType must be one of: [CC,CE,PPT,NIT,PEP]"
}
```

Validate a Colombian document number and extract **names** from **Procuraduría General de la Nación**. This is the official source that supports *Cédula de ciudadanía* (**CC**), *Cédula de extranjería* (**CE**), *Permiso Especial de Permanencia* (**PEP**), *NIT*, and *Permiso por Protección Temporal* (**PPT**).

Unlike [citizen by document](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`), this endpoint hits **Procuraduría only** — it does **not** try DIAN, ADRES, or Registraduría. Unlike [disciplinary records](/background-check/colombia-disciplinary-records-attorneys-office) (`/v2/co/procuraduria/antecedentes`), it does **not** return `antecedentes` or `legend`.

## What this API returns

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- A **signed** Verifik response wrapper

## Features

- Direct **Procuraduría name** lookup
- Supports **CC**, **CE**, **PPT**, **NIT**, **PEP**
- No disciplinary records (`antecedentes`, `legend`)
- **GET** and **POST** share the same handler

## Use cases

- Validate a *cédula de extranjería* or NIT when you only need the registered name
- Isolate Procuraduría from the multi-source `/cedula` consolidation
- Prefer a dedicated product when you do not want antecedentes billed separately

### Notes

- Name extraction only — the response does **not** include `antecedentes` or `legend`.
- For disciplinary records use [Colombia disciplinary records](/background-check/colombia-disciplinary-records-attorneys-office).
- `/v2/co/cedula` still consolidates Procuraduría with other sources for the same document types.
- Sandbox reserved document `90040401` returns **404**.
- Related: [Citizen by document](/identity-validation/colombia/colombian-citizen), [Colombia identity documents guide](/identity-validation/colombia/colombia-identity-documents-guide).

Plaintext Markdown Reference

### Endpoint

```
GET https://api.verifik.co/v2/co/procuraduria
```

- Query params: `documentType`, `documentNumber`
